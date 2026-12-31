const $ = (s) => document.querySelector(s),
  main = $("main"),
  input = $("input");
const memory = new Map();
function get(k, fallback = []) {
  if (memory.has(k)) return memory.get(k);
  try {
    const value = JSON.parse(localStorage.getItem(k));
    if (Array.isArray(fallback))
      return Array.isArray(value)
        ? value.filter((i) => typeof i === "string")
        : fallback;
    return value ?? fallback;
  } catch {
    return fallback;
  }
}
function save(k, v) {
  memory.set(k, v);
  try {
    localStorage.setItem(k, JSON.stringify(v));
  } catch {
    /* 私密浏览仍可在本页阅读和答题 */
  }
}
const escapeText = (s) =>
  s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const icon = (d, w = 20) =>
  `<svg width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.6"><path d="${d}"/></svg>`;
const star = "M6 21V4h12v17l-6-4z",
  arr = icon("M4 12h16m-6-6 6 6-6 6", 17);
const subjects = {
  法律: [
    "宪法 · 民法 · 刑法 · 行政法",
    "#386491",
    "M12 3v17M5 6h14M7 21h10M5 6l-4 9q4 5 8 0zM15 15q4 5 8 0l-4-9zM1 15h8m6 0h8",
  ],
  政治: [
    "党史 · 理论体系 · 现代化",
    "#ac5142",
    "M4 22V3q4-3 9 0t8 0v12q-4 3-8 0t-9 0M10 6l1 4-3-2h4l-3 2z",
  ],
  经济: [
    "政治经济学 · 市场 · 宏观政策",
    "#a4752b",
    "M3 21h19M5 18v-6h3v6m3 0V9h3v9m3 0V6h3v12M2 9l7-5 4 1 7-4",
  ],
  公文: [
    "文种 · 格式 · 办理与管理",
    "#367b71",
    "M5 17V3h14v14a2 2 0 0 1 0 4H5a2 2 0 0 1 0-4h14M9 7h6m-6 4h6M17 17v4",
  ],
  哲学: [
    "唯物论 · 辩证法 · 认识论",
    "#796694",
    "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 2a5 5 0 0 1 0 10 5 5 0 0 0 0 10M12 7h.1M12 17h.1",
  ],
  历史文化: [
    "中国史 · 世界史 · 文化常识",
    "#996040",
    "M12 1v3L3 8h18L12 4M6 8v4l-4 2h20l-4-2V8M6 14v6m12-6v6m-8 0v-4h4v4M3 21h18M9 10h6",
  ],
  管理: [
    "管理职能 · 组织 · 决策",
    "#4b7593",
    "M9 3h6v5H9zM12 8v4m-8 4v-4h16v4M2 16h5v5H2zM10 16h5v5h-5zM18 16h5v5h-5z",
  ],
  科技: [
    "自然科学 · 地理 · 航天",
    "#58805c",
    "M12 2c8 0 8 20 0 20S4 2 12 2M3 7c4-7 22 4 18 10S-1 13 3 7M3 17C-1 10 17 0 21 7S7 24 3 17M12 12h.1",
  ],
};
const nav = {
  home: "知识总览",
  gallery: "图解卡片",
  test: "专项练习",
  fav: "我的收藏",
};
const share = icon(
  "M8 11l8-5M8 13l8 5M8 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0M22 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0M22 19a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
  17,
);
$("nav").innerHTML = Object.entries(nav)
  .map(([id, title]) => `<a href="#${id}">${title}</a>`)
  .join("");
$("form span").innerHTML = icon(
  "M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6",
  21,
);
$("form").onsubmit = (e) => {
  e.preventDefault();
  if (input.value.trim())
    location.hash = "search/" + encodeURIComponent(input.value.trim());
};

function mode() {
  const dark =
    Number(
      get("mode", Number(matchMedia("(prefers-color-scheme: dark)").matches)),
    ) === 1;
  document.body.classList.toggle("dark", dark);
  $("#theme").innerHTML = icon(
    dark
      ? "M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"
      : "M21 14A10 10 0 0 1 10 3 9 9 0 1 0 21 14Z",
  );
}
$("#theme").onclick = () => {
  save("mode", document.body.classList.contains("dark") ? 0 : 1);
  mode();
};
mode();

