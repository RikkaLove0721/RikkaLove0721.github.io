# RikkaLove0721 · GitHub Pages

个人项目的网页索引。把散在各个仓库里的东西收在一页上，点卡片直接跳仓库。

- 在线访问：<https://rikkalove0721.github.io/>
- 源码仓库：<https://github.com/RikkaLove0721/RikkaLove0721.github.io>

## 速览

页面上的卡片由 `site.js` 里的 `SITE_PROJECTS` 渲染，目前收录：

| 项目 | 仓库 | 说明 |
| --- | --- | --- |
| 孤高旅斗 | [`Personal-AI-game`](https://github.com/RikkaLove0721/Personal-AI-game) | 勇者系列合并版，含局域网联机服务端 |
| Curvature-Start-Game | [`Curvature-Start-Game`](https://github.com/RikkaLove0721/Curvature-Start-Game) | 自由组装车辆参与作战的联机游戏 |
| MC 工程图 | [`Image-to-MC`](https://github.com/RikkaLove0721/Image-to-MC) | 建筑照片转 Minecraft 方块模型 |
| 本站源码 | [`RikkaLove0721.github.io`](https://github.com/RikkaLove0721/RikkaLove0721.github.io) | 这个页面本身 |

## 加一个项目

打开 `site.js`，往 `SITE_PROJECTS` 里加一条就够，卡片会自动出现：

```js
{
  group: "tools",              // games / tools / more，决定归到哪个分类
  icon: "cube",                // game / car / cube / page / link
  title: "项目名",
  repo: "仓库名",               // 拼成 https://github.com/RikkaLove0721/<repo>
  desc: "一句话说明",
  lang: "Python",              // 语言标签，可省略
  stars: 3,                    // 星标数，不填则不显示
  note: "桌面版",               // 额外小标签，可省略
  updated: "2026-11-13"        // 更新时间，可省略
}
```

## 目录结构

```
.
├── index.html          # 页面骨架：导航、首屏、三个分类容器
├── style.css           # 全部样式（设计变量集中在 :root）
├── site.js             # 项目数据 + 卡片渲染 + 页脚信息
├── assets/
│   ├── avatar.png      # GitHub 头像（本地副本，不引外链）
│   └── fonts/          # Inter 字体：inter.css + 4 个 woff2
├── toilet-sim/         # 排便模拟器（未在首页展示，可直接访问）
├── chat-analysis/      # 群聊分析（未在首页展示，可直接访问）
├── wc/                 # 兼容跳转：旧路径 -> toilet-sim/
├── ChatAnalysis/       # 兼容跳转：旧路径 -> chat-analysis/
├── LICENSE
└── README.md
```

## 技术说明

- **零构建**：手写 HTML / CSS / 原生 JS，改完提交即生效，不需要 `npm install`。
- **零外部依赖**：字体与头像都在 `assets/` 本地，页面渲染不请求任何 CDN；断网也能正常显示（只有页脚的浏览量徽章会隐藏）。
- **数据驱动**：卡片不是写死在 HTML 里的，全部由 `site.js` 的数组生成，增删项目不用碰页面结构。
- **无障碍**：保留跳转链接、`aria` 标注与键盘焦点样式，并遵循系统的「减弱动效」设置。

## 兼容跳转

早期目录名不够直观，已重命名，旧路径保留跳转页以免外链失效：

| 旧路径 | 新路径 |
| --- | --- |
| `wc/` | `toilet-sim/` |
| `ChatAnalysis/RED.25糖渍小番茄/` | `chat-analysis/` |

旧的深层页面地址（如 `ChatAnalysis/RED.25糖渍小番茄/analyse/overview.html`）不会自动跳转，如需长期引用请改用新路径。

## 许可协议

本项目采用 [MIT](LICENSE) 许可协议。
