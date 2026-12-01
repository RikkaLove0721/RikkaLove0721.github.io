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
   番剧数据
   海报来自 MyAnimeList 官方图库（本地副本，见 assets/img/）。
   每部只配一句台词，不做介绍，保持低调。
   ============================================================ */
const ANIME_LIST = [
  { title: "中二病也要谈恋爱", quote: "放逐吧，这个世界。", img: "assets/img/chuunibyou.jpg", fav: true },
  { title: "无职转生", quote: "这一次，我要认真地活下去。", img: "assets/img/mushoku.jpg" },
  { title: "咒术回战", quote: "我是最强的。", img: "assets/img/jujutsu.jpg" },
  { title: "魔法少女伊莉雅", quote: "我要保护美游。", img: "assets/img/illya.jpg" },
  { title: "游戏人生", quote: "「空白」是不会输的。", img: "assets/img/ngnl.jpg" },
  { title: "魔女之旅", quote: "我是一名旅人。", img: "assets/img/majotabi.jpg" },
  { title: "境界的彼方", quote: "我不讨厌你哦。", img: "assets/img/kyoukai.jpg" }
];

/* ============================================================
   物理学家数据
   肖像为黑白史料版画风 SVG（网络环境屏蔽了维基媒体等公有领域照片源，
   如需换真实照片，把 assets/img/<key>.jpg 放入后改 portraitImg 即可）。
   ============================================================ */