const cards = new Map();
for (const n of notes) {
  const t = document.createElement("template");
  t.innerHTML = n.html;
  t.content
    .querySelectorAll("img")
    .forEach((i) =>
      cards.set(i.getAttribute("src"), { n, title: i.alt || n.title }),
    );
}
$("#stats").innerHTML = [
  ["8", "大学科"],
  [notes.length, "篇专题与索引"],
  [cards.size, "张图解卡片"],
]
  .map(([num, label]) => `<span><b>${num}</b> ${label}</span>`)
  .join("");
const by = (id) => notes.find((n) => n.id === id);
const back = '<a class="back" href="#home">← 知识总览</a>';
const bookmark = (id) => {
  const on = get("fav").includes(id);
  return `<button class="mark ${on ? "on" : ""}" data-id="${id}" aria-label="${on ? "取消收藏" : "收藏专题"}" aria-pressed="${on}">${icon(star)}</button>`;
};
const rows = (list) =>
  list
    .map(
      (n) =>
        `<div class="row"><a href="#note/${n.id}"><em>${n.subject}</em>${n.title}</a>${bookmark(n.id)}</div>`,
    )
    .join("");
const tabs = (k, v) =>
  `<div class="tabs">${[...(k === "subject" ? [] : ["全部"]), ...Object.keys(subjects)].map((x) => `<a class="${(v || "全部") === x ? "active" : ""}" href="#${k}/${x}">${x}</a>`).join("")}</div>`;
const gallery = (list) =>
  '<div class="grid pics">' +
  list
    .map(
      ([src, { title, n }]) =>
        `<div><button class="preview" data-src="${src}"><img loading="lazy" src="${src}" alt="${escapeText(title)}"></button><a href="#note/${n.id}">${escapeText(title)} ↗</a></div>`,
    )
    .join("") +
  "</div>";
const shareButton =
  '<button class="share" aria-live="polite">' + share + " 分享链接</button>";
const sectionTitle = (title, link = "") =>
  `<div class="section-title"><h2>${title}</h2>${link}</div>`;
const inSubject = (s) => notes.filter((n) => n.subject === s);
const exercises = (s) => quiz.filter((q) => q.subject === s);
const mapFor = (s) => inSubject(s).find((n) => n.title.endsWith("知识地图"));
const topicCards = (s) => [...cards].filter(([, item]) => item.n.subject === s);
function home() {
  const recent = get("recent").map(by).filter(Boolean);
  return (
    sectionTitle("学科导航", '<a href="#test">专项练习 ' + arr + "</a>") +
    '<div class="grid topics">' +
    Object.entries(subjects)
      .map(
        ([x, [d, c, p]]) =>
          `<a href="#subject/${x}" style="--c:${c}"><div class="badge">${icon(p, 28)}</div><strong>${x}</strong>${arr}<p>${d
            .split(" · ")
            .map((word) => `<span>${word}</span>`)
            .join(
              "",
            )}</p><small>笔记 ${inSubject(x).length} <i></i> 图卡 ${topicCards(x).length}</small></a>`,
      )
      .join("") +
    "</div>" +
    (recent.length ? sectionTitle("最近阅读") + rows(recent) : "") +
    sectionTitle("案例精读", "<span>每篇附 2 道练习</span>") +
    '<div class="cases">' +
    rows(notes.filter((n) => n.lesson)) +
    "</div>"
  );
}

