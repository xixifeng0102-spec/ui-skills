# 固定画风与场景制作

| 项目 | 固定部分 | 随地点变化 |
| --- | --- | --- |
| 网页 | 暖纸色 #f4f0e4、深墨色 #34362c、深绿 #465440、圆角小浏览器与路径 | 地名、语言、说明、外链 |
| 排版 | 衬线标题、朴素无衬线正文、少量斜体、短横线、克制卡片 | 中文系统宋体回退，文案长度 |
| 插画 | 细灰黑线、少量排线、低饱和水彩、暖纸纹理、柔和日光、略俯视三分之四视角 | 当地建筑形态、材料、植被、地形 |
| 人物 | actors.js 同一 SVG 造型、比例与步态；鼠尾草绿、灰蓝、土褐 | 图上位置、透视尺寸与路线 |
| 交互 | 选建筑再深入、镜头缩放与淡入、路径和逐层返回 | 场景树、真实房间、热点 |

不要做写实照片、高光玩具 3D 或整张 UI 截图。人物统一性由代码资产保证，不能让图像模型每张图重画游客。

同系列指造型与步态一致，不是屏幕尺寸相同。城市鸟瞰里的微小人物不能原尺寸搬进室内近景。先判断是否需要人物；静谧展厅可以完全无人。需要时以同一深度的门或家具校准比例，不能仅凭“画面要动”添加人物。随包最深层展厅采用无人构图。

当前人物采用细墨线、实心裤腿与鞋、短外套、浅色围巾、软帽和小挎包，脚底为坐标锚点。保留柔和的双层投影与轻微步幅，避免粗线火柴人、过大的摆腿和上下跳动。人物根据路线左右方向镜像；换城市仍复用这套造型，只调整配色、比例与路线。

## 构图

- 优先约 1672 × 941 的 16:9 横图，实际尺寸写入 worlds，不相信提示词尺寸一定被遵守。
- 左侧约 25–28% 暖纸留白给 HTML 卡片，主体在中间与右侧，重要建筑留出边缘裁切空间。不绘制浏览器顶栏。
- 总览地标要能辨认且有足够清晰度供点击和近景；太小或放大模糊时生成独立外观图。
- 内部有清楚地面与入口；剖面表达所属关系，房间图提供真正的室内视角，不能继续放大外观。
- 手机裁切后保留主体，入口被裁掉时调整 mobileView 或标记，并保留文字入口，不能让热点漂离建筑。
- 不烘焙人车船；静态雕塑、宗教镶嵌画等可属于建筑，但不作为活动访客。

## 提示词骨架

```text
Use case: illustration-story.
Asset type: text-free architectural background for an interactive place-exploration website.
Subject: [place, landmark and exact exterior/interior space].
Reference images: [A = series style and palette only; B = verified architecture if available].
Style: delicate warm-gray ink outlines, fine architectural hatching, restrained watercolor on warm ivory paper; muted sage, dusty slate, cream stone and restrained gold. Match the established illustration series without copying unrelated architecture.
View: slightly elevated three-quarter architectural view, calm daytime light.
Composition: wide 16:9; left 27 percent quiet warm paper for real HTML copy; architecture center/right with edge margins; open foreground floor for animated visitors.
Architecture: [3–5 verified identifying features, correct local roof/wall forms and materials].
Space: [entrance, walkway, room relationship and room-specific details].
Constraints: no webpage, browser frame, lettering, labels, logos, watermarks, humans, cars or boats. No photorealism or glossy 3D. Artistic interpretation, not a surveyed floor plan.
Avoid: [specific confusion, such as mixing rounded basilica arches with pointed Gothic arches].
```

总览明确各地标相对位置与道路/水域。内部明确站在什么空间或剖开什么部分，避免模型继续画外观。输入地方照片时标明“形态参考”，系列图标明“画风参考”，避免照搬写实光照。修改本地图片前查看原图，保存独立版本。

## 每张图的验收

检查地标辨识、内部类型、左侧可读性、多余人物与伪文字、边缘截断；在最终图上标定路线。一次只修一个维度，避免系列漂移。

ASSET-SOURCES.md 记录文件、真实尺寸、资料 URL 与用途、日期/工具模式、完整提示词、参考图角色、压缩方式。本包 sample-prompts.md 是记录示例，虚构图不能作为真实地点资料。

工具不可用时保留未完成状态与缺图清单。提示词不等于插画已生成，程序生成的方块建筑不等于完成本画风。
