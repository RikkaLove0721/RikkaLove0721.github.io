/* ============================================================
   站点信息常量
   ============================================================ */
const SITE_AUTHOR = "RikkaLove0721";
const SITE_AUTHOR_URL = "https://github.com/RikkaLove0721";
const SITE_REPO_NAME = "RikkaLove0721.github.io";
const SITE_REPO_URL = "https://github.com/RikkaLove0721/RikkaLove0721.github.io";
const SITE_TECH_NAME = "JularDepick";
const SITE_TECH_URL = "https://github.com/JularDepick";

const GITHUB_USER = "RikkaLove0721";

/* ============================================================
   番剧数据
   挚爱一部置顶，其余并列。
   cover 由内联 SVG 生成（主题色渐变 + 标志性元素简笔），零外链、零版权风险。
   ============================================================ */
const FAVORITE_ANIME = {
  title: "中二病也要谈恋爱",
  en: "中二病でも恋がしたい！",
  studio: "京都动画",
  tags: ["恋爱 · 喜剧", "小鸟游六花", "邪王真眼"],
  theme: ["#7C4DFF", "#3D2B8F"],
  quote: "爆裂吧现实！粉碎吧精神！放逐这个世界！"
};

const ANIME_LIST = [
  { title: "无职转生", en: "Mushoku Tensei", tag: "异世界 · 成长", theme: ["#5B8C5A", "#2E4A33"], motif: "staff" },
  { title: "咒术回战", en: "Jujutsu Kaisen", tag: "热血 · 咒术", theme: ["#2B3A67", "#7A1F2B"], motif: "curse" },
  { title: "魔法少女伊莉雅", en: "Prisma Illya", tag: "魔法少女 · Fate", theme: ["#F472B6", "#7C3AED"], motif: "wand" },
  { title: "游戏人生", en: "No Game No Life", tag: "异世界 · 智斗", theme: ["#EF4444", "#7C2D92"], motif: "chess" },
  { title: "魔女之旅", en: "Majo no Tabitabi", tag: "奇幻 · 旅行", theme: ["#3B82F6", "#6EE7F7"], motif: "hat" },
  { title: "境界的彼方", en: "Kyoukai no Kanata", tag: "奇幻 · 恋爱", theme: ["#F59E0B", "#B91C1C"], motif: "blade" }
];

/* ============================================================
   物理学家数据
   portrait 由内联 SVG 生成（风格化半身像 + 姓名 + 公式）。
   ============================================================ */
const PHYSICISTS = [
  {
    name: "尼尔斯·玻尔",
    en: "Niels Bohr",
    years: "1885 – 1962",
    nobel: "1922 诺贝尔物理学奖",
    theme: ["#1E3A5F", "#0F2438"],
    formula: 'E<sub>n</sub> = −13.6 / n<sup>2</sup> eV',
    formulaName: "氢原子能级",
    quote: "谁要是第一次听说量子力学而没有感到震惊，那他一定是没听懂。",
    note: "哥本哈根学派的灵魂人物。他把「量子化」第一次带进原子内部，画出那幅后来被印进每一本物理课本的原子模型；也补出与爱因斯坦长达三十年的世纪之辩——「不要告诉上帝该怎么做。」",
    portrait: "bohr"
  },
  {
    name: "阿尔伯特·爱因斯坦",
    en: "Albert Einstein",
    years: "1879 – 1955",
    nobel: "1921 诺贝尔物理学奖",
    theme: ["#6D28D9", "#2E1065"],
    formula: 'E = mc<sup>2</sup>',
    formulaName: "质能方程",
    quote: "想象力比知识更重要，因为知识是有限的，而想象力概括着世界的一切。",
    note: "相对论与质能方程的缔造者，把时空本身写进了方程。面对量子力学的概率本质，他固执地相信「上帝不掷骰子」——这份固执，恰恰是科学最需要的那股倔劲。",
    portrait: "einstein"
  },
  {
    name: "埃尔温·薛定谔",
    en: "Erwin Schrödinger",
    years: "1887 – 1961",
    nobel: "1933 诺贝尔物理学奖",
    theme: ["#0F766E", "#134E4A"],
    formula: 'iℏ ∂/∂t Ψ = Ĥ Ψ',
    formulaName: "薛定谔方程",
    quote: "我不喜欢量子力学，我很遗憾我曾经和它有过任何关系。",
    note: "写下支配微观世界的那条波动方程，却对它的「概率诠释」耿耿于怀，于是设计出那只既死又活的猫来发问——直到今天，这个思想实验仍是理解量子世界的入口。",
    portrait: "schrodinger"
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
    desc: "这个页面所在的仓库。纯静态、零构建、字体与插画全部本地化，不留外部依赖。",
    lang: "HTML",
    stars: 2
  }
];