const PHYSICISTS = [
  {
    key: "bohr",
    name: "尼尔斯·玻尔",
    en: "Niels Bohr",
    formula: 'E<sub>n</sub> = −13.6 / n<sup>2</sup> eV',
    formulaName: "氢原子能级",
    quote: "谁要是第一次听说量子力学而没有感到震惊，那他一定是没听懂。"
  },
  {
    key: "einstein",
    name: "阿尔伯特·爱因斯坦",
    en: "Albert Einstein",
    formula: 'E = mc<sup>2</sup>',
    formulaName: "质能方程",
    quote: "想象力比知识更重要。"
  },
  {
    key: "schrodinger",
    name: "埃尔温·薛定谔",
    en: "Erwin Schrödinger",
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
   物理学家黑白史料版画风肖像（SVG，灰度 + 颗粒质感）
   ============================================================ */
function portraitSVG(p) {
  const head = PHYSICIST_HEADS[p.key] || "";
  return '<svg viewBox="0 0 300 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + p.name + '">' +
    '<defs>' +
    '<radialGradient id="bg_' + p.key + '" cx="50%" cy="36%" r="75%">' +
    '<stop offset="0" stop-color="#4a4a4a"/><stop offset="0.7" stop-color="#2c2c2c"/><stop offset="1" stop-color="#1c1c1c"/></radialGradient>' +
    '<linearGradient id="face_' + p.key + '" x1="0" y1="0" x2="0.3" y2="1">' +
    '<stop offset="0" stop-color="#e8e4dc"/><stop offset="0.55" stop-color="#cfc9bd"/><stop offset="1" stop-color="#b0a896"/></linearGradient>' +
    '<filter id="photo_' + p.key + '" x="-20%" y="-20%" width="140%" height="140%">' +
    '<feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" seed="7" result="n"/>' +
    '<feColorMatrix in="n" type="saturate" values="0" result="g"/>' +
    '<feComponentTransfer in="g" result="gr"><feFuncA type="linear" slope="0.14" intercept="0"/></feComponentTransfer>' +
    '<feBlend in="SourceGraphic" in2="gr" mode="multiply" result="aged"/>' +
    '<feComponentTransfer in="aged"><feFuncA type="linear" slope="1"/></feComponentTransfer>' +
    '</filter>' +
    '<radialGradient id="vig_' + p.key + '" cx="50%" cy="45%" r="70%">' +
    '<stop offset="0.6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.55"/></radialGradient>' +
    '</defs>' +
    '<rect width="300" height="340" fill="url(#bg_' + p.key + ')"/>' +
    '<g filter="url(#photo_' + p.key + ')" opacity="0.96">' + head + '</g>' +
    '<rect width="300" height="340" fill="url(#vig_' + p.key + ')"/>' +
    '</svg>';
}

const PHYSICIST_HEADS = {
  // 玻尔：高额头、向后梳的深发、浓密短须，1922 年诺奖肖像气质
  bohr: '<g transform="translate(150,140)">' +
    '<ellipse cx="0" cy="0" rx="52" ry="60" fill="url(#face_bohr)"/>' +
    '<path d="M-52 -8 Q-30 -52 0 -52 Q30 -52 52 -8 L52 2 Q30 -18 0 -18 Q-30 -18 -52 2 Z" fill="#3c3228"/>' +
    '<path d="M-46 -6 Q-20 -34 0 -34 Q20 -34 46 -6" fill="#2f2a24" opacity="0.5"/>' +
    '<ellipse cx="-18" cy="-8" rx="10" ry="4" fill="#1c1c1c" opacity="0.85"/>' +
    '<ellipse cx="18" cy="-8" rx="10" ry="4" fill="#1c1c1c" opacity="0.85"/>' +
    '<ellipse cx="-18" cy="-8" rx="4" ry="4" fill="#080808"/>' +
    '<ellipse cx="18" cy="-8" rx="4" ry="4" fill="#080808"/>' +
    '<path d="M0 2 L-8 14 L0 12 L8 14 Z" fill="#8a7a66"/>' +
    '<path d="M-46 16 Q-38 8 -26 12 Q0 30 26 12 Q38 8 46 16 L46 34 Q0 66 -46 34 Z" fill="#6f6355"/>' +
    '<path d="M-40 16 Q-32 6 -22 10" stroke="#5a5045" stroke-width="2" fill="none"/>' +
    '<path d="M22 10 Q32 6 40 16" stroke="#5a5045" stroke-width="2" fill="none"/>' +
    '<path d="M-20 26 Q0 40 20 26" stroke="#4a4138" stroke-width="2.5" fill="none"/>' +
    '<path d="M-52 60 L52 60 L62 76 L-62 76 Z" fill="#2a2a2a"/>' +
    '<path d="M-52 60 L52 60 L56 70 L-56 70 Z" fill="#555"/>' +
    '<path d="M0 70 L0 60" stroke="#3a3a3a" stroke-width="2"/>' +
    '</g>',
  // 爱因斯坦：标志性蓬乱白发 + 浓密白胡 + 深邃眼窝
  einstein: '<g transform="translate(150,140)">' +
    '<ellipse cx="0" cy="0" rx="52" ry="58" fill="url(#face_einstein)"/>' +
    '<path d="M-50 -20 Q-44 -58 -20 -62 Q4 -72 20 -64 Q44 -60 50 -22 Q30 -50 0 -48 Q-30 -50 -50 -20 Z" fill="#d8d5cd"/>' +
    '<path d="M-50 -12 Q-56 -2 -50 4" stroke="#d8d5cd" stroke-width="7" fill="none"/>' +
    '<path d="M50 -12 Q56 -2 50 4" stroke="#d8d5cd" stroke-width="7" fill="none"/>' +
    '<ellipse cx="-17" cy="-4" rx="9" ry="5" fill="#2a2a2a" opacity="0.5"/>' +
    '<ellipse cx="17" cy="-4" rx="9" ry="5" fill="#2a2a2a" opacity="0.5"/>' +
    '<ellipse cx="-17" cy="-3" rx="4" ry="4" fill="#141414"/>' +
    '<ellipse cx="17" cy="-3" rx="4" ry="4" fill="#141414"/>' +
    '<path d="M0 4 L-7 16 L0 14 L7 16 Z" fill="#a89a86"/>' +
    '<path d="M-38 16 Q-20 34 -6 28 Q0 32 6 28 Q20 34 38 16 Q28 38 18 40 Q8 44 0 42 Q-8 44 -18 40 Q-28 38 -38 16 Z" fill="#d5d2c9"/>' +
    '<path d="M-20 22 Q0 36 20 22" stroke="#a8a49a" stroke-width="3" fill="none"/>' +
    '<path d="M-52 56 L52 56 L62 72 L-62 72 Z" fill="#3a3a3a"/>' +
    '<path d="M-52 56 L52 56 L56 66 L-56 66 Z" fill="#666"/>' +
    '</g>',
  // 薛定谔：圆框眼镜 + 八字胡 + 中分发型
  schrodinger: '<g transform="translate(150,140)">' +
    '<ellipse cx="0" cy="0" rx="52" ry="58" fill="url(#face_schrodinger)"/>' +
    '<path d="M-52 -20 Q-40 -56 -6 -60 L6 -60 Q40 -56 52 -20 L50 -10 Q24 -34 0 -34 Q-24 -34 -50 -10 Z" fill="#4a4036"/>' +
    '<path d="M-6 -60 Q0 -50 6 -60 L6 -34 Q0 -42 -6 -34 Z" fill="#3a322a"/>' +
    '<circle cx="-18" cy="-6" r="12" fill="none" stroke="#2a2a2a" stroke-width="3"/>' +
    '<circle cx="18" cy="-6" r="12" fill="none" stroke="#2a2a2a" stroke-width="3"/>' +
    '<line x1="-6" y1="-6" x2="6" y2="-6" stroke="#2a2a2a" stroke-width="3"/>' +
    '<ellipse cx="-18" cy="-6" rx="4" ry="4" fill="#141414"/>' +
    '<ellipse cx="18" cy="-6" rx="4" ry="4" fill="#141414"/>' +
    '<path d="M0 6 L-6 16 L0 14 L6 16 Z" fill="#9a8a76"/>' +
    '<path d="M-10 18 Q-6 28 -16 30 M10 18 Q6 28 16 30" stroke="#6f6355" stroke-width="3" fill="none"/>' +
    '<path d="M-14 16 Q-10 24 -18 26" stroke="#6f6355" stroke-width="3" fill="none"/>' +
    '<path d="M14 16 Q10 24 18 26" stroke="#6f6355" stroke-width="3" fill="none"/>' +
    '<path d="M-52 58 L52 58 L62 74 L-62 74 Z" fill="#2f2f2f"/>' +
    '<path d="M-52 58 L52 58 L56 68 L-56 68 Z" fill="#5a5a5a"/>' +
    '<path d="M0 68 L0 58" stroke="#404040" stroke-width="2"/>' +
    '</g>'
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

/* --- 番剧：海报做背景，浮字显示番名 + 一句台词 --- */
function renderAnime() {
  const grid = document.getElementById("anime-grid");
  if (!grid) return;
  ANIME_LIST.forEach(function (anime) {
    const card = document.createElement("div");
    card.className = "anime-card" + (anime.fav ? " anime-fav" : "");
    card.style.backgroundImage = 'url("' + anime.img + '")';

    const shade = document.createElement("div");
    shade.className = "anime-shade";

    const name = document.createElement("div");
    name.className = "anime-name";
    name.textContent = anime.title;

    const quote = document.createElement("div");
    quote.className = "anime-quote";
    quote.textContent = anime.quote;

    if (anime.fav) {
      const badge = document.createElement("span");
      badge.className = "anime-badge";
      badge.textContent = "挚爱";
      shade.appendChild(badge);
    }

    shade.appendChild(name);
    shade.appendChild(quote);
    card.appendChild(shade);
    grid.appendChild(card);
  });
}

/* --- 物理学家：黑白肖像背景 + 名言 + 公式 --- */
function renderPhysics() {
  const grid = document.getElementById("physicist-grid");
  if (!grid) return;
  PHYSICISTS.forEach(function (p) {
    const card = document.createElement("article");
    card.className = "physicist";

    const bg = document.createElement("div");
    bg.className = "physicist-bg";
    bg.innerHTML = portraitSVG(p);
    card.appendChild(bg);

    const body = document.createElement("div");
    body.className = "physicist-body";

    const name = document.createElement("div");
    name.className = "physicist-name";
    name.textContent = p.name;
    body.appendChild(name);

    const en = document.createElement("div");
    en.className = "physicist-en";
    en.textContent = p.en;
    body.appendChild(en);

    const quote = document.createElement("div");
    quote.className = "physicist-quote";
    quote.textContent = p.quote;
    body.appendChild(quote);

    const formula = document.createElement("div");
    formula.className = "formula";
    formula.innerHTML = p.formula;
    body.appendChild(formula);

    const fname = document.createElement("div");
    fname.className = "formula-name";
    fname.textContent = p.formulaName;
    body.appendChild(fname);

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
