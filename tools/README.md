# Dailen 主页维护

## 补充内容

先编辑 [profile.json](../profile.json)。仓库公开，配置文件也会公开。简介和链接可以分别填写，每次只需改动需要展示的字段。

| 字段 | 内容 | 空值时的效果 |
| --- | --- | --- |
| `dialogue` | 英文像素对白，数组每项一页，用竖线分两行。优先于 about 和 focus，修改后重新生成面板 | 普通简介 |
| `wechat` | 与公开邮箱并排显示的微信号 | 仅显示邮箱 |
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

## 字标与旅人

技术栏按顺序展示 Go、Python、C++ 和 CV。前三格标出语言及使用方向，第四格对应 Fire-X 的[多视图重建实验](https://github.com/Dailen233/firex-platform/tree/master/experiments/d1-recon)。图片的替代文字会把 CV 展开成 Computer Vision。

[insignia.cjs](insignia.cjs) 里的 `glyphs` 按 11 格字高绘制，每个字符包含宽度和路径。替换名称时，尚未绘制的字符会让整组字标改用系统字体。修改技术栈后，请同步更新 [verify.cjs](verify.cjs) 中的字标和替代文字检查。

[traveler.cjs](traveler.cjs) 同时绘制观星台半身像、地图上的小人和 CV 卡片里的飞行镜头。地图小人背身站立，营地小人背身盘坐，两者共用兜帽和六帧围巾。营地围巾向左垂落，右侧轮廓与篝火共用 firelight 动画。镜头在云鲸、海底遗迹、风车岛和樱花湖畔四幕中短暂对焦。`focusOn` 附着在移动物体上，与物体同时平移、缩放和旋转。修改角色后，按下文「地图与动画」的四条命令重新生成整个主页。

## 动效与光源

[insignia.cjs](insignia.cjs) 中的 `period` 控制四件装备的主动作周期，默认 10.4 秒。`phase(i)` 让剑刃、晶核、弓箭和镜头依次相隔四分之一周期。弓弦两段和箭的位置都取自 `pull`，调整蓄力距离时会一起变化。

[lights.cjs](lights.cjs) 使用原画像素坐标定位星座、灯塔、通信天线、电网、瀑布与营火。改动项目背景的裁剪范围时，同步调整 `projectLights` 的视口。简介占用观星台中央时，星座和光迹一起隐藏。

[motion.cjs](motion.cjs) 将动画写进各自的 SVG。关键帧依次填写百分比、横纵位移、透明度、横纵缩放和旋转角度。仅在系统允许动态效果时播放，静态显示时保留装备和底图，隐藏临时光迹。

## After Hours

雨夜里，我敲着代码，忍不住点开了一段舞蹈视频，戴着耳机跟着节奏点头。橘猫抖抖耳朵，睁眼看了看屏幕，放轻脚步走过来，收腕蓄力后轻拍我的耳机。我吓了一跳，赶紧按下 Esc。等我重新敲起键盘，橘猫才回到桌角睡下。屏幕内的舞蹈动画来自哔哩哔哩 UP 主 sterry233 的[《大肥鱼记得吃饭哦》](https://b23.tv/ziDOebk)。

桌面版使用 [after-hours-footfall.webp](../assets/after-hours-footfall.webp)，窄屏版使用 [after-hours-footfall-small.webp](../assets/after-hours-footfall-small.webp)。两段静音动画均为 23 秒循环，每秒 24 帧。前 3 秒是代码编辑器，随后播放 15.5 秒的舞蹈。第 18.5 秒切到桌前特写，第 20.375 秒回到编辑器。生成主页时保留这两个文件。系统开启减少动态效果时，主页会显示由 [after-hours.cjs](after-hours.cjs) 绘制的 SVG 房间。

## 生成与检查

在仓库根目录使用 Node.js 24 运行下列命令，无需安装依赖。

```sh
node tools/panels.cjs
node tools/verify.cjs
```

一起提交配置、生成的 [README](../README.md) 和 `assets/` 中变动的 SVG。手动改动生成文件会在下次生成时被覆盖。检查脚本会比对生成结果，验证动画切换、空白和有内容时的排版结构、链接与转义。测试样例只在内存中渲染。

[frame.cjs](frame.cjs) 定义双线边框、切角和金色装饰。[atlas.cjs](atlas.cjs) 绘制观星台及四座浮岛，[vistas.cjs](vistas.cjs) 绘制项目和营地。全宽图片上下拼接，每条项目或贡献可独立点击。四座浮岛从同一张画面裁出，四个 `picture` 标签间不要加入空白。浏览器视口不超过 959px 时自动使用 640 单位宽的排版。新增内容后建议检查两种宽度。

## 板块取舍

- [Charlie Marsh](https://github.com/charliermarsh) 用简短介绍交代正在开发的工具、目标和联系方式。这里把简介和近况放在同一幅观星台里。
- [Simon Willison](https://github.com/simonw) 将近期发布、文章与学习笔记分开。这里把项目主页和具体贡献分开，支持追加经历和近期文章。
- [Anthony Fu](https://github.com/antfu) 把个人站、文章和其他站外内容集中在一行。这里用四座浮岛承载站外导航。
- [GitHub 个人资料](https://docs.github.com/en/account-and-profile/concepts/personal-profile) 已有置顶仓库和贡献活动视图。README 展示项目背景与可直接查阅的合并记录，省去重复统计。

## 地图与动画

[场景目录](../scenes/README.md) 的缩略图使用静帧。选择其中一张会打开单幕循环，导航栏支持前一幕、返回目录和后一幕。点击目录顶部或底部可返回 GitHub 个人主页。主页只嵌入一条动画横幅，无需预加载整套目录。

修改地图、动效或字形后，在仓库根目录依次运行下列命令。目录源数据和顺序在 [gallery.cjs](gallery.cjs) 的 `maps` 数组中，生成的 `scenes/` 目录应一起提交。

```sh
node tools/hero.cjs
node tools/gallery.cjs
node tools/panels.cjs
node tools/verify.cjs
```

| 编号 | 内容 | 源文件 |
| --- | --- | --- |
| 0–3 | 双城、萤火森林、雪原、火山 | [land.cjs](land.cjs) 和 [hero.cjs](hero.cjs) |
| 4–11 | 血月城堡、沉海遗迹、风车岛、霓虹雨城、日蚀沙海、樱花湖畔、环星观测站、双钟塔 | [worlds.cjs](worlds.cjs) 和 [events.cjs](events.cjs) |
| 12–15 | 灯火水巷、竹雨、晶洞、云鲸 | [expanse.cjs](expanse.cjs) 和 [arrivals.cjs](arrivals.cjs) |
| 16–19 | 荒原列车、星火书库、风暴灯塔、深夜终端 | [expanse.cjs](expanse.cjs) 和 [arrivals.cjs](arrivals.cjs) |

[hero.cjs](hero.cjs) 编排旅人、字形、每幕动作和混合顺序。[palette.cjs](palette.cjs) 为每幅背景单独生成最多 256 色的索引 PNG，保留暗部轮廓与单像素亮点。生成器只使用 Node.js 内置模块，播放时无需脚本、网络字体或外部图床。

每幕 5 秒，每组 20 幕都会遍历所有地图。三组共 60 次转场，连续 15 幕内不会重复同一幅地图。支持 CSS `random()` 时，浏览器在载入时选择起点，缓存复用可能保留之前的起点。其他浏览器从双城开始。场景叠化约 0.36 秒，旅人置于叠化层外。开启减少动态效果后，主页静止在双城，单幕页静止在所选地图的完整字形。

用 `node tools/hero.cjs 15 4 > frame.svg` 可预览云鲸。第一个参数是 0 到 19 的地图编号，第二个参数是 0 到 8 的内部时间，乘 5/8 即播放秒数。静帧简化了闪烁、围巾和转场。

### 设计参考

- [Omarchy 的屏保标识](https://omarchy.org/manual/branding/) 和 [TerminalTextEffects](https://chrisbuilds.github.io/terminaltexteffects/showroom/) 启发了逐字出场和光束扫字。顶部横幅的地图、角色和字形均由本仓库代码绘制。
- [Game Design Decal 的环境设计课](https://www.gamedesigndecal.com/pages/labs/lab9/lab9/) 讨论景深分层。这里把远景、中间的字形与近景动作分开绘制，给旅人保留固定的落脚点。
- [GitHub Markdown](https://docs.github.com/en/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/basic-writing-and-formatting-syntax) 中的相对链接承担选景导航，缩略图和链接都附有可读的替代文字。
