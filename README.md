# RikkaLove0721 · GitHub Pages

个人的静态站点仓库，收录自己写的网页小工具与数据分析页面。纯静态托管，没有构建步骤，克隆下来直接双击 `index.html` 就能看。

- 在线访问：<https://rikkalove0721.github.io/>
- 源码仓库：<https://github.com/RikkaLove0721/RikkaLove0721.github.io>

## 速览

| 项目 | 路径 | 说明 |
| --- | --- | --- |
| 站点导航 | [`index.html`](index.html) | 本站首页，分类卡片式目录 |
| 排便模拟器 | [`toilet-sim/`](toilet-sim/) | 趣味互动页：占用计时、排泄称重、冲水与卷纸拖拽 |
| 群聊分析 | [`chat-analysis/`](chat-analysis/) | QQ 群「RED.25糖渍小番茄」的完整数据分析报告 |

全站共 3 个独立页面模块，纯 HTML / CSS / 原生 JS，不含框架、不加打包工具。

## 在线导航

- 站点首页：<https://rikkalove0721.github.io/>
- 排便模拟器：<https://rikkalove0721.github.io/toilet-sim/>
- 群聊分析：<https://rikkalove0721.github.io/chat-analysis/>

「群聊分析」内部按主题分为五个板块：

| 板块 | 内容 |
| --- | --- |
| `analyse/` | 统计分析：总览、时间分布、内容、互动、媒体 |
| `report/` | 综合报告：文化、冲突、敏感内容、机器人行为 |
| `topic/` | 话题专题：日常、情感、娱乐、游戏、社交、学习 |
| `personality/` | 人格画像：10 位高频发言人各自的独立页面 |
| `more/` | 补充榜单：精彩时刻与传奇记录 |

## 目录结构

```
.
├── index.html              # 站点首页（导航目录）
├── style.css               # 首页样式
├── site.js                 # 首页数据：作者信息、友情链接
├── assets/
│   └── fonts/              # 全站共享的 Inter 字体（woff2 + @font-face 声明）
├── toilet-sim/             # 排便模拟器
│   └── index.html
├── chat-analysis/          # 群聊分析（33 个页面）
│   ├── index.html
│   └── analyse/  report/  topic/  personality/  more/
├── wc/                     # 兼容跳转：旧路径 -> toilet-sim/
├── ChatAnalysis/           # 兼容跳转：旧路径 -> chat-analysis/
├── LICENSE
└── README.md
```

## 技术说明

- **零构建**：所有页面都是手写 HTML，改完直接提交即可生效，不需要 `npm install` 或打包流程。
- **字体本地化**：Inter 字体以 woff2 形式存放在 `assets/fonts/`，通过 `@font-face` 引用，不依赖 Google Fonts 等外部 CDN，断网也能正常显示。
- **无第三方依赖**：除页面内容里的外链（如 GitHub 主页、友情链接）外，渲染所需资源全部在本仓库内。
- **主题**：「群聊分析」各页支持明暗主题切换，偏好保存在浏览器本地。

## 兼容跳转

早期目录名不够直观，已做如下重命名，旧路径保留了一个跳转页以免外链失效：

| 旧路径 | 新路径 |
| --- | --- |
| `wc/` | `toilet-sim/` |
| `ChatAnalysis/RED.25糖渍小番茄/` | `chat-analysis/` |

旧的深层页面地址（如 `ChatAnalysis/RED.25糖渍小番茄/analyse/overview.html`）不会自动跳转，如需长期引用请改用新路径。

## 许可协议

本项目采用 [MIT](LICENSE) 许可协议。