function article(n) {
  const box = document.createElement("div");
  box.innerHTML = n.html;
  const headings = [...box.querySelectorAll("h2")];
  headings.forEach((h, i) => {
    h.id = `note/${n.id}/${i}`;
  });
  box.querySelectorAll("img").forEach((i) => {
    i.tabIndex = 0;
    i.setAttribute("role", "button");
  });
  const links = headings
    .map(
      (h, i) =>
        `<a href="#note/${n.id}/${i}">${escapeText(h.textContent.replaceAll("★", ""))}</a>`,
    )
    .join("");
  const related = notes.find((o) => o.lesson && o.subject === n.subject);
  const practice = n.lesson
    ? `<a class="primary" href="#drill/${n.id}">课后练习 · 2 题 ${arr}</a>`
    : `<a class="primary" href="#test/${n.subject}">${n.subject}专项练习 ${arr}</a>`;
  return `<div class="crumbs">${back} <span>/</span> <a href="#subject/${n.subject}">${n.subject}</a></div>
 <div class="reader ${links ? "" : "plain"}">
 <article>
 <div class="note-head"><em>${n.lesson ? "案例精读" : n.subject}</em>${shareButton}${bookmark(n.id)}</div>
 <h1>${n.title}</h1>
 ${links ? `<details class="mobile-toc"><summary>本篇目录 · ${headings.length} 节</summary>${links}</details>` : ""}
 ${box.innerHTML}
 <div class="end">${practice}${!n.lesson ? `<a href="#note/${related.id}">案例精读 · ${related.title}</a>` : ""}</div>
 </article>
 ${links ? `<aside><b>本篇目录</b>${links}${practice}</aside>` : ""}</div><button class="up" aria-label="回到顶部">${icon("M5 12l7-7 7 7M12 5v15")}</button>`;
}

function search(query) {
  const clean = (s) => s.toLowerCase().replace(/[\s·—-]/g, "");
  const words = query.trim().split(/\s+/).map(clean).filter(Boolean);
  if (!words.length) return back + "<p>请输入知识点或专题名称。</p>";
  const matches = (s) => words.every((w) => clean(s).includes(w));
  const result = notes
    .filter((n) => matches(n.subject + n.title + n.text))
    .sort((a, b) => Number(matches(b.title)) - Number(matches(a.title)));
  const pics = [...cards].filter(([, o]) => matches(o.title));
  return (
    back +
    sectionTitle(
      "找到 " + result.length + " 篇笔记和 " + pics.length + " 张图卡",
    ) +
    (result.length
      ? rows(result)
      : "<p>没有匹配的笔记，试试更短的关键词或用空格分隔多个词。</p>") +
    (pics.length ? gallery(pics) : "")
  );
}
function subject(v) {
  const map = mapFor(v),
    n = notes.find((o) => o.lesson && o.subject === v);
  return (
    back +
    sectionTitle(v, shareButton) +
    tabs("subject", v) +
    `<div class="path"><a href="#note/${map.id}">阅读知识地图 ${arr}</a><a href="#note/${n.id}">案例精读 ${arr}</a><a href="#test/${v}">专项练习 · ${exercises(v).length} 题 ${arr}</a></div>` +
    rows([map, n, ...inSubject(v).filter((o) => o !== map && o !== n)])
  );
}

// 原题顺序与相应讲义的映射，用题干作为本地错题记录的键。
const references = {
  法律: [34, 38, 44, 39, 43],
  公文: [6, 3, 6, 2, 8],
  历史文化: [66, 11, 11, 11, 11],
  哲学: [14, 14, 15, 16, 13],
  政治: [22, 23, 17, 18, 19],
  科技: [46, 46, 46, 46, 46],
  管理: [48, 48, 49, 48, 49],
  经济: [50, 53, 54, 60, 52],
};
for (const [s, ids] of Object.entries(references))
  exercises(s).forEach((q, i) => {
    if (!q.noteId) q.noteId = String(ids[i]);
  });
