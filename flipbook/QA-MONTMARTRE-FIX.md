# Montmartre 放大后右侧留白修复

日期：2026-10-24。状态：DONE。

## 原因与修复

桌面实测：场景宽 1144 px，Montmartre 的放大镜头右侧缺少约 253.11 px。建筑位于原图最右侧，原来的 `frameCamera` 强行将建筑对齐到画面的 64% 处，没有限制图片移动边界。

在 `scene-world.js` 中为共享镜头增加覆盖约束：缩放后的图片至少覆盖可见区域的宽高，再将横纵移动限制在图片可覆盖的范围内。Montmartre 桌面仍使用原有 1.85 倍放大；图片、人物和入口继续共享同一个镜头。无需修改插画。

## 证据

- 两项新回归测试在修复前均失败，分别捕捉右侧空白和边缘/短图片覆盖不足；修复后通过。
- 原有手机居中测试的输入本身会露边，因此改为有足够边距的焦点，保留对正常居中的验证；新增测试验证边缘优先铺满。
- `pnpm run check` 通过，`pnpm test` 18/18 通过，无跳过。
- Chrome 1512 px 与 390 px 模拟视口下，五栋建筑近景共 10 组覆盖测量全部通过（浮点误差小于 0.001 px）。
- 实际点击总览 → Montmartre、近景 → 圣心堂内部、手机内部 → Montmartre 均成功。
- 桌面进入 Montmartre、手机进入内部，各采样 20 次动画中的图片边界，均未出现可见空白；单元测试另验证镜头插值的起点、中间点与终点。
- 原始测量：[覆盖与动画记录](verification/montmartre-fill-checks.json)。
- 截图：[桌面](verification/montmartre-fill-desktop.png)、[手机](verification/montmartre-fill-mobile.png)。

浏览器的只读执行环境不提供 requestAnimationFrame，最初逐帧采样尝试失败，后改用连续 DOM 边界测量完成验证。手机为模拟视口，未验证实体设备或其他浏览器。本轮未提交或部署。
