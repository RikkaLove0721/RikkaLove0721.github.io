/* ============================================================
   站点信息
   ============================================================ */
const SITE_AUTHOR = "RikkaLove0721";
const SITE_AUTHOR_URL = "https://github.com/RikkaLove0721";
const SITE_REPO_NAME = "RikkaLove0721.github.io";
const SITE_REPO_URL = "https://github.com/RikkaLove0721/RikkaLove0721.github.io";
const SITE_TECH_NAME = "技术支持";
const SITE_TECH_URL = "https://github.com/JularDepick";

const GITHUB_USER = "RikkaLove0721";

/* ============================================================
   动漫人物数据
   图片为用户提供的本地参考图（assets/img/）。
   每人：名字 + 标志性台词，图片做背景，左右交替布局。
   ============================================================ */
const CHARACTERS = [
  { name: "小鸟游六花", en: "Rikka Takanashi", quote: "放逐吧，这个世界。", img: "assets/img/rika.jpg" },
  { name: "伊莉雅斯菲尔", en: "Illyasviel", quote: "我，是魔法少女。", img: "assets/img/illya.png" },
  { name: "栗山未来", en: "Mirai Kuriyama", quote: "我不讨厌你哦。", img: "assets/img/mirai.jpg" },
  { name: "艾莉丝", en: "Eris Boreas Greyrat", quote: "命运，早已注定。", img: "assets/img/eris.jpg" }
];

/* ============================================================
   物理学家数据
   肖像为用户提供的黑白照片（assets/img/），左右交替布局。
   ============================================================ */
const PHYSICISTS = [
  {
    key: "bohr",
    name: "尼尔斯·玻尔",
    en: "Niels Bohr",
    img: "assets/img/bohr.jpg",
    formula: 'E<sub>n</sub> = −13.6 / n<sup>2</sup> eV',
    formulaName: "氢原子能级",
    quote: "谁要是第一次听说量子力学而没有感到震惊，那他一定是没听懂。"
  },
  {
    key: "einstein",
    name: "阿尔伯特·爱因斯坦",
    en: "Albert Einstein",
    img: "assets/img/einstein.jpg",
    formula: 'E = mc<sup>2</sup>',
    formulaName: "质能方程",
    quote: "想象力比知识更重要。"
  },
  {
    key: "schrodinger",
    name: "埃尔温·薛定谔",
    en: "Erwin Schrödinger",
    img: "assets/img/schrodinger.jpg",
    formula: 'iℏ ∂/∂t Ψ = Ĥ Ψ',
    formulaName: "薛定谔方程",
    quote: "我不喜欢量子力学，我很遗憾曾经和它有过关系。"
  }
];

/* ============================================================
   项目数据
   ============================================================ */
const SITE_PROJECTS = [
  {
    group: "games",
    icon: "game",
    title: "孤高旅斗",
    repo: "Personal-AI-game",
    desc: "勇者系列合并版：打巨龙、局域网对决都收进来了，带一个独立服务端。",
    lang: "JavaScript",
    note: "含服务端"
  },
  {
    group: "games",
    icon: "car",
    title: "Curvature-Start-Game",
    repo: "Curvature-Start-Game",
    desc: "用丰富组件自由组装车辆参与作战，内含多种竞技与娱乐模式，支持联机。",
    lang: "JavaScript",
    updated: "2026-12-01"
  },
  {
    group: "tools",
    icon: "cube",
    title: "MC 工程图",
    repo: "Image-to-MC",
    desc: "把一张建筑照片转成 Minecraft 1.12.2 的方块模型，附方块清单、等轴测预览与分层视图。",
    lang: "Python",
    note: "桌面版"
  },
  {
    group: "more",
    icon: "page",
    title: "本站源码",
    repo: "RikkaLove0721.github.io",
    desc: "这个页面所在的仓库。纯静态、零构建，字体与图片全部本地化。",
    lang: "HTML",
    stars: 2
  }
];

const SITE_FRIEND_LINKS = [
  { name: "JularDepick's GitHub Pages", url: "https://JularDepick.github.io" }
];

/* ============================================================
   图标
   ============================================================ */
const SITE_ICONS = {
  game: '<path d="M6 11h4M8 9v4"/><path d="M15.5 12h.01M18 10h.01"/><path d="M17.3 5H6.7a4 4 0 0 0-3.9 3l-1 5.6A3.2 3.2 0 0 0 5.2 17c.9 0 1.7-.4 2.3-1l1.2-1.4h6.6l1.2 1.4c.6.6 1.4 1 2.3 1a3.2 3.2 0 0 0 3.4-3.4l-1-5.6a4 4 0 0 0-3.9-3z"/>',
  car: '<path d="M5 17h14"/><path d="M6 17v2M18 17v2"/><path d="M4 13l1.4-4.2A2 2 0 0 1 7.3 7.4h9.4a2 2 0 0 1 1.9 1.4L20 13"/><rect x="3" y="13" width="18" height="4" rx="1.4"/><path d="M7 15h.01M17 15h.01"/>',
  cube: '<path d="M21 8.5v7a2 2 0 0 1-1 1.7l-7 4a2 2 0 0 1-2 0l-7-4a2 2 0 0 1-1-1.7v-7a2 2 0 0 1 1-1.7l7-4a2 2 0 0 1 2 0l7 4a2 2 0 0 1 1 1.7z"/><path d="m3.3 7.4 8.7 5 8.7-5"/><path d="M12 22V12.4"/>',
  page: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M9 13h6M9 17h4"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>'
};

const ARROW_SVG = '<svg class="icon card-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>';

function iconSvg(name) {
  return '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    (SITE_ICONS[name] || SITE_ICONS.link) + '</svg>';
}

