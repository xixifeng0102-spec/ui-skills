# V4 图像与来源记录

日期：2026-10-24。使用内置 `image_gen.imagegen`，未使用 CLI/API fallback。

四张新图都使用 [louvre-gallery.jpg](assets/scenes/louvre-gallery.jpg) 作为画风和材质参考，不复用其展厅布局。通过 `sips` 以质量参数 88 转为 JPEG，原始 PNG 保留。没有改动卢浮宫图片。图中没有固定游客；活动访客在网页中用同系列 SVG 人物绘制。

以下官方页面用于确认空间类型与辨识特征。新画面为插画演绎，不是精确建筑测绘、官网原画或实际参观路线。

## 埃菲尔铁塔第一层

资料：[官方介绍](https://www.toureiffel.paris/en/explore/first-floor)。

网页资源：[eiffel-interior.jpg](assets/scenes/eiffel-interior.jpg)。

原始输出：`/Users/plonguo/.codex/generated_images/01a16418-1339-70a3-8bbb-8132abd3bc91/exec-15bd5dc9-48b2-4bc4-ae7d-92065fb6b1f4.png`。

完整提示词：

```text
Use case: illustration-story.
Asset type: a text-free interior background for an interactive Paris illustrated website, matching an existing series.
Input image: drawing style, detail level and warm paper continuity reference only. Do not copy its Louvre paintings or its room design.
Style: delicate dark gray ink outlines, fine architectural hatching, subdued watercolor washes, cream stone, muted sage and slate accents, restrained warm gold. Elegant illustrated architecture, not photorealistic, not a glossy 3D render.
Composition: wide 16:9 landscape, exactly 1672 by 941 if possible. Leftmost 25 percent is clean warm ivory paper negative space reserved for real HTML text. The architectural space occupies the center and right, with a clear foreground floor for animated visitors. No drawn browser frame or UI. Use a slightly elevated three-quarter architectural viewpoint with an open foreground.
Constraints: no human visitors, no crowds, no labels, no text, no lettering, no logos, no watermarks, no interface, no laptop. Keep any figurative artworks or sculptures appropriate to the building. Artistic interpretation, not a surveyed floor plan.

Primary request: stand INSIDE the Eiffel Tower's FIRST-FLOOR visitor level, among its intricate warm bronze-brown riveted ironwork.
Show powerful diagonal lattice girders and cross braces framing an open promenade, a modern understated glass pavilion edge and a section of transparent glass floor with structural crossbeams beneath it. A protective glass balustrade looks out over soft pale-blue Seine water, tiny Paris roofs, green tree-lined streets and the Champ-de-Mars below. Make the interior structural experience unmistakable, not an exterior view of the full tower. A broad continuous light gray stone walking path remains clear in the lower foreground, and the glass floor sits toward the mid-right. Gentle daytime sky, quiet exploratory mood. Do not add another Eiffel Tower in the background. No palace columns, no painting gallery.

```

## 圣心堂中殿

资料：[官方介绍](https://www.sacre-coeur-montmartre.com/en/homepage/)。

网页资源：[montmartre-interior.jpg](assets/scenes/montmartre-interior.jpg)。

原始输出：`/Users/plonguo/.codex/generated_images/01a16418-1339-70a3-8bbb-8132abd3bc91/exec-6bc21500-620c-4061-a4af-4d528bdc17b0.png`。

完整提示词：

```text
Use case: illustration-story.
Asset type: a text-free interior background for an interactive Paris illustrated website, matching an existing series.
Input image: drawing style, detail level and warm paper continuity reference only. Do not copy its Louvre paintings or its room design.
Style: delicate dark gray ink outlines, fine architectural hatching, subdued watercolor washes, cream stone, muted sage and slate accents, restrained warm gold. Elegant illustrated architecture, not photorealistic, not a glossy 3D render.
Composition: wide 16:9 landscape, exactly 1672 by 941 if possible. Leftmost 25 percent is clean warm ivory paper negative space reserved for real HTML text. The architectural space occupies the center and right, with a clear foreground floor for animated visitors. No drawn browser frame or UI. Use a slightly elevated three-quarter architectural viewpoint with an open foreground.
Constraints: no human visitors, no crowds, no labels, no text, no lettering, no logos, no watermarks, no interface, no laptop. Keep any figurative artworks or sculptures appropriate to the building. Artistic interpretation, not a surveyed floor plan.

Primary request: enter the nave of the Sacré-Cœur Basilica in Montmartre, Paris.
Show its pale ivory Romano-Byzantine stone arches, massive rounded piers, soaring domed vaults, dark wooden chairs arranged on both sides of a clear broad central aisle, and a distant gold apse mosaic with a respectful small depiction of Christ in white with open arms. Side aisles and a few stained glass windows add gentle cool daylight. Architecture must feel Romanesque-Byzantine with round arches, not the pointed Gothic arches of Notre-Dame. The apse and warm gold mosaic should be visible toward upper-right, central aisle paving opens toward lower center-right. Quiet devotional atmosphere, muted gray-cream and subtle gold, not a dramatic fantasy cathedral.

```

## 凯旋门内部展室

资料：[官方介绍](https://www.paris-arc-de-triomphe.fr/en/discover/the-panorama)。

网页资源：[arc-interior.jpg](assets/scenes/arc-interior.jpg)。

原始输出：`/Users/plonguo/.codex/generated_images/01a16418-1339-70a3-8bbb-8132abd3bc91/exec-da1bb5dd-2bc5-4ba6-8ef2-d66a3d1ebf55.png`。

完整提示词：

```text
Use case: illustration-story.
Asset type: a text-free interior background for an interactive Paris illustrated website, matching an existing series.
Input image: drawing style, detail level and warm paper continuity reference only. Do not copy its Louvre paintings or its room design.
Style: delicate dark gray ink outlines, fine architectural hatching, subdued watercolor washes, cream stone, muted sage and slate accents, restrained warm gold. Elegant illustrated architecture, not photorealistic, not a glossy 3D render.
Composition: wide 16:9 landscape, exactly 1672 by 941 if possible. Leftmost 25 percent is clean warm ivory paper negative space reserved for real HTML text. The architectural space occupies the center and right, with a clear foreground floor for animated visitors. No drawn browser frame or UI. Use a slightly elevated three-quarter architectural viewpoint with an open foreground.
Constraints: no human visitors, no crowds, no labels, no text, no lettering, no logos, no watermarks, no interface, no laptop. Keep any figurative artworks or sculptures appropriate to the building. Artistic interpretation, not a surveyed floor plan.

Primary request: reveal the inner museum room and staircase of the Arc de Triomphe in a compact architectural cutaway.
Keep a recognizable portion of the pale limestone triumphal arch facade and sculpted frieze around the outside of the cutaway. Open the upper structure to show the spacious stone-lined museum hall inside the monument, with restrained modern display plinths, a small detailed model of the Arc de Triomphe on one central plinth, wall displays with no writing, and a curving spiral staircase rising at the far right toward the rooftop terrace. Reveal enough of the large arch vault below the museum floor to make the exterior/interior relationship legible, but keep the hall and broad clear floor dominant. A few pale Paris rooftops and radiating streets beyond the terrace can suggest the city. No paintings gallery, no arbitrary castle rooms, no decorative palace chandeliers.

```

## 凡尔赛宫镜厅

资料：[官方介绍](https://en.chateauversailles.fr/discover/estate/palace/hall-mirrors)。

网页资源：[versailles-interior.jpg](assets/scenes/versailles-interior.jpg)。

原始输出：`/Users/plonguo/.codex/generated_images/01a16418-1339-70a3-8bbb-8132abd3bc91/exec-e8600587-91dd-4fb5-a427-77109d208db2.png`。

完整提示词：

```text
Use case: illustration-story.
Asset type: a text-free interior background for an interactive Paris illustrated website, matching an existing series.
Input image: drawing style, detail level and warm paper continuity reference only. Do not copy its Louvre paintings or its room design.
Style: delicate dark gray ink outlines, fine architectural hatching, subdued watercolor washes, cream stone, muted sage and slate accents, restrained warm gold. Elegant illustrated architecture, not photorealistic, not a glossy 3D render.
Composition: wide 16:9 landscape, exactly 1672 by 941 if possible. Leftmost 25 percent is clean warm ivory paper negative space reserved for real HTML text. The architectural space occupies the center and right, with a clear foreground floor for animated visitors. No drawn browser frame or UI. Use a slightly elevated three-quarter architectural viewpoint with an open foreground.
Constraints: no human visitors, no crowds, no labels, no text, no lettering, no logos, no watermarks, no interface, no laptop. Keep any figurative artworks or sculptures appropriate to the building. Artistic interpretation, not a surveyed floor plan.

Primary request: enter the Hall of Mirrors in the Palace of Versailles.
Create a long luminous French Baroque gallery receding diagonally to the upper-right: tall arched windows along the garden-facing right wall with glimpses of formal gardens; equally tall arched mirrors opposite on the left reflecting those windows; pale pink and gray marble pilasters, restrained gilded capitals and bronze sculpture, a painted vaulted ceiling and a SINGLE central row of delicate crystal chandeliers. The entire broad herringbone parquet floor stays open and clear for walking visitor overlays. This room must be recognizable through mirrors, windows and reflections, not red walls hung with paintings. Soft daytime brightness and muted honey-gold palette, restrained grandeur matching the reference linework.

```

