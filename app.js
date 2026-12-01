(() => {
  "use strict";

  const {groups, chapters: layout, sources, routes, checks} = window.CLAASP_DATA;
  const terms = window.CLAASP_TERMS;
  const lessons = window.CLAASP_LESSONS;
  const references = window.CLAASP_REFERENCES;
  const methods = window.CLAASP_METHODS;
  const inventory = window.CLAASP_INVENTORY;
  const {tag, commit, sbox} = window.CLAASP_BASELINE;
  const originalById = new Map(window.CLAASP_OUTLINE.map(chapter => [chapter.id, chapter]));
  const chapters = layout.map(chapter => ({...chapter, ...originalById.get(chapter.id)}));
  const chapterById = new Map(chapters.map(chapter => [chapter.id, chapter]));
  const groupById = new Map(groups.map(group => [group.id, group]));
  const termById = new Map(terms.map(term => [term.id, term]));
  const chapterGroups = new Map(groups.map(group => [group.id, chapters.filter(chapter => chapter.group === group.id)]));

  const main = document.querySelector("#main");
  const sidebar = document.querySelector("#sidebar");
  const searchDialog = document.querySelector("#search-dialog");
  const menuDialog = document.querySelector("#menu-dialog");
  const queryInput = document.querySelector("#site-query");
  const searchResults = document.querySelector("#search-results");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const openGroups = new Set(["foundations", "building"]);
  const allLabel = "全部";
  let panelSequence = 0;
  let openTerm = null;
  let currentRoute = null;
  let directoryGroup = allLabel;
  let glossaryGroup = allLabel;

  const iconPaths = {
    compass: '<circle cx="12" cy="12" r="8.5"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
    layers: '<path d="m12 3-9 5 9 5 9-5-9-5ZM3 12l9 5 9-5M3 16l9 5 9-5"/>',
    activity: '<path d="M3 18h18M4 13h4l3-7 3 9 2-4h4"/>',
    nodes: '<circle cx="5" cy="12" r="2.2"/><circle cx="18.5" cy="5.5" r="2.2"/><circle cx="18.5" cy="18.5" r="2.2"/><path d="m7 11 9.5-4.5M7 13l9.5 4.5"/>',
    code: '<path d="m8 7-5 5 5 5m8-10 5 5-5 5m-3-12-2 14"/>',
    flask: '<path d="M10 4h4m-3 0v7l-5 7a1.4 1.4 0 0 0 1.2 2h9.6a1.4 1.4 0 0 0 1.2-2l-5-7V4m-5 12h8"/>',
    map: '<path d="m3.5 6 5-2 7 2 5-2v14l-5 2-7-2-5 2V6Zm5-2v14m7-12v14"/>',
    home: '<path d="m4 11 8-7 8 7v8h-5v-5H9v5H4z"/>',
    book: '<path d="M12 6c-3-2-5-2-8-1v14c3-1 5-1 8 1 3-2 5-2 8-1V5c-3-1-5-1-8 1v14"/>',
    file: '<path d="M6 3.5h8l4 4v13H6zM14 3.5v4h4m-9 5h6m-6 4h6"/>',
    arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
    external: '<path d="M7 17 17 7M7 7h10v10"/>',
    chevron: '<path d="m8 10 4 4 4-4"/>',
    play: '<path d="m9 5 10 7-10 7z"/>',
    hash: '<path d="m9 5-2 14m10-14-2 14M4 9h16M3 15h16"/>'
  };

  function icon(name, size = 18) {
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${iconPaths[name]}</svg>`;
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[char]);
  }

  function normalized(value) {
    return value.normalize("NFKC").toLocaleLowerCase().trim();
  }

  function aliasNames(term) {
    return [term.name, term.en, ...term.aliases].filter(Boolean);
  }

  const byAlias = new Map();
  for (const term of terms) {
    for (const name of aliasNames(term)) {
      if (!byAlias.has(normalized(name))) byAlias.set(normalized(name), {name, term});
    }
  }

  function escapeRegExp(value) {
    return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  const termPattern = new RegExp([...byAlias.values()].map(({name}) => name)
    .sort((first, second) => second.length - first.length)
    .map(name => {
      const left = /^[\w]/.test(name) ? "(?<![a-z0-9_])" : "";
      const right = /[\w]$/.test(name) ? "(?![a-z0-9_])" : "";
      return left + escapeRegExp(name) + right;
    }).join("|"), "giu");

  function termButton(id, label) {
    return `<button type="button" class="term-link" data-term="${id}" aria-expanded="false">${escapeHtml(label)}</button>`;
  }

  function rich(value) {
    let html = "";
    let last = 0;
    for (const match of value.matchAll(termPattern)) {
      const term = byAlias.get(normalized(match[0])).term;
      html += escapeHtml(value.slice(last, match.index)) + termButton(term.id, match[0]);
      last = match.index + match[0].length;
    }
    return html + escapeHtml(value.slice(last));
  }

  function termSlot() {
    panelSequence += 1;
    return `<aside id="term-panel-${panelSequence}" class="term-panel" data-term-slot tabindex="-1" hidden></aside>`;
  }

  function termScope(html, className = "") {
    return `<div class="${className}" data-terms>${html}${termSlot()}</div>`;
  }

  function chapterHref(id, section) {
    return `#/chapter/${id}${section ? "/" + section : ""}`;
  }

  function chapterLink(id, label, section) {
    return `<a href="${chapterHref(id, section)}"><span class="chapter-no">${id}</span><span>${escapeHtml(label || chapterById.get(id).short)}</span></a>`;
  }

  function termHref(id) {
    return `#/glossary/${id}`;
  }

  function clearTerm(restoreFocus = false) {
    if (!openTerm) return;
    const {trigger, panel} = openTerm;
    trigger.setAttribute("aria-expanded", "false");
    panel.hidden = true;
    panel.replaceChildren();
    openTerm = null;
    if (restoreFocus && trigger.isConnected) trigger.focus();
  }

  function showTerm(trigger) {
    if (openTerm?.trigger === trigger) {
      clearTerm(true);
      return;
    }
    const panel = trigger.closest("[data-terms]")?.querySelector(":scope > [data-term-slot]");
    const term = termById.get(trigger.dataset.term);
    if (!panel || !term) return;
    clearTerm();
    const alias = term.en || term.aliases[0] || "";
    const title = alias && alias !== term.name ? `${term.name} · ${alias}` : term.name;
    trigger.setAttribute("aria-expanded", "true");
    trigger.setAttribute("aria-controls", panel.id);
    panel.setAttribute("aria-label", "术语简释 " + term.name);
    panel.innerHTML = `
      <div class="term-panel-heading"><span class="micro-label">术语简释</span><button type="button" class="text-button" data-dismiss-term>收起 <span aria-hidden="true">×</span></button></div>
      <strong>${escapeHtml(title)}</strong>
      <dl><div><dt>一句话释义</dt><dd>${escapeHtml(term.brief || "内容待填")}</dd></div><div><dt>在本节的作用</dt><dd>${escapeHtml(term.role || "内容待填")}</dd></div></dl>
      <a class="text-link" href="${termHref(term.id)}">查看完整词条 ${icon("arrow", 15)}</a>`;
    panel.hidden = false;
    openTerm = {trigger, panel};
    panel.focus({preventScroll:true});
    panel.scrollIntoView({block:"nearest",behavior:reducedMotion.matches ? "auto" : "smooth"});
  }

  function currentLink(active) {
    return active ? ' aria-current="page"' : "";
  }

  function navigation(view, id) {
    const grouped = groups.filter(group => group.id !== "index").map(group => {
      const list = chapterGroups.get(group.id);
      const active = list.some(chapter => chapter.id === id);
      const opened = active || openGroups.has(group.id);
      return `<details class="nav-group" data-nav-group="${group.id}"${opened ? " open" : ""}>
        <summary>${icon(group.icon, 17)}<span>${escapeHtml(group.name)}</span><small>${list.length}</small>${icon("chevron", 14)}</summary>
        <ul>${list.map(chapter => `<li><a href="${chapterHref(chapter.id)}"${currentLink(chapter.id === id)}><span class="chapter-no">${chapter.id}</span><span>${escapeHtml(chapter.short)}</span></a></li>`).join("")}</ul>
      </details>`;
    }).join("");
    return `<nav class="site-nav" aria-label="网站导航">
      <div class="nav-meta"><span class="micro-label">研究目录</span><span class="nav-count">20 章</span></div>
      <a class="nav-top" href="#/"${currentLink(view === "home")}>${icon("home",17)}首页概览</a>
      ${grouped}
      <div class="nav-extras">
        <a class="nav-top" href="${chapterHref("20")}"${currentLink(id === "20")}>${icon("map",17)}知识地图与索引</a>
        <a class="nav-top" href="#/glossary"${currentLink(view === "glossary")}>${icon("book",17)}术语索引</a>
        <a class="nav-top" href="#/sources"${currentLink(view === "sources")}>${icon("file",17)}资料与版本</a>
      </div>
    </nav>`;
  }

  function schematic() {
    return `<figure class="diagram-board" data-terms>
      <figcaption class="board-label"><span class="micro-label">ROUND / 结构图位</span><span class="board-index">FIG. 01</span></figcaption>
      <div class="round-diagram">
        <svg viewBox="0 0 420 176" preserveAspectRatio="none" aria-hidden="true">
          <path d="M108 50H136Q150 50 150 64V77Q150 88 163 88M108 128H136Q150 128 150 114V99Q150 88 163 88" class="input-wire"/>
          <path d="M270 88H315" class="output-wire"/>
          <path d="m310 83 6 5-6 5" class="arrow-wire"/>
          <circle cx="150" cy="88" r="3.5"/>
        </svg>
        <div class="diagram-node input-a"><span>01 / IN</span><strong>${termButton("input","输入 A")}</strong></div>
        <div class="diagram-node input-b"><span>02 / IN</span><strong>${termButton("input","输入 B")}</strong></div>
        <div class="diagram-node operation"><span>COMPONENT</span><strong>${termButton("component","组件位")}</strong></div>
        <div class="diagram-node outcome"><span>03 / OUT</span><strong>${termButton("output","输出位")}</strong></div>
      </div>
      <div class="board-note"><span class="legend-dot"></span><span>${rich("轮函数连接示意")}</span> <span>节点可点击</span></div>
      ${termSlot()}
    </figure>`;
  }

  function routeCard(route) {
    return `<article class="route-card ${route.id}">
      <div class="route-heading"><span class="route-icon">${icon(route.id === "learn" ? "compass" : "flask", 19)}</span><h3>${escapeHtml(route.name)}</h3></div>
      <ol>${route.steps.map(([id,label,section]) => `<li>${chapterLink(id,label,section)}</li>`).join("")}</ol>
    </article>`;
  }

  function groupCard(group) {
    const list = chapterGroups.get(group.id);
    return `<article class="group-card ${group.id}" data-directory-card="${group.id}">
      <div class="group-card-top"><span class="group-icon">${icon(group.icon,24)}</span><span class="group-range">${list.length === 1 ? list[0].id : list[0].id + "–" + list.at(-1).id}</span></div>
      <div class="group-title"><span class="micro-label">${escapeHtml(group.label)}</span><h3>${escapeHtml(group.name)}</h3><p>${escapeHtml(group.desc)}</p></div>
      <ul>${list.map(chapter => `<li>${chapterLink(chapter.id)}</li>`).join("")}</ul>
    </article>`;
  }

  function footer() {
    return `<footer class="page-footer"><span>CLAASP 研习台 <span aria-hidden="true">/</span> ${tag} 源码基线</span><a href="#/sources">资料、版本与核查规范 ${icon("external",14)}</a></footer>`;
  }



  function home() {
    return `<div class="home-page garden-home">
      <section class="garden-entry" id="directory" aria-labelledby="garden-title">
        <div class="garden-masthead"><span>CLAASP · RESEARCH COMPENDIUM</span><span>七篇研习 · 二十章探索</span></div>
        <div class="garden-copy"><span class="garden-kicker">THE ART OF UNDERSTANDING</span><h1 id="garden-title">密码研习录</h1><p>从读懂一轮密码，到提出自己的研究问题。</p>
        <div class="garden-flourish" aria-hidden="true"><span></span>✧<span></span></div>
        <span class="micro-label" data-art-label></span><h2 data-art-title></h2><p class="garden-caption" data-art-caption></p>
        <div class="garden-actions"><a class="petal-button" data-art-start href="#/chapter/03"><span>进入本篇</span>${icon("arrow",18)}</a><a class="petal-button secondary" href="#/chapter/03/practice">${icon("play",16)}一轮练习</a></div></div>
        <div class="garden-selection"><div class="chapter-petals" aria-label="选择研习主题">${groups.map((g,i)=>`<button type="button" data-directory-filter="${g.id}" aria-controls="volume-${g.id}" aria-pressed="false"><span class="petal-number">${String(i+1).padStart(2,"0")}</span><span class="petal-icon">${icon(g.icon,22)}</span><strong>${escapeHtml(g.name)}</strong><span class="petal-dot" aria-hidden="true">✧</span></button>`).join("")}</div>
        <div class="garden-contents"><div class="volume-panel-label"><span class="micro-label">CONTENTS / 本篇章节</span><span id="directory-count" aria-live="polite"></span></div>
        ${groups.map(g=>`<article class="volume-panel" id="volume-${g.id}" data-directory-card="${g.id}" hidden><ul>${chapterGroups.get(g.id).map(ch=>`<li>${chapterLink(ch.id)}${icon("arrow",14)}</li>`).join("")}</ul></article>`).join("")}</div></div>
      </section>
      <section class="garden-paths"><div class="section-heading"><div><span class="micro-label">FOLLOW A THREAD</span><h2>沿着问题，开始探索</h2></div><a class="text-link" href="#/chapter/20">完整知识地图 ↗</a></div><div class="route-grid">${routes.map(routeCard).join("")}</div></section>
      <section class="home-section garden-references"><div class="section-heading"><div><span class="micro-label">REFERENCE DESK</span><h2>资料与版本</h2></div><a class="text-link" href="#/sources">核查依据 ↗</a></div><div class="source-grid">${sources.slice(0,3).map(sourceCard).join("")}</div></section>
      ${footer()}</div>`;
  }

  function sourceCard(source) {
    return `<a class="source-card" href="${escapeHtml(source.url)}" target="_blank" rel="noopener noreferrer">
      <span class="micro-label">${escapeHtml(source.type)} ${icon("external",16)}</span>
      <strong>${escapeHtml(source.title)}</strong><span>${escapeHtml(source.desc)}</span>
    </a>`;
  }

  function topicList(topics) {
    return termScope(`<ul class="topic-list">${topics.map(topic => `<li>${rich(topic)}</li>`).join("")}</ul>`);
  }

  function blank(label = "内容待填", className = "") {
    return `<div class="blank-slot ${className}"><span class="blank-mark" aria-hidden="true"></span>${escapeHtml(label)}</div>`;
  }


  function lessonReference(id, label) {
    const ref = references[id];
    return `<a class="text-link" href="${escapeHtml(ref.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(label || ref.title)} ${icon("external",13)}</a>`;
  }

  function lessonTable(headings, rows) {
    const cell = value => Array.isArray(value) ? lessonReference(value[1],value[0]) : rich(value);
    return termScope(`<div class="table-scroll lesson-table" tabindex="0" aria-label="内容对照表">
      <table class="outline-table"><thead><tr>${headings.map(heading => `<th scope="col">${rich(heading)}</th>`).join("")}</tr></thead>
      <tbody>${rows.map(row => `<tr>${row.map((value,index) => index === 0 ? `<th scope="row">${cell(value)}</th>` : `<td>${cell(value)}</td>`).join("")}</tr>`).join("")}</tbody></table>
    </div>`);
  }

  function lessonFlow(title, edges, caption) {
    return termScope(`<figure class="lesson-flow">
      <figcaption><span class="micro-label">数据流</span><strong>${rich(title)}</strong></figcaption>
      <ol>${edges.map(([from,to,label]) => `<li>
        <span class="flow-node">${rich(from)}</span>
        <span class="flow-edge"><b aria-hidden="true">→</b><span>${rich(label)}</span></span>
        <span class="flow-node">${rich(to)}</span>
      </li>`).join("")}</ol>
      <p>${rich(caption)}</p>
    </figure>`);
  }

  function lessonMethods() {
    return `<div class="method-panel">
      <div class="filter-row" aria-label="选择建模方法">${methods.map((method,index) =>
        `<button type="button" class="filter-chip" data-method="${index}" aria-pressed="${index === 0}">${method.name}</button>`).join("")}</div>
      ${methods.map((method,index) => `<div class="method-view" data-method-view="${index}"${index ? " hidden" : ""}>
        ${termScope(`<h3>${rich(method.name)}</h3><dl class="method-details">
          ${[["原理",method.principle],["组件如何编码",method.example],["CLAASP 入口与结果",method.model],["开销",method.cost]]
            .map(([label,text])=>`<div><dt>${label}</dt><dd>${rich(text)}</dd></div>`).join("")}
        </dl>`)}
        ${lessonReference(method.source)}
      </div>`).join("")}
    </div>`;
  }

  function lessonInventory(kind) {
    const groups = inventory[kind];
    const type = kind === "algorithms" ? "算法" : "模型";
    const count = groups.reduce((sum,group)=>sum+group.rows.length,0);
    return `<div class="inventory" data-inventory>
      <label>筛选${type}类 <input type="search" data-inventory-query placeholder="输入类名或模块路径" autocomplete="off"></label>
      <p class="inventory-count" data-inventory-count aria-live="polite">${count} 个源码类 · ${inventory.tag}</p>
      ${groups.map(group => `<details data-inventory-group>
        <summary>${escapeHtml(group.name)} <small>${group.rows.length} 类</small> ${icon("chevron",16)}</summary>
        <ul>${group.rows.map(row => `<li data-inventory-row>
          <a class="text-link" href="${escapeHtml(row.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(row.name)} ${icon("external",12)}</a>
          <code>${escapeHtml(row.path.replace(/^claasp\//,""))}</code>
          ${row.params ? `<small>${escapeHtml(row.params)}</small>` : ""}
        </li>`).join("")}</ul>
      </details>`).join("")}
    </div>`;
  }

  function updateInventory(input) {
    const parent = input.closest("[data-inventory]");
    const query = normalized(input.value);
    let count = 0;
    for (const group of parent.querySelectorAll("[data-inventory-group]")) {
      let matches = 0;
      for (const row of group.querySelectorAll("[data-inventory-row]")) {
        row.hidden = !normalized(row.textContent).includes(query);
        if (!row.hidden) matches += 1;
      }
      group.hidden = matches === 0;
      if (query && matches > 0) group.open = true;
      count += matches;
    }
    parent.querySelector("[data-inventory-count]").textContent = `${count} 个源码类 · ${inventory.tag}`;
  }

  const nibble = value => "0x" + value.toString(16).toUpperCase();
  function nibbleOptions(selected) {
    return sbox.map((_,value) => `<option value="${value}"${value === selected ? " selected" : ""}>${nibble(value)}</option>`).join("");
  }

  function toyRows(p, k, delta) {
    const p2 = p ^ delta;
    const mix = p ^ k;
    const mix2 = p2 ^ k;
    return [
      ["原输入",p,k,mix,sbox[mix]],
      ["扰动输入",p2,k,mix2,sbox[mix2]],
      ["异或差分",delta,0,mix ^ mix2,sbox[mix] ^ sbox[mix2]]
    ];
  }

  function toyTable(p, k, delta) {
    const rows = toyRows(p,k,delta);
    return `<div class="table-scroll lesson-table" tabindex="0" aria-label="一轮执行结果">
      <table class="outline-table toy-table"><thead><tr><th scope="col">步骤</th><th scope="col">明文 P</th><th scope="col">密钥 K</th><th scope="col">P ⊕ K</th><th scope="col">S(P ⊕ K)</th></tr></thead>
      <tbody>${rows.map(([label,...values])=>`<tr><th scope="row">${label}</th>${values.map(v=>`<td><code>${nibble(v)}</code></td>`).join("")}</tr>`).join("")}</tbody></table>
    </div>`;
  }

  function toyExercise() {
    return `<div class="lesson-demo" data-toy>
      <span class="micro-label">站内练习 · 4 位轮函数</span>
      <div class="demo-controls">
        <label>明文 P<select data-toy-input="p">${nibbleOptions(3)}</select></label>
        <label>密钥 K<select data-toy-input="k">${nibbleOptions(6)}</select></label>
        <label>输入差分 Δ<select data-toy-input="delta">${nibbleOptions(1)}</select></label>
      </div>
      <div data-toy-result aria-live="polite">${toyTable(3,6,1)}</div>
      <p>两条执行使用相同 K。末行是前两行逐列 XOR，密钥差分为 0。</p>
    </div>`;
  }

  function updateToy(container) {
    const values = [...container.querySelectorAll("[data-toy-input]")].map(select => Number(select.value));
    container.querySelector("[data-toy-result]").innerHTML = toyTable(...values);
  }

  function parity(n) {
    let value = 0;
    while (n) {
      value ^= n & 1;
      n >>>= 1;
    }
    return value;
  }

  function spectrumValues(kind, a) {
    return sbox.map((_,b) => sbox.reduce((count,y,x) => {
      if (kind === "ddt") return count + Number((y ^ sbox[x ^ a]) === b);
      return count + (parity((a & x) ^ (b & y)) ? -1 : 1);
    },0));
  }

  function spectrumRow(kind, value) {
    return `<div class="spectrum-grid">${spectrumValues(kind,value).map((entry,index) =>
      `<div class="spectrum-cell ${entry < 0 ? "negative" : ""}" data-strength="${entry ? "nonzero" : "zero"}">
        <small>${nibble(index)}</small><b>${entry}</b>
      </div>`).join("")}</div>`;
  }

  function spectrumDemo(kind) {
    const ddt = kind === "ddt";
    return `<div class="lesson-demo" data-spectrum="${kind}">
      <span class="micro-label">${ddt ? "DDT · 枚举 16 个输入" : "LAT · Walsh 和"}</span>
      <div class="demo-controls"><label>${ddt ? "输入差分 a" : "输入掩码 a"}<select data-spectrum-input>${nibbleOptions(1)}</select></label></div>
      <div data-spectrum-result aria-live="polite">${spectrumRow(kind,1)}</div>
      <p>${ddt ? "每格是该输出差分的出现次数，除以 16 得到概率。"
        : "每格对应一个输出掩码。负数表示不等更常见，除以 16 得到相关性。"}</p>
    </div>`;
  }

  function updateSpectrum(input) {
    const container = input.closest("[data-spectrum]");
    container.querySelector("[data-spectrum-result]").innerHTML = spectrumRow(container.dataset.spectrum, Number(input.value));
  }

  function lessonCode(title, language, status, code) {
    return `<figure class="lesson-code">
      <figcaption><div><strong>${escapeHtml(title)}</strong><small>${escapeHtml(language)} · ${escapeHtml(status)}</small></div>
        <button type="button" class="button quiet" data-copy-code>复制代码</button></figcaption>
      <pre tabindex="0" aria-label="${escapeHtml(title)}"><code class="language-${escapeHtml(language)}">${window.CLAASP_CODE_COLOR(code,language)}</code></pre>
      <span class="sr-only" data-copy-status aria-live="polite"></span>
    </figure>`;
  }

  async function copyCode(button) {
    const block = button.closest(".lesson-code");
    const code = block.querySelector("pre code");
    const status = block.querySelector("[data-copy-status]");
    try {
      await navigator.clipboard.writeText(code.textContent);
      button.textContent = "已复制";
      status.textContent = "代码已复制到剪贴板";
    } catch {
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(code);
      selection.removeAllRanges();
      selection.addRange(range);
      button.textContent = "已选中";
      status.textContent = "代码已选中，可使用系统复制快捷键";
    }
  }

  function lessonBlock([kind, first, second, third, fourth]) {
    switch (kind) {
      case "p":
        return termScope(`<p class="lesson-paragraph">${rich(first)}</p>`);
      case "formula":
        return termScope(`<div class="lesson-formula"><span class="micro-label">${rich(first)}</span><pre>${escapeHtml(second)}</pre></div>`);
      case "note":
        return termScope(`<aside class="lesson-note"><strong>${rich(first)}</strong><p>${rich(second)}</p></aside>`);
      case "table":
        return lessonTable(first,second);
      case "flow":
        return lessonFlow(first,second,third);
      case "code":
        return lessonCode(first,second,third,fourth);
      case "jump":
        return `<a class="text-link lesson-jump" href="${escapeHtml(second)}">${escapeHtml(first)} ${icon("arrow",15)}</a>`;
      case "toy":
        return toyExercise();
      case "spectrum":
        return spectrumDemo(first);
      case "methods":
        return lessonMethods();
      case "inventory":
        return lessonInventory(first);
    }
  }

  function sectionContent(chapter, section) {
    const lesson = lessons[chapter.id].sections[section.id];
    return `<div class="lesson-content">${lesson.blocks.map(lessonBlock).join("")}
      ${lesson.sources.length ? `<div class="lesson-references"><span class="micro-label">核查来源</span><div>${lesson.sources.map(id=>lessonReference(id)).join("")}</div></div>` : ""}
    </div>`;
  }

  function renderSection(chapter, section, index) {
    const supplemental = section.kind.startsWith("extra-");
    return `<section class="study-block ${supplemental ? "supplement" : ""}" id="${section.id}" data-terms>
      <div class="block-heading"><div><span class="micro-label">${supplemental ? "补充" : "区块 " + String(index + 1).padStart(2,"0")}</span><h2>${rich(section.title)}</h2></div><span class="status-badge">${supplemental ? "补充" : "研习"}</span></div>
      ${sectionContent(chapter, section)}
      ${termSlot()}
    </section>`;
  }

  function emphasis(value) {
    return value.split("**").map((part,index) => index % 2 ? `<strong>${rich(part)}</strong>` : rich(part)).join("");
  }

  function originalOutline(body) {
    return body.split(/\n\s*\n/).map(block => {
      const lines = block.split("\n");
      if (lines.every(line => /^- /.test(line))) {
        return `<ul>${lines.map(line => `<li>${emphasis(line.slice(2))}</li>`).join("")}</ul>`;
      }
      if (lines.every(line => /^\d+\. /.test(line))) {
        return `<ol>${lines.map(line => `<li>${emphasis(line.replace(/^\d+\. /,""))}</li>`).join("")}</ol>`;
      }
      return `<p>${lines.map(emphasis).join("<br>")}</p>`;
    }).join("");
  }

  function chapterChecks(chapter) {
    return `<section class="study-block" id="checks">
      <div class="block-heading"><div><span class="micro-label">CHAPTER REVIEW</span><h2>章末检查</h2></div></div>
      <div class="check-grid">${checks.map((item,index) => `<details class="check-card"><summary><span class="chapter-no">0${index+1}</span><strong>${item.title}</strong>${icon("chevron",15)}</summary>${termScope(`<p>${rich(item.hint)}</p><p class="check-answer">${rich(lessons[chapter.id].checks[index])}</p>`)}</details>`).join("")}</div>
    </section>`;
  }

  function chapterFooter(chapter) {
    const previous = chapters[Number(chapter.id) - 2];
    const next = chapters[Number(chapter.id)];
    const neighbor = (item, prefix) => item ? `<a class="neighbor" href="${chapterHref(item.id)}"><small>${prefix} · ${item.id}</small><strong>${escapeHtml(item.short)}</strong></a>` : "";
    return `<nav class="chapter-neighbors" aria-label="前后章节">${neighbor(previous,"上一章")}${neighbor(next,"下一章")}</nav>`;
  }

  function chapterRail(chapter) {
    const section = (id, name) => `<li><a href="${chapterHref(chapter.id,id)}">${escapeHtml(name)}</a></li>`;
    return `<aside class="chapter-rail" aria-label="本章目录">
      <span class="micro-label">本章目录</span>
      <ol>${chapter.sections.map(part => section(part.id,part.title)).join("")}
      ${section("checks","章末检查")}${section("original","原稿对照")}</ol>
      <span class="micro-label">前置章节</span>
      <ul class="prerequisites">${chapter.needs.length ? chapter.needs.map(id => `<li>${chapterLink(id)}</li>`).join("") : "<li>可直接开始</li>"}</ul>
      <a class="text-link" href="#/sources">核查资料与版本 ${icon("external",14)}</a>
    </aside>`;
  }

  function chapterPage(chapter) {
    const group = groupById.get(chapter.group);
    return `<div class="chapter-page ${chapter.group}">
      <nav class="breadcrumbs" aria-label="页面位置"><a href="#/">首页</a><span aria-hidden="true">/</span><a href="#/directory/${group.id}">${escapeHtml(group.name)}</a><span aria-hidden="true">/</span><span>第 ${chapter.id} 章</span></nav>
      <div class="chapter-layout">
        <article class="chapter-article">
          <header class="chapter-header" id="learning" data-terms>
            <div class="chapter-header-meta"><span class="micro-label">CHAPTER ${chapter.id}</span><span class="status-badge">${tag} 研习</span></div>
            <h1>${rich(chapter.title)}</h1><p>${rich(chapter.intro)}</p><p class="chapter-question">${rich(lessons[chapter.id].question)}</p>
            <div class="mobile-contents"><details><summary>本章目录与前置章节</summary>${chapterRail(chapter)}</details></div>
            <div class="chapter-header-fields"><a href="#/sources">版本与来源</a><a href="${chapterHref(chapter.id,"original")}">原稿对照 ${icon("arrow",14)}</a></div>
            ${termSlot()}
          </header>
          ${chapter.id === "20" ? `<div class="route-grid map-routes">${routes.map(routeCard).join("")}</div>` : ""}
          ${chapter.sections.map((section,index) => renderSection(chapter,section,index)).join("")}
          ${chapterChecks(chapter)}
          <details id="original" class="original-outline">
            <summary><span>原稿对照</span><small>逐项保留本章研究提纲</small>${icon("chevron",18)}</summary>
            ${termScope(originalOutline(chapter.body),"original-text")}
          </details>
          ${chapterFooter(chapter)}
        </article>
        ${chapterRail(chapter)}
      </div>
      ${footer()}
    </div>`;
  }

  const glossaryGroups = [allLabel, ...new Set(terms.map(term => term.group))];
  const termSearch = new Map(terms.map(term => [term.id, aliasNames(term).map(normalized)]));
  const chapterSearch = chapters.map(chapter => ({
    chapter,
    names:[chapter.id, String(Number(chapter.id)), "第" + Number(chapter.id) + "章", chapter.title, chapter.short].map(normalized),
    text:normalized([
      chapter.intro, chapter.body, lessons[chapter.id].question,
      ...chapter.sections.flatMap(part => [part.title,...part.topics]),
      ...Object.values(lessons[chapter.id].sections).flatMap(section =>
        section.blocks.filter(block => block[0] === "p").map(block => block[1])),
      ...(chapter.id === "04" ? inventory.algorithms.flatMap(group => group.rows.map(row => row.name)) : []),
      ...(chapter.id === "13" ? inventory.models.flatMap(group => group.rows.map(row => row.name)) : [])
    ].join(" "))
  }));

  function glossaryCards(items) {
    return items.map(term => {
      const alias = term.en || term.aliases[0] || "";
      return `<a class="glossary-card" href="${termHref(term.id)}">
        <span class="micro-label">${escapeHtml(term.group)} ${icon("arrow",16)}</span>
        <strong>${escapeHtml(term.name)}</strong>
        <small>${escapeHtml(alias || "词条占位")}</small>
      </a>`;
    }).join("");
  }

  function glossaryPage() {
    return `<div class="listing-page">
      <div class="listing-header"><span class="micro-label">GLOSSARY / 词条索引</span><h1>术语索引</h1><p>可用中文、英文或缩写查找。章节内点击带下划线的术语，会在对应区块下方展开。</p></div>
      <div class="listing-tools">
        <label for="glossary-query">查找术语</label><input id="glossary-query" class="glossary-input" type="search" autocomplete="off" placeholder="例如 DDT、S-box、MILP">
        <div class="filter-row" aria-label="词条分类">${glossaryGroups.map(group => `<button type="button" class="filter-chip" data-glossary-filter="${escapeHtml(group)}" aria-pressed="${group === allLabel}">${escapeHtml(group)}</button>`).join("")}</div>
      </div>
      <p id="glossary-count" class="list-count" aria-live="polite">${terms.length} 个词条</p>
      <div id="glossary-list" class="glossary-grid">${glossaryCards(terms)}</div>
      ${footer()}
    </div>`;
  }

  function relatedChapters(term) {
    return chapterSearch.filter(({text}) => [...text.matchAll(termPattern)].some(match => byAlias.get(normalized(match[0])).term.id === term.id));
  }

  function termPage(term) {
    const linked = relatedChapters(term);
    const aliases = [term.en, ...term.aliases].filter(value => value && value !== term.name);
    const fields = [["简释",term.brief],["在本课中的作用",term.role]];
    return `<div class="listing-page term-detail">
      <nav class="breadcrumbs" aria-label="页面位置"><a href="#/">首页</a><span aria-hidden="true">/</span><a href="#/glossary">术语索引</a></nav>
      <header class="listing-header"><span class="micro-label">${escapeHtml(term.group)}</span><h1>${escapeHtml(term.name)}</h1>
        ${aliases.length ? `<p>${aliases.map(escapeHtml).join(" · ")}</p>` : ""}
      </header>
      <div class="term-fields">${fields.map(([title, value]) => `<section class="study-block"><h2>${title}</h2>${value ? termScope(`<p>${rich(value)}</p>`) : blank()}</section>`).join("")}</div>
      <section class="study-block"><h2>相关章节</h2>${linked.length
        ? `<ul class="linked-chapters">${linked.map(({chapter}) => `<li>${chapterLink(chapter.id)}</li>`).join("")}</ul>`
        : `<a class="text-link" href="${chapterHref("20")}">在知识地图查找相关内容 ${icon("arrow",15)}</a>`}</section>
      ${footer()}
    </div>`;
  }

  function sourcesPage() {
    return `<div class="listing-page">
      <div class="listing-header"><span class="micro-label">REFERENCES / 研究依据</span><h1>资料与版本</h1><p>按标签源码、官方文档、测试与论文核查章节内容。</p></div>
      <div class="source-grid">${sources.map(sourceCard).join("")}</div>
      <section class="study-block source-section" data-terms>
        <div class="block-heading"><div><span class="micro-label">VERSION TRACK</span><h2>版本核查入口</h2></div></div>
        <div class="version-grid"><div><span>GitHub 发布记录</span><strong>v3.2.0</strong><small>源码提交 <code>${commit.slice(0,12)}</code></small></div><div><span>已查文档标题</span><strong>v3.1.0</strong><small>文档目录与接口导航</small></div></div>
        <p>站内有限枚举是教学结果。依赖 SageMath、求解器、TensorFlow 或外部统计程序的完整实验片段标有执行状态。</p>
        ${termSlot()}
      </section>
      <section class="study-block source-section" data-terms>
        <div class="block-heading"><div><span class="micro-label">AUTHORING NOTES</span><h2>原稿的写作与核查要求</h2></div></div>
        ${topicList([
          "目标覆盖设计与架构、算法与分析支持、数学和实现、源码阅读、基础及神经实验、能力边界与扩展、完整研究链。",
          "首次出现术语时交代定义、作用和直觉，公式区保留变量、假设及推导。逐步展开直观问题、传统难点、CLAASP 方案、实现、输入输出和完整代码。",
          "调查 README、源码目录、安装依赖、文档与 API、原始论文和可核实后续研究，比较版本差异，并核对类和方法签名。",
          "区分数学理论、软件实现与科研结论。能力分为官方可用、有条件支持、实验性、论文提及、扩展设想与未核实。",
          "案例标明真实实验、官方示例或假设性演示，记录执行状态、版本、参数与来源。区分路径搜索、统计表现与攻击证据。",
          "按资料与源码调查、目录和覆盖矩阵、章节讲解、知识地图与科研应用的顺序推进。"
        ])}
        <p><a class="text-link" href="${chapterHref("13","coverage")}">功能覆盖矩阵 ${icon("arrow",16)}</a></p>
        ${termSlot()}
      </section>
      ${footer()}
    </div>`;
  }

  function updateDirectory(group) {
    directoryGroup = groupById.has(group) ? group : (groupById.has(directoryGroup) ? directoryGroup : "building");
    window.CLAASP_ART?.set(directoryGroup,"home");
    main.querySelectorAll("[data-directory-filter]").forEach(button => button.setAttribute("aria-pressed", String(button.dataset.directoryFilter === directoryGroup)));
    main.querySelectorAll("[data-directory-card]").forEach(card => {
      card.hidden = directoryGroup !== allLabel && card.dataset.directoryCard !== directoryGroup;
    });
    const count = main.querySelector("#directory-count");
    count.textContent = directoryGroup === allLabel
      ? `${chapters.length} 章 · ${groups.length} 个板块`
      : `${chapterGroups.get(directoryGroup).length} 章 · ${groupById.get(directoryGroup).name}`;
  }

  function updateGlossary() {
    const query = normalized(main.querySelector("#glossary-query").value);
    const items = terms.filter(term => (glossaryGroup === allLabel || term.group === glossaryGroup)
      && (!query || termSearch.get(term.id).some(name => name.includes(query))));
    main.querySelector("#glossary-list").innerHTML = items.length ? glossaryCards(items) : blank("没有匹配的词条");
    main.querySelector("#glossary-count").textContent = `${items.length} 个词条`;
    main.querySelectorAll("[data-glossary-filter]").forEach(button => button.setAttribute("aria-pressed", String(button.dataset.glossaryFilter === glossaryGroup)));
  }

  function matchScore(names, query, body = "") {
    if (names.includes(query)) return 0;
    if (names.some(name => name.startsWith(query))) return 1;
    if (names.some(name => name.includes(query))) return 2;
    return body.includes(query) ? 3 : Infinity;
  }

  function searchRows(query) {
    const chapterMatches = chapterSearch
      .map(({chapter, names, text}) => ({chapter, score:matchScore(names,query,text)}))
      .filter(item => Number.isFinite(item.score))
      .sort((left,right) => left.score - right.score);
    const termMatches = terms
      .map(term => ({term, score:matchScore(termSearch.get(term.id),query)}))
      .filter(item => Number.isFinite(item.score))
      .sort((left,right) => left.score - right.score);
    const chapterRows = chapterMatches.slice(0,6).map(({chapter}) => `<a class="result-row" href="${chapterHref(chapter.id)}"><span class="chapter-no">${chapter.id}</span><span>${escapeHtml(chapter.title)}</span>${icon("arrow",16)}</a>`);
    const termRows = termMatches.slice(0,8).map(({term}) => `<a class="result-row" href="${termHref(term.id)}"><span class="result-kind">术语</span><span>${escapeHtml(term.name)} <small>${escapeHtml(term.en || term.aliases[0] || "")}</small></span>${icon("arrow",16)}</a>`);
    if (!chapterRows.length && !termRows.length) return '<p class="search-empty">未找到匹配的章节或词条。</p>';
    const group = (label, rows) => rows.length ? `<div class="result-group"><span class="micro-label">${label}</span>${rows.join("")}</div>` : "";
    const preferTerms = (termMatches[0]?.score ?? Infinity) < (chapterMatches[0]?.score ?? Infinity);
    const sections = [group("章节",chapterRows),group("术语与接口",termRows)];
    return preferTerms ? sections.reverse().join("") : sections.join("");
  }

  function updateSearch() {
    const query = normalized(queryInput.value);
    searchResults.innerHTML = query ? searchRows(query) : `<div class="result-group">
      <span class="micro-label">常用入口</span>
      <a class="result-row" href="${chapterHref("03","practice")}"><span class="chapter-no">03</span><span>一轮练习</span>${icon("arrow",16)}</a>
      <a class="result-row" href="${chapterHref("20")}"><span class="chapter-no">20</span><span>完整知识地图</span>${icon("arrow",16)}</a>
      <a class="result-row" href="#/glossary"><span class="result-kind">术语</span><span>浏览全部词条</span>${icon("arrow",16)}</a>
    </div>`;
  }

  function openSearch() {
    if (menuDialog.open) menuDialog.close();
    if (!searchDialog.open) {
      queryInput.value = "";
      updateSearch();
      searchDialog.showModal();
    }
    queryInput.focus();
  }

  function navigateToAnchor(anchor) {
    if (!anchor) {
      window.scrollTo(0,0);
      main.focus({preventScroll:true});
      return;
    }
    const target = document.getElementById(anchor);
    if (!target || !main.contains(target)) return;
    if (target instanceof HTMLDetailsElement) target.open = true;
    target.setAttribute("tabindex","-1");
    target.focus({preventScroll:true});
    target.scrollIntoView({block:"start"});
  }

  function render() {
    const initialRender = currentRoute === null;
    clearTerm();
    panelSequence = 0;
    const hash = location.hash;
    const [kind,id,anchor] = hash.startsWith("#/") ? hash.slice(2).split("/") : [""];
    const chapter = kind === "chapter" && chapterById.get(id);
    const term = kind === "glossary" && termById.get(id);
    let view;
    let title;
    let scrollTarget;
    if (chapter) {
      view = "chapter";
      title = "第 " + chapter.id + " 章 · " + chapter.title;
      main.innerHTML = chapterPage(chapter);
      scrollTarget = anchor;
      openGroups.add(chapter.group);
    } else if (kind === "glossary") {
      view = "glossary";
      title = term ? term.name : "术语索引";
      glossaryGroup = allLabel;
      main.innerHTML = term ? termPage(term) : glossaryPage();
    } else if (kind === "sources") {
      view = "sources";
      title = "资料与版本";
      main.innerHTML = sourcesPage();
    } else {
      view = "home";
      title = "";
      main.innerHTML = home();
      updateDirectory(kind === "directory" ? id : allLabel);
      scrollTarget = kind === "directory" ? "directory" : undefined;
    }
    document.body.classList.toggle("game-home", view === "home");
    if(chapter) directoryGroup=chapter.group;
    if(view !== "home") window.CLAASP_ART?.set(chapter?.group || "index", view);
    const nav = navigation(view, chapter?.id);
    sidebar.innerHTML = nav;
    document.querySelector("#mobile-nav").innerHTML = nav;
    for (const link of document.querySelectorAll(".toplinks [data-nav]")) {
      if (link.dataset.nav === view) link.setAttribute("aria-current","page");
      else link.removeAttribute("aria-current");
    }
    document.title = title ? title + " | CLAASP 研习台" : "CLAASP 研习台";
    currentRoute = hash;
    if (scrollTarget || !initialRender) requestAnimationFrame(() => navigateToAnchor(scrollTarget));
  }

  document.addEventListener("click", event => {
    const target = event.target;
    const button = target.closest("button");
    const anchor = target.closest("a");
    if (button?.dataset.term) showTerm(button);
    if (button?.hasAttribute("data-copy-code")) void copyCode(button);
    if (button?.hasAttribute("data-dismiss-term")) clearTerm(true);
    if (button?.dataset.directoryFilter) updateDirectory(button.dataset.directoryFilter);
    if (button?.dataset.glossaryFilter) {
      glossaryGroup = button.dataset.glossaryFilter;
      updateGlossary();
    }
    if (button?.hasAttribute("data-method")) {
      clearTerm();
      const parent = button.closest(".method-panel");
      parent.querySelectorAll("[data-method]").forEach(item => item.setAttribute("aria-pressed", String(item === button)));
      parent.querySelectorAll("[data-method-view]").forEach(item => { item.hidden = item.dataset.methodView !== button.dataset.method; });
    }
    if (button?.hasAttribute("data-close-dialog")) button.closest("dialog").close();
    if (target === searchDialog || target === menuDialog) target.close();
    if (anchor?.getAttribute("href") === "#main") {
      event.preventDefault();
      main.focus();
    }
    if (anchor?.getAttribute("href")?.startsWith("#/") && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
      if (searchDialog.open) searchDialog.close();
      if (menuDialog.open) menuDialog.close();
      if (anchor.hash === currentRoute) {
        event.preventDefault();
        render();
      }
    }
  });

  document.addEventListener("toggle", event => {
    const group = event.target.dataset?.navGroup;
    if (!group || !event.target.isConnected) return;
    if (event.target.open) openGroups.add(group);
    else openGroups.delete(group);
  }, true);

  document.querySelector("#search-button").addEventListener("click", openSearch);
  document.querySelector("#menu-button").addEventListener("click", () => menuDialog.showModal());
  queryInput.addEventListener("input", updateSearch);
  queryInput.addEventListener("keydown", event => {
    if (event.key === "Enter" && !event.isComposing) searchResults.querySelector("a")?.click();
  });
  main.addEventListener("input", event => {
    const input = event.target;
    if (input.id === "glossary-query") updateGlossary();
    if (input.hasAttribute("data-toy-input")) updateToy(input.closest("[data-toy]"));
    if (input.hasAttribute("data-spectrum-input")) updateSpectrum(input);
    if (input.hasAttribute("data-inventory-query")) updateInventory(input);
  });
  document.addEventListener("keydown", event => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      openSearch();
    } else if (event.key === "Escape" && !searchDialog.open && !menuDialog.open && openTerm) {
      clearTerm(true);
    }
  });
  window.addEventListener("hashchange", render);
  render();
})();
