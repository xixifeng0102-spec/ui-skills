# 参考素材记录

本目录用于本地复刻和视觉对照，页面明确链接回 [Flipbook 官网](https://flipbook.page/)。本项目不是 Flipbook 官方产品。

来源为官网展示的巴黎演示视频，下载文件名 `ParisExampleVideo.mp4`，本地原文件位于 `/Users/plonguo/Downloads/ParisExampleVideo.mp4`。视频尺寸为 1716 × 1080，时长约 14.4 秒。

| 页面素材 | 视频时间点 | 处理 |
| --- | --- | --- |
| `overview-clean.jpg` | 约 0.6 秒 | 从总览画面提取，使用图像编辑工具清理光标，再转为 JPEG |
| `cathedral.jpg` | 约 5 秒 | 稳定画面转为 JPEG |
| `interior.jpg` | 约 8 秒 | 稳定画面转为 JPEG |
| `towers.jpg` | 约 11.5 秒 | 稳定画面转为 JPEG |
| `itinerary-clean.jpg` | 约 13.5 秒 | 从行程画面提取，使用图像编辑工具清理光标，再转为 JPEG |
| `overview-living.jpg` | 基于 `overview-clean.jpg` | V2 使用 imagegen 清理固定人物、汽车、船和外围文字，保留建筑及电脑；成为实际总览底图 |
| `city-living.jpg` | 基于 V2 总览编辑结果 | V2 使用 imagegen 移除电脑、纸质地图和票据，补齐左侧背景与河岸；供四个城市地标近景使用 |

网页通过裁切隐藏原图浏览器栏，并在主要文字区域叠加真正的 HTML 标题、正文和控件。原图中部分装饰文字、地标标签仍保留。图像编辑可能改变细节，因此编辑图不应作为逐像素一致的参考。

V2 的两次编辑使用内置图像生成工具，完整提示词与输出路径见 [IMAGE-PROMPTS.md](IMAGE-PROMPTS.md)。编辑结果通过本机 `sips` 转为 JPEG，质量参数 88。活动人物、汽车和船由 `scene-world.js` 的 SVG 绘制、`world.css` 的 CSS 动画驱动，未把视频作为页面动画背景。V2 运行使用六张图片；`overview-clean.jpg` 作为 V1 参考保留。

## V3 新绘制的卢浮宫内部

| 页面素材 | 参考 | 用途 |
| --- | --- | --- |
| `louvre-interior.jpg` | `city-living.jpg` 的建筑线条、石材和屋顶色调 | 独立内部剖面，展示宫殿与展厅的关系 |
| `louvre-gallery.jpg` | 新内部剖面 | 点击绘画展厅后进入的独立室内画面 |

使用内置 `image_gen.imagegen` 生成，输出均为 1672 × 941，通过 `sips` 转成质量参数 88 的 JPEG。完整提示词、参考角色和原始输出路径见 [IMAGE-PROMPTS-V3.md](IMAGE-PROMPTS-V3.md)。展厅主题参考[卢浮宫官方 Grande Galerie 页面](https://www.louvre.fr/en/explore/the-palace/italian-painting-in-perspective)。这些是新插画演绎，不是官网视频截帧或实测博物馆结构。V3 实际运行使用八张图片。

## V4：其他建筑内部

| 页面素材 | 独立空间 | 尺寸 |
| --- | --- | --- |
| `eiffel-interior.jpg` | 铁塔第一层的钢架、玻璃地板与观景步道 | 1672 × 941 |
| `montmartre-interior.jpg` | 圣心堂中殿、圆拱与金色后殿镶嵌画 | 1671 × 941 |
| `arc-interior.jpg` | 凯旋门内部展室与楼梯的建筑剖面 | 1671 × 941 |
| `versailles-interior.jpg` | 凡尔赛宫镜厅 | 1672 × 941 |

四张都以 V3 的 `louvre-gallery.jpg` 作为画风参考，通过内置 `image_gen.imagegen` 生成，`sips` 以质量参数 88 转为 JPEG。卢浮宫原有素材未替换。各建筑官方参考页、原始输出位置与完整提示词见 [IMAGE-PROMPTS-V4.md](IMAGE-PROMPTS-V4.md)。V4 实际运行使用十二张图片，新增内部没有固定游客，人物由原 SVG 系列独立绘制并动画。

初始 WebP 导出因本机 FFmpeg 缺少对应编码器失败，当前使用 JPEG。未为此额外安装编码器。

`reference/` 中的中间产物只供本地对照，不由开发服务器提供，也不是网页运行的依赖。官方素材的权利归其权利人；此记录只说明来源，不代表已获得素材分发许可。后续通用 skill 使用新生成或用户有权使用的素材。