const mistakes = () => quiz.filter((q) => get("gongji-mistakes").includes(q.q));
function test(qs, v, lesson) {
  const missed = [];
  let i = 0;
  main.innerHTML =
    (lesson
      ? `<a class="back" href="#note/${lesson.id}">← ${lesson.title}</a>`
      : "") +
    sectionTitle(
      lesson ? "课后练习" : "专项练习",
      v === "错题" ? "" : shareButton,
    ) +
    (lesson ? "" : tabs("test", v)) +
    `<article class="quiz"></article>`;
  const a = $(".quiz");
  function show() {
    const q = qs[i];
    if (!q) {
      a.innerHTML = qs.length
        ? `<h2>答对 ${qs.length - missed.length} / ${qs.length} 题</h2><p>${missed.length ? "回顾解析后，可以只重练本轮错题。" : "本轮全部答对，试着向别人讲讲解题思路。"}</p>
 <div class="end"><button class="primary">再练一次</button>${missed.length ? '<button class="retry">只练错题</button>' : ""}</div>`
        : "<h2>暂无错题</h2>";
      a.insertAdjacentHTML("beforeend", '<a href="#fav">查看收藏与错题</a>');
      if (qs.length) $(".primary").onclick = () => test(qs, v, lesson);
      if (missed.length) $(".retry").onclick = () => test(missed, v, lesson);
      return;
    }
    a.innerHTML =
      `<div class="counter"><em>${q.subject}</em>${i + 1} / ${qs.length}<strong>已答对 ${i - missed.length} 题</strong></div><progress max="${qs.length}" value="${i}"></progress><h3>${q.q}</h3>` +
      q.options
        .map(
          (o, j) => `<button class="option"><b>${"ABCD"[j]}</b>${o}</button>`,
        )
        .join("");
    const bs = [...a.querySelectorAll(".option")];
    bs.forEach(
      (b, j) =>
        (b.onclick = () => {
          bs.forEach((x) => (x.disabled = true));
          bs[q.answer].classList.add("right");
          const wrong = j !== q.answer;
          if (wrong) {
            missed.push(q);
            b.classList.add("wrong");
          }
          const saved = get("gongji-mistakes").filter((t) => t !== q.q);
          save("gongji-mistakes", wrong ? [q.q, ...saved] : saved);
          $("progress").value = ++i;
          $(".counter strong").textContent =
            "已答对 " + (i - missed.length) + " 题";
          a.insertAdjacentHTML(
            "beforeend",
            `<div class="why" role="status"><strong>${wrong ? "正确答案为 " + "ABCD"[q.answer] : "回答正确"}</strong><p>${q.why}</p><a href="#note/${q.noteId}" target="_blank" rel="noopener">回看讲义 · ${by(q.noteId).title} ↗</a></div><button class="primary">${i === qs.length ? "查看结果" : "下一题"} ${arr}</button>`,
          );
          $(".primary").onclick = () => {
            show();
            a.scrollIntoView({ block: "start" });
          };
          $(".primary").scrollIntoView({ block: "nearest" });
        }),
    );
  }
  show();
}
function updateReader() {
  const up = $(".up");
  if (!up) return;
  up.hidden = scrollY < 450;
  const links = [...main.querySelectorAll("aside a:not(.primary)")];
  const current =
    [...main.querySelectorAll("article h2")].filter(
      (h) => h.getBoundingClientRect().top < 120,
    ).length - 1;
  links.forEach((el, i) => el.classList.toggle("current", i === current));
}
function route() {
  let [k, ...parts] = location.hash.slice(1).split("/");
  k = k || "home";
  let v = "";
  try {
    v = decodeURIComponent(parts.join("/"));
  } catch {
    return { k: "invalid" };
  }
  if (k === "note") {
    const [id, part] = v.split("/");
    return { k, v: id, part };
  }
  return { k, v };
}
function render() {
  const { k, v, part } = route();
  const n = by(v);
  const active = k === "drill" ? "test" : Object.hasOwn(nav, k) ? k : "home";
  document
    .querySelectorAll("nav a")
    .forEach((a) => a.classList.toggle("active", a.hash === "#" + active));
  $("#hero").hidden = !["home", "search"].includes(k);
  input.value = k === "search" ? v : "";
  document.title =
    ({
      subject: Object.hasOwn(subjects, v) ? v : null,
      note: n?.title,
      search: "知识检索",
      drill: "课后练习",
      ...nav,
    }[k] || "公共基础知识") + " · 知典";
  if (k === "home") document.title = "知典 · 公共基础知识";
  if ($("dialog").open) $("dialog").close();
  const all = !v || v === "全部";
  const valid = Object.hasOwn(subjects, v);
  let target = null;
  if (k === "home") main.innerHTML = home();
  else if (k === "subject" && valid) main.innerHTML = subject(v);
  else if (k === "note" && n) {
    save(
      "recent",
      [n.id, ...get("recent").filter((i) => i !== n.id)].slice(0, 5),
    );
    if (main.dataset.note !== n.id) main.innerHTML = article(n);
    if (/^\d+(?:-\d+)?$/.test(part))
      target = document.getElementById(`note/${n.id}/${part}`);
  } else if (k === "gallery" && (valid || all)) {
    const pics = all ? [...cards] : topicCards(v);
    main.innerHTML =
      sectionTitle(
        "图解卡片",
        "<span>" + pics.length + " 张 · 点击放大</span>",
      ) +
      tabs(k, v) +
      gallery(pics);
  } else if (k === "fav") {
    const saved = get("fav").map(by).filter(Boolean);
    const missed = mistakes();
    main.innerHTML =
      sectionTitle("我的收藏", "<span>" + saved.length + " 篇</span>") +
      "<p>收藏与错题保存在当前浏览器，清除网站数据后将重置。</p>" +
      (saved.length
        ? rows(saved)
        : '<div class="empty">点击专题旁的书签收藏内容。<a href="#home">去看专题 →</a></div>') +
      sectionTitle(
        "错题复习",
        missed.length
          ? '<a href="#test/错题">重练 ' + missed.length + " 题 " + arr + "</a>"
          : "",
      ) +
      (missed
        .map(
          (q) =>
            `<div class="row"><a href="#note/${q.noteId}"><em>${q.subject}</em>${q.q}</a></div>`,
        )
        .join("") || "<p>练习中答错的题目会显示在这里，答对后自动移出。</p>");
  } else if (k === "search") main.innerHTML = search(v);
  else if (k === "test" && (all || valid || v === "错题"))
    test(all ? quiz : valid ? exercises(v) : mistakes(), v);
  else if (k === "drill" && n?.lesson)
    test(
      quiz.filter((q) => q.lessonId === v),
      v,
      n,
    );
  else
    main.innerHTML = back + "<p>没有找到这个页面，请从知识总览选择专题。</p>";
  main.dataset.note = k === "note" && n ? n.id : "";
  if (target) target.scrollIntoView();
  else scrollTo(0, 0);
  updateReader();
}

