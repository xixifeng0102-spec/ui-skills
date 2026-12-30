# 模板、数据与接入

app.js 管理导航、镜头、焦点、暂停和图片错误；model.js 校验数据、路径和文字转义；camera.js 包含露边修复；actors.js 固定人物车船；styles.css/motion.css 定义主题和动作；place.json 保存地点内容。server.mjs 仅本地预览，监听 127.0.0.1；verify.mjs 和 tests/ 用于检查。无第三方包、构建或运行时 AI。

## place.json

阅读随包实例后按以下语义修改，不必沿用示例名称或数量。

| 层级 | 字段 | 含义 |
| --- | --- | --- |
| 地点 | id, lang, title, description, root, note | 地点标识、HTML 语言、站点信息、根场景、可见说明；id 隔离暂停偏好 |
| 地点 | ui | 通用按钮和路径文案，保留键，按语言全部替换 |
| 地点 | worlds, scenes | 图片字典、场景数组；数组顺序不决定导航 |
| world | image, width, height, alt, actors | 项目内图片路径、真实宽高、说明、活动对象 |
| scene | id, kind, parent, world, label, title | 场景 ID；overview/closeup/interior；父级（根为 null）；图片 ID；路径短名与主标题 |
| scene | eyebrow, subtitle, description, caption, hint | 小字、副标题、正文、空间说明、底部提示，均为普通文字 |
| scene | url, returnLabel | 可选官方 HTTPS 链接和返回文案 |
| scene | view, mobileView, portals | 可选桌面/手机镜头、进入直属子场景的热点 |

ID 用小写英文、数字、短横线，首字符为字母。图片路径为 assets/scenes/<slug>.jpg/jpeg/png/webp，不用绝对路径、热链或 ../。校验器验证结构与文件存在，不能判断插画是否像目标地点。

### 镜头与热点

view={x,y,scale}：x/y 为整张图的归一化落点，0 左/上、1 右/下；scale 为相对可见宽度的缩放。可选 anchorX/anchorY 为期望落点的屏幕位置。近景默认桌面 x=.64、手机 x=.5，y=.49；无 view 默认居中铺满。mobileView 未指定时沿用 view。

手机裁切不改变热点坐标。缩放取 max(目标缩放,宽覆盖,高覆盖)，平移限制在“容器尺寸减缩放图片尺寸”到 0；边缘地标可以偏离理想中心，不能露底。

```json
{
  "target":"museum-inside",
  "label":"走进美术馆",
  "polygon":[[0.48,0.39],[0.55,0.23],[0.72,0.20],[0.96,0.35],[0.96,0.62],[0.50,0.60]],
  "focus":[0.71,0.47],"scale":2.8,"marker":[0.70,0.54],"cue":"进入"
}
```

这些坐标只适合示例。polygon 沿建筑轮廓；focus 为镜头落点；marker 位于入口。全用原图 0–1 坐标。CSS 抵消标记缩放以保持点击尺寸。新内部需要独立 world、scene、父级 portal；parent 指回所属上一级。父级可有多个 portal，叶子仍有返回。不要用数组索引生成路径。

### 活动对象

```json
{"kind":"person","from":[1000,800],"to":[1150,710],"size":2.4,"duration":26,"delay":-8,"color":"#788473"}
```

from/to 是 world 实际像素坐标，代表脚底/车底。size 缩放固定 SVG；duration 为每趟秒数；负 delay 打散起步。kind 为 person/car/boat，车可设 reverse=true。按透视调尺寸，检查不穿墙或家具。目前是直线路线与两端淡入淡出，转弯道路需要另做路径动画，不能声称已支持。

不需要人物的空间使用 `"actors": []`，不必修改渲染器或隐藏整个插画层。室内近景的 size 不能照搬室外；若加入人物，应和同深度的门、家具比较身高。随包 gallery 的 actors 为空，文案也不再提示暂停访客。

## 接入已有框架

先在独立目录完成真实内容与验收，再封装。不要直接把 app.js 引入宿主应用：它操作 document、URL hash、全局样式和监听器。封装时限定组件容器、结合宿主路由，卸载清理 ResizeObserver、媒体偏好/可见性/hash 监听和 Web Animations；也可先用受控 iframe 隔离独立页。

可直接复用 camera.js、actors.js、model.js，保持坐标与校验。文案通过框架转义，不把检索内容作为可执行 HTML。迁移不意味着换主题或重新设计人物。

## 体积与托管

插画通常占主要体积，按画质转 JPEG/WebP并校对尺寸。首屏只加载当前图，预取第一个直属子场景，不一次加载全城。运行文件是 index.html、styles.css、motion.css、app.js、model.js、camera.js、actors.js、place.json、assets/scenes/。不发布参考视频、原图全集、测试或截图。静态托管即可；是否部署由用户任务决定，免费额度届时查询官方说明。
