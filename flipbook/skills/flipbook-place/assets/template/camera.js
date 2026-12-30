// view 的坐标指向整张图中的建筑；输出的变换把建筑对齐到可见画面。
export function frameCamera(view, viewport, plane, mobile = false) {
  // 像移动一张铺满相框的照片：先保证宽高足够，再限制移动范围，避免边缘建筑居中时露底。
  const scale = Math.max(view.scale * viewport.width / plane.width, viewport.width / plane.width, viewport.height / plane.height);
  const x = viewport.width * (view.anchorX ?? (mobile ? .5 : .64)) - view.x * plane.width * scale;
  const y = viewport.height * (view.anchorY ?? .49) - view.y * plane.height * scale;
  return {
    scale,
    x: Math.min(0, Math.max(viewport.width - plane.width * scale, x)) - plane.left,
    y: Math.min(0, Math.max(viewport.height - plane.height * scale, y)) - plane.top,
  };
}

export function cameraTransform(frame) {
  return `translate(${frame.x}px, ${frame.y}px) scale(${frame.scale})`;
}

