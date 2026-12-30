# V2 图像编辑记录

日期：2026-10-24。工具：内置 `image_gen.imagegen`。用途：为独立人物、车船动画和建筑近景制作背景底图，不生成网页控件。提示词使用英语以保留本次执行原文。

## 1. 总览动画底图

输入：`assets/scenes/overview-clean.jpg`。

原始输出：`/Users/plonguo/.codex/generated_images/01a16418-1339-70a3-8bbb-8132abd3bc91/exec-f9e02931-34d4-4322-868d-29c37e0c1ceb.png`。

网页资源：[overview-living.jpg](assets/scenes/overview-living.jpg)。JPEG 质量参数 88。

```text
Use case: precise-object-edit. Edit target: the supplied illustrated Paris overview, a local website background plate. Create a clean animation background plate at the same aspect ratio and composition. Remove ALL tiny pedestrians and human figures from plazas, bridges, sidewalks (including wheelchair figures), remove the single car on the lower foreground street, and remove the boat in the river; seamlessly reconstruct the paving, road and water underneath. Also remove only the three floating text blocks outside the laptop: top-left 'A picture is worth a thousand words' and 'MacBook shown a static webapp', the small garbled annotation to the left of the Louvre, and lower-center 'from discrete webpages...' block. Preserve the laptop and its screen contents, its entire crisp diagonal screen edge, all architecture, building positions, trees, bridges, roads, paper cream colors, delicate ink linework and isometric perspective exactly. Keep the browser bar at the top unchanged. Do not move, resize, redraw, add or remove any building. No new people, no vehicles, no text outside the laptop and browser bar. This plate will have animated people and cars and real HTML text layered over it, so the composition and positions must match the reference extremely closely.
```

## 2. 建筑近景底图

输入：上一阶段的原始 PNG 输出。

原始输出：`/Users/plonguo/.codex/generated_images/01a16418-1339-70a3-8bbb-8132abd3bc91/exec-fe14d32c-3384-44af-9aec-e53056a47728.png`。

网页资源：[city-living.jpg](assets/scenes/city-living.jpg)。JPEG 质量参数 88。

```text
Use case: precise-object-edit. Edit target: this clean Paris illustration. This is a background plate for zooming into the illustrated city. Remove ONLY the laptop computer and its shadow, and the paper map and tickets underneath it in the lower-left. Seamlessly replace that removed left area with the same plain warm ivory paper background. Let the Seine water and stone riverbank continue naturally to the left where the laptop used to occlude them, without adding objects. Keep ALL Paris buildings, towers, domes, trees, streets, bridge and their precise positions, scale, ink linework and colors unchanged. Keep the existing browser bar at the top unchanged. Do not zoom, crop, shift or recompose anything. No people or vehicles; they will be animated separately by the webpage. No extra text, no new architecture, no different palette. The result must overlay the input with identical landmark positions and camera framing.
```

提示词中的精确保持要求是编辑目标，不代表已通过逐像素一致性检验。已进行浏览器视觉检查；最终建筑热点按实际输出图片对齐。