const SITE_FRIEND_LINKS = [
  { name: "JularDepick's GitHub Pages", url: "https://JularDepick.github.io" }
];

/* ============================================================
   图标（24×24 描边风格）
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
   番剧封面 SVG（风格化：主题色渐变 + 标题 + 标志性元素）
   ============================================================ */
function animeCoverSVG(anime) {
  const [c1, c2] = anime.theme;
  const motif = ANIME_MOTIFS[anime.motif] || "";
  return '<svg viewBox="0 0 300 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + anime.title + '">' +
    '<defs><linearGradient id="g_' + anime.motif + '" x1="0" y1="0" x2="1" y2="1">' +
    '<stop offset="0" stop-color="' + c1 + '"/><stop offset="1" stop-color="' + c2 + '"/></linearGradient></defs>' +
    '<rect width="300" height="400" fill="url(#g_' + anime.motif + ')"/>' +
    '<circle cx="230" cy="70" r="120" fill="#ffffff" opacity="0.06"/>' +
    '<circle cx="60" cy="340" r="90" fill="#000000" opacity="0.10"/>' +
    motif +
    '<text x="24" y="360" font-family="Inter,Microsoft YaHei,sans-serif" font-size="26" font-weight="700" fill="#ffffff">' + anime.title + '</text>' +
    '<text x="24" y="386" font-family="Inter,sans-serif" font-size="12" letter-spacing="1" fill="#ffffff" opacity="0.72">' + anime.en + '</text>' +
    '</svg>';
}

const ANIME_MOTIFS = {
  // 无职转生：法杖 + 星
  staff: '<g fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round"><line x1="150" y1="120" x2="150" y2="260"/><circle cx="150" cy="108" r="14"/></g><g fill="#ffffff"><path d="M150 70 l6 14 -6 6 -6 -6 z"/></g>',
  // 咒术回战：咒印文字「呪」
  curse: '<text x="150" y="215" text-anchor="middle" font-family="serif" font-size="150" font-weight="700" fill="#ffffff" opacity="0.9">呪</text>',
  // 魔法少女伊莉雅：星星魔法棒
  wand: '<g transform="translate(150,170)"><path d="M0 -60 L14 -18 L60 0 L14 18 L0 60 L-14 18 L-60 0 L-14 -18 Z" fill="#ffffff"/><circle cx="0" cy="0" r="9" fill="' + '#ffffff' + '" opacity="0.5"/></g>',
  // 游戏人生：棋盘棋子
  chess: '<g transform="translate(150,170)"><rect x="-55" y="-55" width="110" height="110" rx="8" fill="none" stroke="#ffffff" stroke-width="3" opacity="0.8"/><rect x="-55" y="-55" width="27.5" height="27.5" fill="#ffffff" opacity="0.25"/><rect x="0" y="-55" width="27.5" height="27.5" fill="#ffffff" opacity="0.25"/><rect x="-27.5" y="-27.5" width="27.5" height="27.5" fill="#ffffff" opacity="0.25"/><rect x="27.5" y="-27.5" width="27.5" height="27.5" fill="#ffffff" opacity="0.25"/><rect x="-55" y="27.5" width="27.5" height="27.5" fill="#ffffff" opacity="0.25"/><rect x="0" y="27.5" width="27.5" height="27.5" fill="#ffffff" opacity="0.25"/></g>',
  // 魔女之旅：尖顶帽
  hat: '<g transform="translate(150,180)"><path d="M-50 10 L0 -70 L50 10 Z" fill="#ffffff"/><ellipse cx="0" cy="14" rx="70" ry="14" fill="#ffffff"/><circle cx="0" cy="2" r="6" fill="#000000" opacity="0.25"/></g>',
  // 境界的彼方：刀刃
  blade: '<g transform="translate(150,175)" stroke="#ffffff" stroke-width="3" fill="none" stroke-linecap="round"><path d="M-6 60 L-6 -55 L0 -75 L6 -55 L6 60"/><line x1="-14" y1="30" x2="14" y2="30"/><line x1="-10" y1="48" x2="10" y2="48"/></g>'
};