async function copyLink(button) {
  const url = location.href;
  try {
    await navigator.clipboard.writeText(url);
    button.textContent = "已复制链接";
    setTimeout(() => {
      button.innerHTML = share + " 分享链接";
    }, 2000);
  } catch {
    window.prompt("复制当前页面链接", url);
  }
}
function preview(src, alt) {
  const img = $("dialog img");
  img.src = src;
  img.alt = alt;
  $("dialog").showModal();
}
main.onclick = (e) => {
  const b = e.target.closest(".mark");
  if (b) {
    const id = b.dataset.id,
      f = get("fav");
    save("fav", f.includes(id) ? f.filter((x) => x !== id) : [id, ...f]);
    if (route().k === "fav") render();
    else b.outerHTML = bookmark(id);
    return;
  }
  const shareLink = e.target.closest(".share");
  if (shareLink) copyLink(shareLink);
  if (e.target.closest(".up")) scrollTo(0, 0);
  const image = e.target.closest("img,.preview");
  if (image)
    preview(
      image.getAttribute("src") || image.dataset.src,
      image.alt || image.querySelector("img")?.alt || "专题图卡",
    );
  const anchor = e.target.closest("a");
  if (anchor?.matches('[href^="cards/"]') && !e.ctrlKey && !e.metaKey) {
    e.preventDefault();
    preview(anchor.href, anchor.textContent);
  }
  if (anchor?.hash === location.hash && anchor.hash.startsWith("#note/"))
    render();
};
main.onkeydown = (e) => {
  if (e.target.matches("img[role=button]") && ["Enter", " "].includes(e.key)) {
    e.preventDefault();
    e.target.click();
  }
};
$("dialog").onclick = (e) =>
  e.target.tagName === "IMG"
    ? e.target.classList.toggle("zoom")
    : $("dialog").close();
$("dialog").onclose = () => ($("dialog img").className = "");
addEventListener("scroll", updateReader, { passive: true });
addEventListener("hashchange", render);
render();
