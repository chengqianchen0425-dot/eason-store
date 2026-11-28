# EASON STORE — 主站

`easonstore.com` 的主站与中转站。视觉方向：立体主义（米白 / 翡翠绿 / 赭黄 / 梅红）。

## 结构

```
index.html                 主站单页
assets/style.css           全部样式
assets/app.js              分站筛选 / 随机跳转
shared/subsite-bar.html    分站通用顶栏（片段）
shared/subsite-bar.css     分站通用顶栏（样式，需部署到主站）
```

## 本地预览

直接用浏览器打开 `index.html` 即可，无需构建。

## 分站接入（每个子站加一条店招）

在子站 `index.html` 的 `<body>` 后第一行插入：

```html
<link rel="stylesheet" href="https://easonstore.com/shared/subsite-bar.css">
<div class="eason-bar">
  <a class="eason-bar-home" href="https://easonstore.com/">
    <span class="eason-bar-mark" aria-hidden="true"></span>
    EASON STORE
  </a>
  <span class="eason-bar-spacer"></span>
  <a class="eason-bar-all" href="https://easonstore.com/#directory">全部分站 ↗</a>
</div>
```

这条 bar 在正常文档流里，不会遮挡子站原有导航。

## 部署路线（B：独立子域名）

1. 新建 GitHub 仓库 `eason-store`，推送本目录，开启 Pages（`main:/`）。
2. 验证 `https://chengqianchen0425-dot.github.io/eason-store/`。
3. 在 Cloudflare 为 `sanguo.easonstore.com` 添加 DNS-only CNAME → `chengqianchen0425-dot.github.io`。
4. 把 `sanguo-quiz` 仓库的 Pages 自定义域名从 `easonstore.com` 改为 `sanguo.easonstore.com`，等证书批准。
5. 把 `eason-store` 仓库的 Pages 自定义域名设为 `easonstore.com`，等证书批准后开启 HTTPS enforced。
6. 验证：主站 200、七个子站 200、HTTPS 正常、旧链接重定向符合预期。

> 第 3-5 步之间主域名会短暂 404，必须在同一维护窗口内完成。

## 站点清单

| 站 | 地址 | 仓库 | 状态 |
|---|---|---|---|
| 主站 | easonstore.com | `eason-store`（待建） | 待部署 |
| 我有一道题 | question.easonstore.com | `question` | 在线 |
| 课文工坊 | ke.easonstore.com | `kewen` | 在线 |
| 三国 quiz | sanguo.easonstore.com | `sanguo-quiz` | 待迁移 |
| 万圣节 quiz | halloween.easonstore.com | `halloween-quiz` | 在线 |
| 天赋测评 | ce.easonstore.com | `talent-kit` | 在线 |
| 第三人 | thirdman.easonstore.com | `thirdman` | 在线（github.io） |
| 租赁 ERP Demo | ledger.easonstore.com | `ledger-rent-adjust-demo` | 测试（github.io） |
| 租赁 ERP 完整版 | — | `lease-erp-full-trial` | 内部 |
| AI 数据总线 | — | `ai-data-bus` | 内部 |
| Muse 议会 | — | `muse-council` | 内部 |