/* ============================================================
   物理学家肖像 SVG（风格化半身像 + 姓名）
   ============================================================ */
function portraitSVG(p) {
  const [c1, c2] = p.theme;
  const head = PHYSICIST_HEADS[p.portrait] || "";
  return '<svg viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + p.name + '">' +
    '<defs><linearGradient id="pg_' + p.portrait + '" x1="0" y1="0" x2="0" y2="1">' +
    '<stop offset="0" stop-color="' + c1 + '"/><stop offset="1" stop-color="' + c2 + '"/></linearGradient></defs>' +
    '<rect width="300" height="300" fill="url(#pg_' + p.portrait + ')"/>' +
    '<circle cx="260" cy="40" r="90" fill="#ffffff" opacity="0.05"/>' +
    '<circle cx="30" cy="280" r="70" fill="#000000" opacity="0.12"/>' +
    head +
    '</svg>';
}

const PHYSICIST_HEADS = {
  // 玻尔：圆脸 + 浓胡须 + 无发
  bohr: '<g transform="translate(150,120)"><ellipse cx="0" cy="0" rx="46" ry="52" fill="#F3E0C8"/><rect x="-46" y="-58" width="92" height="26" rx="13" fill="#E8D3B8" opacity="0.6"/><circle cx="-17" cy="-10" r="4" fill="#3A2E24"/><circle cx="17" cy="-10" r="4" fill="#3A2E24"/><path d="M-40 14 Q0 40 40 14 L40 30 Q0 60 -40 30 Z" fill="#B08968"/><path d="M-24 6 Q0 18 24 6" stroke="#B08968" stroke-width="3" fill="none"/><path d="M-20 26 Q0 38 20 26" stroke="#A06C50" stroke-width="2" fill="none"/><rect x="-46" y="52" width="92" height="70" fill="#2E3A52"/><path d="M-46 52 L46 52 L52 66 L-52 66 Z" fill="#FFFFFF"/><line x1="0" y1="66" x2="0" y2="52" stroke="#2E3A52" stroke-width="2"/></g>',
  // 爱因斯坦：蓬乱白发 + 胡子
  einstein: '<g transform="translate(150,120)"><ellipse cx="0" cy="0" rx="44" ry="50" fill="#F5E4CE"/><path d="M-40 -30 Q-20 -70 10 -40 Q30 -66 46 -28 Q50 -52 30 -60 Q10 -72 -8 -58 Q-26 -74 -46 -48 Z" fill="#E8E8EA"/><path d="M-40 -14 Q-50 -4 -42 2" stroke="#E8E8EA" stroke-width="6" fill="none"/><path d="M40 -14 Q50 -4 42 2" stroke="#E8E8EA" stroke-width="6" fill="none"/><circle cx="-16" cy="-6" r="3.5" fill="#3A2E24"/><circle cx="16" cy="-6" r="3.5" fill="#3A2E24"/><path d="M-20 10 Q0 30 20 10" stroke="#C9B9A5" stroke-width="3" fill="none"/><path d="M-34 18 Q0 48 34 18 Q20 34 0 32 Q-20 34 -34 18 Z" fill="#D8D8DC"/><path d="M-14 26 Q0 38 14 26" stroke="#A99A8A" stroke-width="2.5" fill="none"/><rect x="-44" y="48" width="88" height="70" fill="#4A4A5A"/><path d="M-44 48 L44 48 L50 62 L-50 62 Z" fill="#FFFFFF"/></g>',
  // 薛定谔：圆眼镜 + 八字胡
  schrodinger: '<g transform="translate(150,120)"><ellipse cx="0" cy="0" rx="44" ry="50" fill="#F2E0CB"/><path d="M-42 -40 Q0 -68 42 -40 Q22 -46 0 -44 Q-22 -46 -42 -40 Z" fill="#5A4632"/><circle cx="-17" cy="-8" r="10" fill="none" stroke="#3A2E24" stroke-width="2.5"/><circle cx="17" cy="-8" r="10" fill="none" stroke="#3A2E24" stroke-width="2.5"/><line x1="-7" y1="-8" x2="7" y2="-8" stroke="#3A2E24" stroke-width="2.5"/><circle cx="-17" cy="-8" r="2.5" fill="#3A2E24"/><circle cx="17" cy="-8" r="2.5" fill="#3A2E24"/><path d="M-6 12 Q0 20 6 12" stroke="#8A6A4A" stroke-width="2.5" fill="none"/><path d="M-14 20 Q-10 34 -20 36 M14 20 Q10 34 20 36" stroke="#8A6A4A" stroke-width="2.5" fill="none"/><rect x="-44" y="50" width="88" height="70" fill="#234E4A"/><path d="M-44 50 L44 50 L50 64 L-50 64 Z" fill="#FFFFFF"/><line x1="0" y1="64" x2="0" y2="50" stroke="#234E4A" stroke-width="2"/></g>'
};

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

