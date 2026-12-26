# Dailen 主页维护

## 更新内容

在 [panels.cjs](panels.cjs) 顶部修改 `technologies` 和 `projects`。每个项目的 `detail` 用于桌面端，`short` 用于窄屏，`repo` 是 GitHub 仓库路径。可选的 `bio` 接受一到两行短句。留空时不占位置。

在仓库根目录使用 Node.js 24 运行以下命令。生成器只依赖内置模块，提交时请一同提交生成后的 README 和 SVG。

```sh
node tools/hero.cjs
node tools/panels.cjs
node tools/verify.cjs
```

[frame.cjs](frame.cjs) 定义边框、切角和装饰。每段 SVG 共用边框比例，README 中的图片左浮动，以便项目卡片独立链接且上下连贯。[vistas.cjs](vistas.cjs) 生成头像背景、项目插画和页尾。浏览器视口不超过 600px 时，picture 选择 640 单位宽的紧凑版，省去大头像并裁切插画。请在两种宽度下检查新文字是否超出卡片。不要直接改生成的 SVG 或 README，重新生成会覆盖修改。

## 地图与动画

在仓库根目录运行 `node tools/hero.cjs` 即可重建 SVG。生成器使用 Node.js 内置模块。图像和动画不依赖第三方服务。

- [land.cjs](land.cjs) 提供像素画布与最初四张地图。
- [worlds.cjs](worlds.cjs) 绘制血月城堡、沉海遗迹、浮空风车岛、霓虹雨城、日蚀沙海、樱花湖畔、环星观测站和双钟塔。
- [events.cjs](events.cjs) 为新地图添加飞行、降雨、齿轮等动作。
- [hero.cjs](hero.cjs) 绘制角色、字形和特效，编排场景顺序。

每幕 5 秒。每 12 幕用一种排列走遍所有地图，三组排列循环。支持 CSS random() 的浏览器在载入时选择一个起点，缓存复用时可能保留上一次的起点。其他浏览器默认从双城开始。切换时用约 0.36 秒叠化两张地图，旅人始终在前景。开启减少动态效果时显示静态双城。

用 `node tools/hero.cjs 4 1.06 > frame.svg` 可预览血月城堡的飞掠动作。第一个参数是从 0 到 11 的地图编号，第二个是 0 到 8 的动画内部时间，乘 5/8 即播放秒数。静帧简化了闪烁、围巾和转场。