/* ============================================================
   项目卡片
   ============================================================ */
function buildCard(opts) {
  const a = document.createElement("a");
  a.className = "card";
  a.href = opts.href;
  if (opts.external) {
    a.target = "_blank";
    a.rel = "noopener noreferrer";
  }

  const icon = document.createElement("span");
  icon.className = "card-icon";
  icon.innerHTML = iconSvg(opts.icon);

  const body = document.createElement("span");
  body.className = "card-body";

  const title = document.createElement("span");
  title.className = "card-title";
  title.textContent = opts.title;
  body.appendChild(title);

  if (opts.desc) {
    const desc = document.createElement("span");
    desc.className = "card-desc";
    desc.textContent = opts.desc;
    body.appendChild(desc);
  }

  const metaBits = [];
  if (opts.lang) metaBits.push('<span class="tag">' + opts.lang + "</span>");
  if (typeof opts.stars === "number" && opts.stars > 0) {
    metaBits.push('<span class="tag tag-ghost">★ ' + opts.stars + "</span>");
  }
  if (opts.note) metaBits.push('<span class="tag tag-ghost">' + opts.note + "</span>");
  if (opts.updated) metaBits.push('<span class="meta-date">更新 ' + opts.updated + "</span>");
  if (metaBits.length) {
    const meta = document.createElement("span");
    meta.className = "card-meta";
    meta.innerHTML = metaBits.join("");
    body.appendChild(meta);
  }

  a.appendChild(icon);
  a.appendChild(body);
  a.insertAdjacentHTML("beforeend", ARROW_SVG);
  return a;
}

/* ============================================================
   渲染
   ============================================================ */

/* --- 动漫人物：图片做背景，左右交替，浮字显示名字 + 一句台词 --- */
function renderAnime() {
  const grid = document.getElementById("anime-grid");
  if (!grid) return;
  CHARACTERS.forEach(function (ch, i) {
    const row = document.createElement("div");
    row.className = "figure-row" + (i % 2 === 0 ? "" : " figure-row-flip");

    const figure = document.createElement("figure");
    figure.className = "figure";

    const img = document.createElement("img");
    img.className = "figure-img";
    img.src = ch.img;
    img.alt = ch.name;
    figure.appendChild(img);

    const caption = document.createElement("figcaption");
    caption.className = "figure-caption";

    const name = document.createElement("div");
    name.className = "figure-name";
    name.textContent = ch.name;
    caption.appendChild(name);

    const en = document.createElement("div");
    en.className = "figure-en";
    en.textContent = ch.en;
    caption.appendChild(en);

    const quote = document.createElement("div");
    quote.className = "figure-quote";
    quote.textContent = "「" + ch.quote + "」";
    caption.appendChild(quote);

    figure.appendChild(caption);
    row.appendChild(figure);
    grid.appendChild(row);
  });
}

/* --- 物理学家：黑白照片背景 + 名言 + 公式，左右交替 --- */
function renderPhysics() {
  const grid = document.getElementById("physicist-grid");
  if (!grid) return;
  PHYSICISTS.forEach(function (p, i) {
    const row = document.createElement("div");
    row.className = "figure-row" + (i % 2 === 0 ? "" : " figure-row-flip");

    const figure = document.createElement("figure");
    figure.className = "figure figure-phys";

    const img = document.createElement("img");
    img.className = "figure-img";
    img.src = p.img;
    img.alt = p.name;
    figure.appendChild(img);

    const caption = document.createElement("figcaption");
    caption.className = "figure-caption";

    const name = document.createElement("div");
    name.className = "figure-name";
    name.textContent = p.name;
    caption.appendChild(name);

    const en = document.createElement("div");
    en.className = "figure-en";
    en.textContent = p.en;
    caption.appendChild(en);

    const quote = document.createElement("div");
    quote.className = "figure-quote";
    quote.textContent = p.quote;
    caption.appendChild(quote);

    const formula = document.createElement("div");
    formula.className = "formula";
    formula.innerHTML = p.formula;
    caption.appendChild(formula);

    const fname = document.createElement("div");
    fname.className = "formula-name";
    fname.textContent = p.formulaName;
    caption.appendChild(fname);

    figure.appendChild(caption);
    row.appendChild(figure);
    grid.appendChild(row);
  });
}

/* --- 项目 --- */
SITE_PROJECTS.forEach(function (p) {
  const grid = document.getElementById("grid-" + p.group);
  if (!grid) return;
  grid.appendChild(buildCard({
    href: "https://github.com/" + GITHUB_USER + "/" + p.repo,
    external: true,
    icon: p.icon,
    title: p.title,
    desc: p.desc,
    lang: p.lang,
    stars: p.stars,
    note: p.note,
    updated: p.updated
  }));
});

const friendGrid = document.getElementById("grid-more");
if (friendGrid) {
  SITE_FRIEND_LINKS.forEach(function (link) {
    friendGrid.appendChild(buildCard({
      href: link.url,
      external: true,
      icon: "link",
      title: link.name,
      desc: "友情链接"
    }));
  });
}

/* --- 启动 --- */
renderAnime();
renderPhysics();

/* --- 页脚 --- */
const authorLink = document.getElementById("author-link");
const repoLink = document.getElementById("repo-link");
const techLink = document.getElementById("tech-link");
authorLink.textContent = SITE_AUTHOR;
authorLink.setAttribute("href", SITE_AUTHOR_URL);
repoLink.textContent = SITE_REPO_NAME;
repoLink.setAttribute("href", SITE_REPO_URL);
techLink.textContent = SITE_TECH_NAME;
techLink.setAttribute("href", SITE_TECH_URL);