/* --- 番剧 --- */
function renderAnime() {
  const fav = document.getElementById("fav-cover");
  if (fav) fav.innerHTML = animeCoverSVG({
    title: FAVORITE_ANIME.title,
    en: FAVORITE_ANIME.en,
    theme: FAVORITE_ANIME.theme,
    motif: "rikka"
  });

  const grid = document.getElementById("anime-grid");
  if (!grid) return;
  ANIME_LIST.forEach(function (anime) {
    const card = document.createElement("div");
    card.className = "anime-card";
    const cover = document.createElement("div");
    cover.className = "anime-cover";
    cover.innerHTML = animeCoverSVG(anime);
    const info = document.createElement("div");
    info.className = "anime-info";
    const t = document.createElement("div");
    t.className = "anime-title";
    t.textContent = anime.title;
    const e = document.createElement("div");
    e.className = "anime-en";
    e.textContent = anime.en;
    const tag = document.createElement("span");
    tag.className = "anime-tag";
    tag.textContent = anime.tag;
    info.appendChild(t);
    info.appendChild(e);
    info.appendChild(tag);
    card.appendChild(cover);
    card.appendChild(info);
    grid.appendChild(card);
  });
}

/* --- 挚爱封面专属 motif（眼罩 + 六花的标志元素） --- */
ANIME_MOTIFS.rikka =
  '<g transform="translate(150,170)">' +
  '<path d="M-40 -60 Q0 -80 40 -60 L40 60 Q0 80 -40 60 Z" fill="#ffffff" opacity="0.14"/>' +
  // 邪王真眼眼罩
  '<path d="M-52 -20 L52 -20 L52 28 L0 46 L-52 28 Z" fill="#2B1B4D"/>' +
  '<circle cx="-14" cy="-2" r="9" fill="#F5D76E" stroke="#2B1B4D" stroke-width="2"/>' +
  '<circle cx="-14" cy="-2" r="4" fill="#2B1B4D"/>' +
  '<path d="M-52 -20 L52 -20 L52 -12 L-52 -12 Z" fill="#F5D76E"/>' +
  // 金色魔法阵
  '<circle cx="0" cy="-2" r="30" fill="none" stroke="#F5D76E" stroke-width="1.5" opacity="0.7"/>' +
  '<circle cx="0" cy="-2" r="22" fill="none" stroke="#F5D76E" stroke-width="1" opacity="0.5"/>' +
  '<path d="M0 -32 L6 -14 L0 -22 L-6 -14 Z" fill="#F5D76E"/>' +
  '</g>';

/* --- 物理学家 --- */
function renderPhysics() {
  const grid = document.getElementById("physicist-grid");
  if (!grid) return;
  PHYSICISTS.forEach(function (p) {
    const card = document.createElement("article");
    card.className = "physicist";

    const head = document.createElement("div");
    head.className = "physicist-head";
    head.innerHTML = portraitSVG(p);
    card.appendChild(head);

    const body = document.createElement("div");
    body.className = "physicist-body";

    const name = document.createElement("h3");
    name.className = "physicist-name";
    name.textContent = p.name;
    body.appendChild(name);

    const en = document.createElement("div");
    en.className = "physicist-en";
    en.textContent = p.en + " · " + p.years;
    body.appendChild(en);

    const nobel = document.createElement("div");
    nobel.className = "physicist-nobel";
    nobel.textContent = p.nobel;
    body.appendChild(nobel);

    const formula = document.createElement("div");
    formula.className = "formula";
    formula.innerHTML = p.formula;
    body.appendChild(formula);

    const fname = document.createElement("div");
    fname.className = "formula-name";
    fname.textContent = p.formulaName;
    body.appendChild(fname);

    const quote = document.createElement("blockquote");
    quote.className = "physicist-quote";
    quote.textContent = "「" + p.quote + "」";
    body.appendChild(quote);

    const note = document.createElement("p");
    note.className = "physicist-note";
    note.textContent = p.note;
    body.appendChild(note);

    card.appendChild(body);
    grid.appendChild(card);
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
