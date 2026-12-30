# V3：卢浮宫内部图像记录

日期：2026-10-24。使用内置 `image_gen.imagegen`，以现有图片为风格参考生成新内部场景，没有使用 CLI/API fallback。原始 PNG 保留；通过 `sips` 以质量参数 88 转为 JPEG，存入项目。

两张图都是新的插画演绎，不是官网视频里的内部画面，也不是实测平面图。绘画展厅参考主题来自[卢浮宫官方 Grande Galerie 介绍](https://www.louvre.fr/en/explore/the-palace/italian-painting-in-perspective)。建筑线条与色调沿用 V2，访客由原有 SVG 人物绘制并独立动画。

## 宫殿内部剖面

参考：[city-living.jpg](assets/scenes/city-living.jpg)。

原始输出：`/Users/plonguo/.codex/generated_images/01a16418-1339-70a3-8bbb-8132abd3bc91/exec-dd8a9e17-8bc8-4999-8a75-75b632ead334.png`。

网页资源：[louvre-interior.jpg](assets/scenes/louvre-interior.jpg)，1672 × 941。

```text
Use case: illustration-story.
Asset type: a text-free background plate for an interactive illustrated travel website.
Input image: reference image for the drawing style and palette ONLY; do not reproduce its browser UI, laptop or city composition.
Primary request: reveal the interior of the Louvre as an elegant isometric architectural cutaway, as if the same miniature palace from the reference were gently opened like a dollhouse.
Scene: one coherent limestone Louvre palace wing with its recognizable slate-blue mansard roof and ornate French facades. Remove the roof and front walls across the center and right to clearly reveal a long painting gallery with pale parquet flooring, muted burgundy wall panels, framed classical paintings, tall arches, a broad stone staircase and a smaller sculpture hall. The gallery is the dominant inviting destination. Keep some roof and exterior architecture around the cutaway so the relationship between outside and inside is immediately obvious. Ground it on warm ivory paper with light hand-drawn contact shadows, no floating exploded parts.
Style: match the reference's delicate dark gray ink contours, fine architectural hatching, soft flat watercolor washes, cream stone, slate blue roof, muted sage accents. Calm book illustration, precise architectural details, no photorealism and no 3D-render gloss.
Composition: wide 16:9 landscape. Leave the leftmost 25 percent as clean uninterrupted warm ivory negative space for real HTML copy; place the palace cutaway in the remaining center and right, with a generous margin on all sides. Whole cutaway visible, floors readable for moving visitor overlays.
Lighting: soft daylight, quiet museum atmosphere.
Constraints: no people at all (animated figures will be layered in code), no text, no labels, no logos, no watermarks, no browser frame, no controls, no arrows, no laptop. This is an artistic interpretation of the Louvre, not an exact floor plan.
```

## 绘画展厅

参考：上一张内部剖面的原始 PNG，保持建筑材料、色调和线条一致。

原始输出：`/Users/plonguo/.codex/generated_images/01a16418-1339-70a3-8bbb-8132abd3bc91/exec-84350d5f-e39a-4ed3-acca-843c0ff59e93.png`。

网页资源：[louvre-gallery.jpg](assets/scenes/louvre-gallery.jpg)，1672 × 941。

```text
Use case: illustration-story.
Asset type: a second, deeper interior scene for an interactive Louvre illustrated website.
Input image: style and architectural continuity reference. This new image is the view after clicking the long red-walled painting gallery in the reference cutaway.
Primary request: take the viewer INSIDE that painting gallery, closer to the paintings, parquet floor, arches and museum benches.
Scene: a long grand French palace painting gallery inspired by the Louvre's Grande Galerie; warm cream stone pilasters, muted terracotta-burgundy wall panels, a high pale coffered barrel vault with soft skylight, rows of gold-framed classical paintings and a few dark wood benches on herringbone parquet. Let the room recede diagonally into the upper-right with a cutaway open foreground, so it feels like the next page of the same tiny illustrated world. Keep the floor clear for animated visitors. Include a clearly visible arched doorway at the far end, no exterior city.
Style: exactly the same fine gray ink outlines, delicate architectural hatching and muted watercolor washes as the reference. Warm cream, dusty sage, soft gold, slate accents, quiet paper texture. Not photorealistic, not a game screenshot, not glossy 3D.
Composition: wide 16:9 landscape. Leftmost 25 percent clean warm ivory negative space for HTML copy, with no building overlapping it; gallery fills the rest of the image, inviting and detailed, complete foreground floor visible. Paintings show small classical landscapes and figures without any legible text.
Constraints: no people, no UI, no labels, no titles, no buttons, no map, no browser bar, no logo or watermark. Artistic interpretation, not an exact museum survey.
```

内部背景没有浏览器栏，使用完整图片；活动访客与点击区域共用 1672 × 941 的画面坐标。进入展厅后是新画面，不是把外观底图继续放大。

