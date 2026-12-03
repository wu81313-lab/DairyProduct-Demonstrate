/* ============================================================
   演示引擎：舞台缩放、导航、目录、路由、全屏、动效开关
   ============================================================ */
(function () {
  "use strict";

  var TOTAL = window.DECK_TOTAL || 55;

  var CHAPTERS = window.DECK_CHAPTERS || [
    "弥特智能公司介绍",
    "代表行业案例介绍",
    "项目目标蓝图框架",
    "全渠道数字化追溯",
    "系统选型技术参数",
    "数字化营销",
    "项目售后服务方案"
  ];

  var els = {
    stage: document.getElementById("stage"),
    slides: document.getElementById("slides"),
    hud: document.querySelector(".hud"),
    progress: document.querySelector(".hud-progress"),
    count: document.querySelector("#hudCount"),
    chapters: document.querySelector(".hud-chapters"),
    overview: document.getElementById("overview"),
    overviewGrid: document.querySelector("#overview .overview-grid"),
    help: document.getElementById("help"),
    app: document.getElementById("appOverlay"),
    appFrame: document.querySelector("#appOverlay .app-screen"),
    appTitle: document.querySelector("#appOverlay h3"),
    appDesc: document.querySelector("#appOverlay .app-desc"),
    appSteps: document.querySelector("#appOverlay .app-steps"),
    appLink: document.querySelector("#appOverlay .app-open"),
    appTabs: document.querySelector("#appOverlay .app-tabs"),
    shot: document.getElementById("shotOverlay"),
    shotImg: document.querySelector("#shotOverlay .shot-full"),
    shotIdx: document.querySelector("#shotOverlay .shot-idx"),
    shotName: document.querySelector("#shotOverlay .shot-name"),
    shotPrev: document.querySelector("#shotOverlay .shot-arrow--prev"),
    shotNext: document.querySelector("#shotOverlay .shot-arrow--next")
  };

  var state = {
    list: [],
    index: 0,
    reduced: false,
    wheelLock: 0,
    appKind: null,
    appState: null,
    thumbs: {},
    shot: { open: false, items: [], index: 0 }
  };

  var APP_META = {
    consumer: {
      title: "消费者小程序",
      desc: "瓶盖内码验真后进入转盘抽奖；中奖查收、防伪溯源与余额提现都在同一个小程序内完成。",
      file: "miniapps/consumer.html",
      steps: [
        { id: "draw", no: "01", name: "开奖前", desc: "验真后进入转盘抽奖" },
        { id: "prize", no: "02", name: "中奖", desc: "抽中 ￥1.88 并引导提现" },
        { id: "trace", no: "03", name: "防伪溯源", desc: "批次、工厂与冷链节点" },
        { id: "cashout", no: "04", name: "提现", desc: "余额 ￥46.68 提现到零钱" }
      ]
    },
    promoter: {
      title: "促销员小程序",
      desc: "推荐官注册后在小程序内扫码促销、查看佣金排行并完成终端核销。",
      file: "miniapps/promoter.html",
      steps: [
        { id: "reg", no: "01", name: "注册认证", desc: "推荐官身份与所属门店" },
        { id: "home", no: "02", name: "工作台", desc: "本月收益与扫码任务" },
        { id: "prize", no: "03", name: "中奖", desc: "扫箱内码中奖 ￥2.00" },
        { id: "rank", no: "04", name: "佣金排行", desc: "区域佣金榜与个人排名" },
        { id: "verify", no: "05", name: "终端核销", desc: "箱码核销与核销记录" }
      ]
    }
  };

  /* ---------------- 构建 ---------------- */

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  function buildSlide(record) {
    var section = document.createElement("section");
    var page = record.page;
    section.className = "slide";
    section.id = "s" + String(page).padStart(2, "0");
    section.dataset.page = page;
    section.dataset.chapter = record.chapter || 1;
    section.dataset.layout = record.layout || "standard";
    if (record.tone) section.dataset.tone = record.tone;
    if (record.backdrop) section.style.background = record.backdrop;

    if (record.chrome === false) {
      section.innerHTML = record.html || "";
    } else {
      var chapterName = CHAPTERS[(record.chapter || 1) - 1];
      section.innerHTML =
        '<div class="frame">' +
        '<div class="head">' +
        '<div class="brandline"><span>乳业追溯营销项目方案</span><span class="right">弥特科技 · 云码知®&nbsp;&nbsp;|&nbsp;&nbsp;www.mtscitech.com</span></div>' +
        '<div class="head-rule"></div>' +
        (record.mark === false || record.hideTitle ? "" : '<div class="head-mark"></div>') +
        (record.hideTitle ? "" : '<h1 class="head-title">' + esc(record.title) + "</h1>") +
        "</div>" +
        '<div class="body">' + (record.html || "") + "</div>" +
        '<div class="foot">' +
        '<div class="foot-rule"></div>' +
        '<div class="foot-progress" style="--p:' + page / TOTAL + '"></div>' +
        (record.note ? '<div class="foot-note">' + esc(record.note) + "</div>" : "") +
        '<div class="foot-left">' + esc(chapterName) + "</div>" +
        '<div class="foot-right">P' + String(page).padStart(2, "0") + "&nbsp;&nbsp;/&nbsp;&nbsp;" + TOTAL + "</div>" +
        "</div></div>";
    }
    section.dataset.char = record.chapter || 1;
    return section;
  }

  function indexAnimations(section) {
    section.querySelectorAll("[data-anim]").forEach(function (el, i) {
      if (el.dataset.animI) {
        el.style.setProperty("--i", el.dataset.animI);
      } else if (el.style.getPropertyValue("--i") === "") {
        el.style.setProperty("--i", i);
      }
    });
  }

  function build() {
    var source = (window.DECK_SLIDES || []).slice();
    source.sort(function (a, b) { return a.page - b.page; });

    var cssParts = [];
    source.forEach(function (record) {
      var section = buildSlide(record);
      els.slides.appendChild(section);
      indexAnimations(section);
      state.list.push({ page: record.page, chapter: record.chapter || 1, title: record.title || "", layout: record.layout || "standard", el: section, motion: record.motion, cleanup: null });
      if (record.css) cssParts.push(record.css);
    });

    if (cssParts.length) {
      var style = document.createElement("style");
      style.id = "slideStyles";
      style.textContent = cssParts.join("\n");
      document.head.appendChild(style);
    }

    buildChapterDots();
    buildOverview();
    bind();
    fit();
  }

  function buildChapterDots() {
    if (!els.chapters) return;
    CHAPTERS.forEach(function (name, i) {
      var dot = document.createElement("button");
      dot.className = "hud-chapter";
      dot.type = "button";
      dot.title = String(i + 1).padStart(2, "0") + " · " + name;
      dot.setAttribute("aria-label", dot.title);
      dot.addEventListener("click", function () {
        var target = state.list.findIndex(function (item) { return item.chapter === i + 1; });
        if (target >= 0) go(target, true);
      });
      els.chapters.appendChild(dot);
    });
  }

  function buildOverview() {
    if (!els.overviewGrid) return;
    state.list.forEach(function (item, i) {
      var button = document.createElement("button");
      button.type = "button";
      button.className = "ov-item";
      button.dataset.index = i;
      var thumb = "assets/thumbs/t" + String(item.page).padStart(2, "0") + ".jpg";
      button.innerHTML =
        '<span class="ov-thumb">' +
        '<img alt="" loading="lazy" src="' + thumb + '" onerror="this.style.display=\'none\';this.parentNode.querySelector(\'.ov-fallback\').style.display=\'grid\'">' +
        '<span class="ov-fallback" style="display:none">' + String(item.page).padStart(2, "0") + "</span>" +
        "</span>" +
        '<span class="ov-meta"><span class="ov-page">P' + String(item.page).padStart(2, "0") + '</span><span class="ov-title">' + esc(item.title) + "</span></span>";
      button.addEventListener("click", function () {
        closeOverlay();
        go(i, true);
      });
      els.overviewGrid.appendChild(button);
    });
  }

  /* ---------------- 缩放 ---------------- */

  function fit() {
    var scale = Math.min(window.innerWidth / 1920, window.innerHeight / 1080);
    document.documentElement.style.setProperty("--scale", scale.toFixed(4));
  }

  /* ---------------- 导航 ---------------- */

  function go(index, push) {
    index = Math.max(0, Math.min(state.list.length - 1, index));
    if (state.shot.open) closeShot();
    if (index === state.index && state.list[state.index] && state.list[state.index].el.classList.contains("is-active")) {
      if (push) syncHash(index);
      return;
    }
    var previous = state.list[state.index];
    var next = state.list[index];
    if (!next) return;

    var direction = index > state.index ? 1 : -1;
    els.stage.style.setProperty("--enter-x", direction > 0 ? "28px" : "-28px");

    if (previous && previous !== next) {
      stopMotion(previous);
      if (window.DECK_MOTION && window.DECK_MOTION.leave) {
        try { window.DECK_MOTION.leave(previous.el, previous.page); } catch (e) { /* 忽略动效异常 */ }
      }
      previous.el.classList.remove("is-active");
      previous.el.classList.add("is-leaving");
      var leaving = previous.el;
      setTimeout(function () { leaving.classList.remove("is-leaving"); }, 420);
    }

    state.index = index;
    // 强制重排以便重播入场动画
    void next.el.offsetWidth;
    next.el.classList.remove("is-leaving");
    next.el.classList.add("is-active");

    updateChrome(next);
    playMotion(next);
    if (push) syncHash(index);
  }

  function stopMotion(item) {
    if (!item) return;
    if (typeof item.cleanup === "function") {
      try { item.cleanup(); } catch (e) { /* 忽略 */ }
      item.cleanup = null;
    }
    if (window.Flow) {
      try { window.Flow.reset(item.el); } catch (e) { /* 忽略 */ }
    }
  }

  function playMotion(item) {
    stopMotion(item);
    var result = null;
    if (window.DECK_MOTION && typeof window.DECK_MOTION.enter === "function") {
      try { window.DECK_MOTION.enter(item.el, item.page); } catch (e) { /* 忽略通用动效异常 */ }
    }
    if (typeof item.motion === "function") {
      try { result = item.motion(item.el, api); } catch (e) { /* 动效失败不阻断演示 */ }
    } else if (window.DECK_MOTION) {
      var hook = window.DECK_MOTION[item.page];
      if (typeof hook === "function") {
        try { result = hook(item.el, api); } catch (e) { /* 动效失败不阻断演示 */ }
      }
    }
    if (typeof result === "function") item.cleanup = result;
  }

  function updateChrome(item) {
    var percent = item.page / TOTAL;
    if (els.progress) els.progress.style.setProperty("--hud-progress", (percent * 100).toFixed(2) + "%");
    if (els.count) els.count.innerHTML = "<b>" + String(item.page).padStart(2, "0") + "</b> / " + TOTAL;
    if (els.chapters) {
      var dots = els.chapters.querySelectorAll(".hud-chapter");
      dots.forEach(function (dot, i) { dot.setAttribute("aria-current", String(i + 1 === item.chapter)); });
    }
    if (els.overviewGrid) {
      els.overviewGrid.querySelectorAll(".ov-item").forEach(function (el) {
        el.setAttribute("aria-current", String(Number(el.dataset.index) === state.index));
      });
      var active = els.overviewGrid.querySelector('[aria-current="true"]');
      if (active) active.scrollIntoView({ block: "nearest" });
    }
  }

  function next() { go(state.index + 1, true); }
  function prev() { go(state.index - 1, true); }

  /* ---------------- 路由 ---------------- */

  function syncHash(index) {
    var hash = "#/slide/" + state.list[index].page;
    if (location.hash !== hash) {
      try { location.hash = hash; } catch (e) { /* file:// 下极端情况忽略 */ }
    }
  }

  function fromHash() {
    var hash = location.hash || "";
    var match = /^#\/slide\/(\d{1,2})$/.exec(hash);
    if (match) {
      var page = Number(match[1]);
      var index = state.list.findIndex(function (item) { return item.page === page; });
      return index >= 0 ? index : null;
    }
    if (hash === "#/overview") { openOverview(); return null; }
    if (hash === "#/help") { if (els.help) els.help.classList.add("is-open"); return null; }
    var app = /^#\/apps\/(consumer|promoter)(?:\/([a-z-]+))?$/.exec(hash);
    if (app) { openApp(app[1], null, app[2] || null); return null; }
    return null;
  }

  /* ---------------- 覆盖层 ---------------- */

  function openOverview() {
    if (!els.overview) return;
    els.overview.classList.add("is-open");
    if (els.overviewGrid) els.overviewGrid.scrollLeft = 0;
    updateChrome(state.list[state.index]);
  }
  function closeOverlay() {
    if (state.shot.open) closeShot();
    [els.overview, els.help, els.app].forEach(function (el) { if (el) el.classList.remove("is-open"); });
    if (state.appKind && els.appFrame) {
      state.appKind = null;
      setTimeout(function () {
        if (!state.appKind) {
          els.appFrame.removeAttribute("src");
          els.appFrame.dataset.src = "";
        }
      }, 320);
    }
  }
  function anyOverlayOpen() {
    return [els.overview, els.help, els.app, els.shot].some(function (el) { return el && el.classList.contains("is-open"); });
  }

  function findStep(kind, id) {
    var meta = APP_META[kind];
    if (!meta || !id) return null;
    for (var i = 0; i < meta.steps.length; i++) {
      if (meta.steps[i].id === id) return meta.steps[i];
    }
    return null;
  }

  function renderSteps(kind) {
    if (!els.appSteps) return;
    var html = "";
    APP_META[kind].steps.forEach(function (step) {
      html += "<li><button type=\"button\" class=\"app-step\" data-action=\"app-step\" data-step=\"" + step.id + "\">" +
        "<span class=\"app-step-no\">" + step.no + "</span>" +
        "<span class=\"app-step-tx\"><b>" + esc(step.name) + "</b><em>" + esc(step.desc) + "</em></span>" +
        "</button></li>";
    });
    els.appSteps.innerHTML = html;
  }

  function markStep(id) {
    state.appState = id;
    if (!els.appSteps) return;
    els.appSteps.querySelectorAll(".app-step").forEach(function (btn) {
      btn.setAttribute("aria-current", String(btn.dataset.step === id));
    });
  }

  function sendState() {
    if (!els.appFrame || !state.appKind || !state.appState) return;
    try {
      els.appFrame.contentWindow.postMessage({ source: "lgm-deck", type: "state", id: state.appState }, "*");
    } catch (e) { /* 跨源或画面已卸载时忽略 */ }
  }

  function setAppStep(id) {
    if (!state.appKind) return;
    var step = findStep(state.appKind, id);
    if (!step) return;
    markStep(step.id);
    sendState();
  }

  function stepBy(dir) {
    if (!state.appKind) return;
    var list = APP_META[state.appKind].steps;
    var at = list.findIndex(function (s) { return s.id === state.appState; });
    if (at < 0) at = 0;
    setAppStep(list[(at + dir + list.length) % list.length].id);
  }

  function fitApp() {
    if (!els.app) return;
    var vw = window.innerWidth;
    var vh = window.innerHeight;
    var s = Math.min(1, (vh - 64) / 870, (vw - 80) / 910);
    els.app.style.setProperty("--app-scale", Math.max(.5, s).toFixed(3));
  }

  function openApp(kind, origin, stateId) {
    var meta = APP_META[kind];
    if (!meta || !els.app) return;
    var switching = state.appKind !== kind;
    state.appKind = kind;

    if (els.appTitle) els.appTitle.textContent = meta.title;
    if (els.appDesc) els.appDesc.textContent = meta.desc;
    if (els.appLink) els.appLink.setAttribute("href", meta.file);
    if (els.appTabs) {
      els.appTabs.querySelectorAll(".app-tab").forEach(function (tab) {
        tab.setAttribute("aria-pressed", String(tab.dataset.kind === kind));
      });
    }

    renderSteps(kind);
    var step = findStep(kind, stateId) || (switching ? null : findStep(kind, state.appState)) || meta.steps[0];
    markStep(step.id);

    if (els.appFrame) {
      var want = meta.file + "?embed=1";
      if (els.appFrame.dataset.src !== want) {
        els.appFrame.dataset.src = want;
        els.appFrame.src = want;
      }
      setTimeout(sendState, 60);
    }

    els.app.classList.add("is-open");
    fitApp();
    var shell = els.app.querySelector(".app-shell");
    if (shell && origin && origin.getBoundingClientRect && !state.reduced) {
      var deckScale = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--scale")) || 1;
      var rect = origin.getBoundingClientRect();
      var target = shell.getBoundingClientRect();
      var dx = (rect.left + rect.width / 2) / deckScale - (target.left + target.width / 2);
      var dy = (rect.top + rect.height / 2) / deckScale - (target.top + target.height / 2);
      var scale = Math.max(.12, (rect.height / deckScale) / target.height);
      shell.style.transformOrigin = "center center";
      shell.style.transition = "none";
      shell.style.transform = "translate(-50%, -50%) translate(" + dx + "px," + dy + "px) scale(" + scale + ")";
      shell.style.opacity = "0";
      requestAnimationFrame(function () {
        shell.style.transition = "transform .62s cubic-bezier(.16,1,.3,1), opacity .4s ease";
        shell.style.transform = "translate(-50%, -50%)";
        shell.style.opacity = "1";
        setTimeout(function () { shell.style.transition = ""; }, 700);
      });
    }
  }

  /* ---------------- 界面放大（点击界面截图 → 放大查看） ---------------- */

  function zoomItems(section) {
    if (!section) return [];
    var nodes = section.querySelectorAll("[data-zoom]");
    var items = [];
    for (var i = 0; i < nodes.length; i++) {
      var img = nodes[i].querySelector("img");
      if (!img) continue;
      items.push({
        el: nodes[i],
        img: img,
        label: nodes[i].getAttribute("data-zoom-label") || img.getAttribute("alt") || ""
      });
    }
    return items;
  }

  function fillShot(index) {
    var items = state.shot.items;
    if (!items.length || !els.shotImg) return;
    index = ((index % items.length) + items.length) % items.length;
    state.shot.index = index;
    var item = items[index];
    if (els.shotImg.getAttribute("src") !== item.img.src) els.shotImg.src = item.img.src;
    els.shotImg.alt = item.label;
    if (els.shotIdx) {
      els.shotIdx.textContent =
        String(index + 1).padStart(2, "0") + " / " + String(items.length).padStart(2, "0");
    }
    if (els.shotName) els.shotName.textContent = item.label;
    var many = items.length > 1;
    if (els.shotPrev) els.shotPrev.hidden = !many;
    if (els.shotNext) els.shotNext.hidden = !many;
  }

  function openShot(target) {
    if (!els.shot || !els.shotImg) return;
    var items = zoomItems(target.closest(".slide"));
    var at = -1;
    for (var i = 0; i < items.length; i++) if (items[i].el === target) at = i;
    if (at < 0) return;

    state.shot.items = items;
    state.shot.open = true;
    fillShot(at);
    els.shot.classList.add("is-open");
    els.shot.setAttribute("aria-hidden", "false");

    if (state.reduced) return;
    // FLIP：从被点的缩略图原位放大拉开
    requestAnimationFrame(function () {
      var img = els.shotImg;
      var to = img.getBoundingClientRect();
      var from = target.getBoundingClientRect();
      if (!to.height || !from.height) return;
      var scale = from.height / to.height;
      if (!(scale < .98)) return;
      var dx = from.left + from.width / 2 - (to.left + to.width / 2);
      var dy = from.top + from.height / 2 - (to.top + to.height / 2);
      img.style.transition = "none";
      img.style.transformOrigin = "center center";
      img.style.transform = "translate(" + dx.toFixed(1) + "px," + dy.toFixed(1) + "px) scale(" + scale.toFixed(3) + ")";
      img.style.opacity = "0";
      void img.offsetWidth;
      requestAnimationFrame(function () {
        img.style.transition = "transform .46s cubic-bezier(.16,1,.3,1), opacity .34s ease";
        img.style.transform = "translate(0px,0px) scale(1)";
        img.style.opacity = "1";
        setTimeout(function () {
          img.style.transition = "";
          img.style.transform = "";
          img.style.opacity = "";
        }, 580);
      });
    });
  }

  function stepShot(dir) {
    if (!state.shot.open) return;
    var img = els.shotImg;
    if (img) {
      img.style.transition = "opacity .15s ease";
      img.style.opacity = "0";
    }
    setTimeout(function () {
      fillShot(state.shot.index + dir);
      if (img) {
        img.style.opacity = "1";
        setTimeout(function () {
          img.style.transition = "";
          img.style.opacity = "";
        }, 240);
      }
    }, 150);
  }

  function closeShot() {
    if (!els.shot || !state.shot.open) return;
    state.shot.open = false;
    state.shot.items = [];
    els.shot.classList.remove("is-open");
    els.shot.setAttribute("aria-hidden", "true");
    setTimeout(function () {
      if (state.shot.open || !els.shotImg) return;
      els.shotImg.removeAttribute("src");
      els.shotImg.style.transition = "";
      els.shotImg.style.transform = "";
      els.shotImg.style.opacity = "";
    }, 280);
  }

  /* ---------------- 动效开关 ---------------- */

  function applyMotion(setting) {
    var off = setting === "off";
    state.reduced = off;
    document.documentElement.dataset.motion = off ? "off" : "on";
    var button = document.querySelector('[data-action="motion"]');
    if (button) {
      button.setAttribute("aria-pressed", String(off));
      button.title = off ? "开启动效" : "减少动态效果";
    }
    try { localStorage.setItem("lgm-motion", off ? "off" : "on"); } catch (e) { /* 忽略隐私模式 */ }
    if (!off && state.list.length) {
      // 重播当前页动效
      var el = state.list[state.index].el;
      el.classList.remove("is-active");
      void el.offsetWidth;
      el.classList.add("is-active");
      playMotion(state.list[state.index]);
    }
  }

  function toggleMotion() { applyMotion(state.reduced ? "on" : "off"); }

  /* ---------------- 全屏 / HUD ---------------- */

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      var request = document.documentElement.requestFullscreen || document.documentElement.webkitRequestFullscreen;
      if (request) request.call(document.documentElement);
    } else if (document.exitFullscreen) {
      document.exitFullscreen();
    }
  }

  var wakeTimer = 0;
  function wake() {
    if (!els.hud) return;
    els.hud.classList.add("is-awake");
    clearTimeout(wakeTimer);
    wakeTimer = setTimeout(function () { els.hud.classList.remove("is-awake"); }, 2600);
  }

  /* ---------------- 事件 ---------------- */

  function bind() {
    window.addEventListener("resize", function () { fit(); fitApp(); });
    window.addEventListener("hashchange", function () {
      var index = fromHash();
      if (index !== null && index !== state.index) go(index, false);
    });

    window.addEventListener("message", function (event) {
      var data = event.data;
      if (!data || data.source !== "lgm-app") return;
      if (data.type === "close") { closeOverlay(); return; }
      if (data.type !== "state" || data.app !== state.appKind) return;
      var step = findStep(state.appKind, data.id);
      if (step) markStep(step.id);
    });

    if (els.appFrame) {
      els.appFrame.addEventListener("load", function () {
        sendState();
        setTimeout(sendState, 200);
      });
    }

    document.addEventListener("keydown", function (event) {
      var key = event.key;
      var meta = event.metaKey || event.ctrlKey;
      if (meta) return;

      if (key === "Escape") {
        if (anyOverlayOpen()) { closeOverlay(); event.preventDefault(); }
        return;
      }
      if (state.shot.open) {
        if (key === "ArrowRight" || key === "ArrowDown" || key === "PageDown" || key === " ") {
          stepShot(1);
          event.preventDefault();
          return;
        }
        if (key === "ArrowLeft" || key === "ArrowUp" || key === "PageUp") {
          stepShot(-1);
          event.preventDefault();
          return;
        }
        return;
      }
      var zoomFocus = event.target && event.target.closest ? event.target.closest("[data-zoom]") : null;
      if (zoomFocus && (key === "Enter" || key === " " || key === "Spacebar")) {
        openShot(zoomFocus);
        event.preventDefault();
        return;
      }
      if (state.appKind && els.app && els.app.classList.contains("is-open")) {
        var appSteps = APP_META[state.appKind].steps;
        if (key === "ArrowRight" || key === "ArrowDown") { stepBy(1); event.preventDefault(); return; }
        if (key === "ArrowLeft" || key === "ArrowUp") { stepBy(-1); event.preventDefault(); return; }
        if (/^[1-9]$/.test(key) && appSteps[Number(key) - 1]) {
          setAppStep(appSteps[Number(key) - 1].id);
          event.preventDefault();
          return;
        }
      }
      if (key === "?" || (key === "/" && event.shiftKey)) {
        els.help.classList.toggle("is-open");
        event.preventDefault();
        return;
      }
      if (key === "o" || key === "O") {
        if (els.overview.classList.contains("is-open")) closeOverlay(); else openOverview();
        event.preventDefault();
        return;
      }
      if (key === "f" || key === "F") { toggleFullscreen(); event.preventDefault(); return; }
      if (key === "m" || key === "M") { toggleMotion(); event.preventDefault(); return; }
      if (/^[1-7]$/.test(key)) {
        var chapter = Number(key);
        var target = state.list.findIndex(function (item) { return item.chapter === chapter && item.layout === "chapter"; });
        if (target >= 0) go(target, true);
        event.preventDefault();
        return;
      }

      var forward = ["ArrowRight", "ArrowDown", "PageDown", " ", "Spacebar", "j", "l"].indexOf(key) >= 0;
      var backward = ["ArrowLeft", "ArrowUp", "PageUp", "k", "h"].indexOf(key) >= 0;
      if (forward || backward) {
        if (anyOverlayOpen()) return;
        event.preventDefault();
        if (forward) next(); else prev();
        wake();
        return;
      }
      if (key === "Home") { go(0, true); event.preventDefault(); }
      if (key === "End") { go(state.list.length - 1, true); event.preventDefault(); }
    });

    document.addEventListener("mousemove", wake);
    document.addEventListener("click", function (event) {
      var action = event.target.closest("[data-action]");
      if (action) {
        var name = action.dataset.action;
        if (name !== "shot-prev" && name !== "shot-next" && state.shot.open) closeShot();
        if (name === "next") next();
        else if (name === "prev") prev();
        else if (name === "overview") openOverview();
        else if (name === "help") els.help.classList.toggle("is-open");
        else if (name === "fullscreen") toggleFullscreen();
        else if (name === "motion") toggleMotion();
        else if (name === "close-overlay") closeOverlay();
        else if (name === "app") openApp(action.dataset.kind, action, action.dataset.state || null);
        else if (name === "app-step") setAppStep(action.dataset.step);
        else if (name === "shot-prev") stepShot(-1);
        else if (name === "shot-next") stepShot(1);
        else if (name === "replay") playMotion(state.list[state.index]);
        return;
      }
      if (state.shot.open) { closeShot(); return; }
      if (anyOverlayOpen()) return;
      var zoomTarget = event.target.closest("[data-zoom]");
      if (zoomTarget) {
        event.preventDefault();
        openShot(zoomTarget);
        return;
      }
      if (event.target.closest("a, button, video, iframe, input, label, [data-no-advance]")) return;
      if (event.target.closest(".slide")) next();
    });

    document.addEventListener("wheel", function (event) {
      if (anyOverlayOpen()) return;
      var now = Date.now();
      if (now - state.wheelLock < 720) return;
      if (Math.abs(event.deltaY) < 24 && Math.abs(event.deltaX) < 24) return;
      state.wheelLock = now;
      if (event.deltaY > 0 || event.deltaX > 0) next(); else prev();
    }, { passive: true });

    var touchStart = null;
    document.addEventListener("touchstart", function (event) {
      if (event.touches.length === 1) touchStart = { x: event.touches[0].clientX, y: event.touches[0].clientY };
    }, { passive: true });
    document.addEventListener("touchend", function (event) {
      if (!touchStart) return;
      var touch = event.changedTouches[0];
      var dx = touch.clientX - touchStart.x;
      var dy = touch.clientY - touchStart.y;
      touchStart = null;
      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy)) { if (dx < 0) next(); else prev(); }
    }, { passive: true });

    if (els.appTabs) {
      els.appTabs.addEventListener("click", function (event) {
        var tab = event.target.closest(".app-tab");
        if (tab) openApp(tab.dataset.kind, null);
      });
    }
    document.querySelectorAll("[data-action='overview-head']").forEach(function (el) {
      el.addEventListener("click", function () { closeOverlay(); });
    });

    window.addEventListener("beforeprint", function () {
      var host = document.getElementById("printDeck");
      if (!host) {
        host = document.createElement("div");
        host.className = "print-deck";
        host.id = "printDeck";
      }
      document.body.appendChild(host);
      state.list.forEach(function (item) { host.appendChild(item.el); });
    });
    window.addEventListener("afterprint", function () {
      var host = document.getElementById("printDeck");
      if (!host) return;
      state.list.forEach(function (item) { els.slides.appendChild(item.el); });
      host.remove();
    });
  }

  /* ---------------- 对外接口 ---------------- */

  var api = {
    go: function (page) {
      var index = state.list.findIndex(function (item) { return item.page === page; });
      if (index >= 0) go(index, true);
    },
    next: next,
    prev: prev,
    openApp: openApp,
    close: closeOverlay,
    reduced: function () { return state.reduced; },
    replay: function () { playMotion(state.list[state.index]); },
    get index() { return state.index; },
    get page() { return state.list[state.index].page; },
    get size() { return state.list.length; }
  };
  window.Deck = api;

  /* ---------------- 启动 ---------------- */

  var saved = null;
  try { saved = localStorage.getItem("lgm-motion"); } catch (e) { saved = null; }
  var prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var param = "";
  try { param = (new URLSearchParams(location.search).get("motion") || "").toLowerCase(); } catch (e) { param = ""; }
  if (param === "off" || param === "on") {
    applyMotion(param);
  } else {
    applyMotion(saved === "off" || (saved === null && prefersReduced) ? "off" : "on");
  }

  build();
  if (!state.list.length) {
    document.body.innerHTML = "<p style='color:#fff;padding:40px;font-family:sans-serif'>幻灯片数据未加载。</p>";
    return;
  }
  var startIndex = fromHash();
  go(startIndex === null ? 0 : startIndex, false);
  updateChrome(state.list[state.index]);
})();
