# Dailen 主页维护

## 补充内容

先编辑 [profile.json](../profile.json)。仓库公开，配置文件也会公开。简介和链接可以分别填写，每次只需改动需要展示的字段。

| 字段 | 内容 | 空值时的效果 |
| --- | --- | --- |
| `about` | 字符串数组，每个元素是一段简介，支持中文、英文及自动折行 | 观星台中央显示飞鸟星座 |
| `focus` | 一句当前研究或开发方向 | 不占用一行 |
| `links.website` | 个人网站 | 传送门 |
| `links.writing` | 博客、笔记或文章索引 | 羽毛笔和书 |
| `links.resume` | 公开简历页面或 PDF | 蜡封卷轴 |
| `links.contact` | 联系页面，或允许公开的 `mailto:` 地址 | 信箱 |
| `contributions` | 已合并的公开 PR，按展示顺序填写 `repo`、数字 `pr`、`title`，可加 `short` | 隐藏 Open Source 板块 |
| `highlights` | 经历、竞赛、演讲或发布记录，每条包含 `title`，可加 `date`、`short`、`url` | 隐藏 Highlights 板块 |
| `articles` | 精选文章或笔记，每条包含 `title`、`url`，可加 `date`、`short` | 隐藏 Recent Writing 板块 |

四座浮岛分别接受独立链接。空字符串会保留画面和名称，填入链接并重新生成后，整座岛可点击，名称变成金色并显示箭头。除联系邮箱外，均使用完整 HTTPS 地址。文章索引和单篇文章可独立配置。

列表从上往下展示，`short` 是可选的窄屏短标题，`date` 是显示用字符串。贡献记录采用人工精选，页面不会实时查询合并状态。项目和技术栏文案仍在 [panels.cjs](panels.cjs) 开头的 `projects` 与 `technologies` 中。项目的 `detail` 和 `short` 对应桌面版与窄屏版。

## 生成与检查

在仓库根目录使用 Node.js 24 运行下列命令，无需安装依赖。

```sh
node tools/panels.cjs
node tools/verify.cjs
```

一起提交配置、生成的 [README](../README.md) 和 `assets/` 中变动的 SVG。手动改动生成文件会在下次生成时被覆盖。检查脚本会比对生成结果，验证动画切换、空白和有内容时的排版结构、链接与转义。测试样例只在内存中渲染。

[frame.cjs](frame.cjs) 定义双线边框、切角和金色装饰。[atlas.cjs](atlas.cjs) 绘制观星台及四座浮岛，[vistas.cjs](vistas.cjs) 绘制项目和营地。全宽图片上下拼接，每条项目或贡献可独立点击。四座浮岛从同一张画面裁出，四个 `picture` 标签间不要加入空白。浏览器视口不超过 600px 时自动使用 640 单位宽的排版。新增内容后建议检查两种宽度。

## 板块取舍

- [Charlie Marsh](https://github.com/charliermarsh) 用简短介绍交代正在开发的工具、目标和联系方式。这里把简介和近况放在同一幅观星台里。
- [Simon Willison](https://github.com/simonw) 将近期发布、文章与学习笔记分开。这里把项目主页和具体贡献分开，支持追加经历和近期文章。
- [Anthony Fu](https://github.com/antfu) 把个人站、文章和其他站外内容集中在一行。这里用四座浮岛承载站外导航。
- [GitHub 个人资料](https://docs.github.com/en/account-and-profile/concepts/personal-profile) 已有置顶仓库和贡献活动视图。README 展示项目背景与可直接查阅的合并记录，省去重复统计。

## 地图与动画

在仓库根目录运行 `node tools/hero.cjs` 即可重建 SVG。生成器使用 Node.js 内置模块。图像和动画不依赖第三方服务。

- [land.cjs](land.cjs) 提供像素画布与最初四张地图。
- [worlds.cjs](worlds.cjs) 绘制血月城堡、沉海遗迹、浮空风车岛、霓虹雨城、日蚀沙海、樱花湖畔、环星观测站和双钟塔。
- [events.cjs](events.cjs) 为新地图添加飞行、降雨、齿轮等动作。
- [hero.cjs](hero.cjs) 绘制角色、字形和特效，编排场景顺序。

每幕 5 秒。每 12 幕用一种排列走遍所有地图，三组排列循环。支持 CSS random() 的浏览器在载入时选择一个起点，缓存复用时可能保留上一次的起点。其他浏览器默认从双城开始。切换时用约 0.36 秒叠化两张地图，旅人始终在前景。开启减少动态效果时显示静态双城。

用 `node tools/hero.cjs 4 1.06 > frame.svg` 可预览血月城堡的飞掠动作。第一个参数是从 0 到 11 的地图编号，第二个是 0 到 8 的动画内部时间，乘 5/8 即播放秒数。静帧简化了闪烁、围巾和转场。
