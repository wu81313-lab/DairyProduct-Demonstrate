/* ============================================================
   V2.2 分页 C：P09 现场采集关联流程（动态）/ P10 案例视频 /
                 P11 全链条追溯业务流程（动态）/ P12 市场流通稽查
   依据：work/v22/spec.md、work/v22/slides.json、work/v22/page-media.json
   写入范围：仅本文件。样式全部以 #sNN 开头。
   ============================================================ */
(function () {
  "use strict";

  var slides = window.DECK_SLIDES = window.DECK_SLIDES || [];

  /* 减少动态效果时：一次性给出完整静态状态，避免流程节点空白 */
  function revealAll(root) {
    var i;
    var nodes = root.querySelectorAll("[data-fs], [data-fhold]");
    for (i = 0; i < nodes.length; i++) nodes[i].classList.add("is-on");
    var paths = root.querySelectorAll("[data-fp]");
    for (i = 0; i < paths.length; i++) {
      paths[i].style.transition = "none";
      paths[i].style.strokeDashoffset = "0";
      paths[i].style.opacity = "1";
    }
    var tokens = root.querySelectorAll("[data-ftoken]");
    for (i = 0; i < tokens.length; i++) tokens[i].style.opacity = "0";
  }

  /* ============================================================
     P09 · 产品追溯—现场采集关联方案流程（瓶-裹包二级关联）
     3D 产线图 1180 × 664 + 左右双向交互聚焦 + 雷达工位标定 + 放大镜预览
     ============================================================ */

  /* x：标记在 3D 图上的横向像素位；y：该处产线（光轨）纵坐标 */
  var P09_STEPS = [
    {
      t: "瓶盖码采集",
      x: 283,
      y: 332.5,
      tag: "工位 01 · 裹包机进料编组",
      d: "裹包机编组完成后，瓶盖采集器采集瓶盖码。"
    },
    {
      t: "热收缩",
      x: 425,
      y: 342.3,
      tag: "工位 02 · 热收缩炉段",
      d: "整组瓶裹膜后进行热收缩炉收缩。"
    },
    {
      t: "隔膜校验",
      x: 549,
      y: 350.8,
      tag: "工位 03 · 出口视觉复核",
      d: "裹包机出口处瓶盖采集器隔膜采集校验；校验成功即时打印贴标或喷码。"
    },
    {
      t: "赋码与关联",
      x: 743,
      y: 364.2,
      tag: "工位 04 · 瓶—裹包关联剔除",
      d: "贴标完成后裹包采集器采集裹包码，采集成功完成瓶—裹包关联；采集失败或关联数据异常由剔除机构剔除。"
    },
    {
      t: "自动码垛",
      x: 1062,
      y: 386.3,
      tag: "工位 05 · 后端自动码垛",
      d: "正常裹包流至后段进行自动码垛。"
    }
  ];

  slides.push({
    page: 9,
    chapter: 2,
    layout: "collection-flow",
    title: "产品追溯—现场采集关联方案流程（瓶-裹包二级关联）",
    kicker: "瓶盖码采集 → 校验 → 赋码关联 → 码垛 · 进入本页自动演示五步流程",
    html:
      '<div class="p09" data-flow>' +
      '<figure class="p09-stage" data-anim="zoom">' +
      '<img class="p09-img" src="assets/media/image44.jpg" alt="瓶—裹包二级关联 3D 产线示意图">' +
      '<div class="p09-tools" data-no-advance>' +
        '<button type="button" class="p09-tool" data-action="replay" title="重播产线流向">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M4 12a8 8 0 1 0 2.6-5.9"/><path d="M4 4v5h5"/></svg><span>重播产线</span>' +
        '</button>' +
        '<span class="p09-tool p09-zoom-btn" data-zoom data-zoom-label="瓶—裹包二级关联 3D 产线示意图" role="button" tabindex="0">' +
          '<img class="p09-zoom-src" src="assets/media/image44.jpg" alt="瓶—裹包二级关联 3D 产线示意图">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="11" cy="11" r="7"/><path d="M20 20 L16.2 16.2 M11 8 V14 M8 11 H14"/></svg><span>放大产线图</span>' +
        '</span>' +
      '</div>' +
      '<div class="p09-hud" data-p09-hud aria-live="polite">' +
        '<span class="p09-hud-badge" data-p09-tag>交互提示</span>' +
        '<strong class="p09-hud-title" data-p09-title>移入或点击右侧步骤，聚焦对应 3D 产线工位</strong>' +
        '<p class="p09-hud-desc" data-p09-desc>瓶盖码采集 → 热收缩 → 隔膜校验 → 赋码关联 → 自动码垛</p>' +
      '</div>' +
      '<svg class="p09-svg" viewBox="0 0 1180 664" aria-hidden="true">' +
      '<path class="p09-rail" d="M30 315 L1145 392"></path>' +
      P09_STEPS.map(function (s, i) {
        return '<path class="p09-drop" data-p09-drop="' + i + '" data-fp="' + (i + 1) + '" d="M' + s.x + " 430 L" + s.x + " " + s.y + '"></path>';
      }).join("") +
      '<path data-ftrack="1" d="M36 315.4 L425 342.3"></path>' +
      '<path data-ftrack="3" d="M425 342.3 L743 364.3"></path>' +
      '<path data-ftrack="5" d="M743 364.3 L1145 392"></path>' +
      '<circle data-ftoken r="7" cx="0" cy="0" fill="#BE9748"></circle>' +
      P09_STEPS.map(function (s, i) {
        return (
          '<g class="p09-beacon" data-p09-beacon="' + i + '" data-fs="' + (i + 1) + '">' +
            '<circle class="p09-pulse" cx="' + s.x + '" cy="' + s.y + '" r="16"/>' +
            '<circle class="p09-dot-ring" cx="' + s.x + '" cy="' + s.y + '" r="9"/>' +
            '<circle class="p09-dot" cx="' + s.x + '" cy="' + s.y + '" r="4.5"/>' +
          '</g>'
        );
      }).join("") +
      "</svg>" +
      P09_STEPS.map(function (s, i) {
        return (
          '<span class="p09-mark" style="left:' + s.x + 'px">' +
          '<button type="button" class="p09-chip" data-p09-idx="' + i + '" data-fs="' + (i + 1) + '" data-no-advance><b>' + (i + 1) + "</b><span>" + s.t + "</span></button>" +
          "</span>"
        );
      }).join("") +
      "</figure>" +
      '<aside class="p09-side">' +
      '<div class="p09-hd" data-fhold>' +
      '<div class="p09-hd-top"><div class="eyebrow">FIELD COLLECTION</div><span class="p09-hd-tip">悬停或点击步骤聚焦工位</span></div>' +
      '<h3 class="p09-h3">从进料到码垛</h3>' +
      '<hr class="p09-rule">' +
      "</div>" +
      '<ol class="p09-list">' +
      P09_STEPS.map(function (s, i) {
        return (
          '<li class="p09-item" data-p09-idx="' + i + '" data-fs="' + (i + 1) + '" data-no-advance tabindex="0">' +
          '<span class="p09-n">' + String(i + 1).padStart(2, "0") + "</span>" +
          '<div class="p09-body"><h4 class="p09-t">' + s.t + '</h4><p class="p09-d">' + s.d + "</p></div>" +
          "</li>"
        );
      }).join("") +
      "</ol>" +
      '<p class="p09-note" data-fhold>剔除瓶无关联关系，可直接放置裹包机前重新过线，减少人工逐瓶解码。</p>' +
      "</aside>" +
      "</div>",
    css:
      "#s09 .p09{position:absolute;inset:0}" +
      "#s09 .p09-stage{position:absolute;left:0;top:0;width:1180px;height:664px;margin:0;background:var(--white);border:1px solid var(--line);box-shadow:0 12px 32px rgba(19,43,71,.07);overflow:hidden}" +
      "#s09 .p09-img{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:contain;display:block}" +
      /* 顶部工具栏 */
      "#s09 .p09-tools{position:absolute;right:16px;top:16px;z-index:6;display:flex;align-items:center;gap:8px}" +
      "#s09 .p09-tool{position:relative;display:inline-flex;align-items:center;gap:6px;height:34px;padding:0 13px;border-radius:999px;background:rgba(255,255,255,.94);border:1px solid rgba(1,56,149,.22);color:var(--navy);font-family:inherit;font-size:13px;font-weight:700;letter-spacing:.03em;cursor:pointer;box-shadow:0 6px 16px rgba(1,28,74,.10);transition:all .22s ease}" +
      "#s09 .p09-tool svg{width:14px;height:14px;flex:none}" +
      "#s09 .p09-tool:hover{background:#013895;border-color:#013895;color:#FFFFFF}" +
      "#s09 .p09-zoom-src{position:absolute;width:1px;height:1px;opacity:0;pointer-events:none}" +
      /* 底部右侧留白区悬浮工位解读 HUD（平时隐藏不遮挡产线原标注，聚焦时淡入） */
      "#s09 .p09-hud{position:absolute;left:492px;right:16px;bottom:14px;z-index:5;padding:11px 18px;border-radius:10px;background:rgba(255,255,255,.96);border:1px solid rgba(190,151,72,.58);border-left:4px solid var(--gold);box-shadow:0 14px 30px rgba(1,28,74,.16);backdrop-filter:blur(6px);opacity:0;transform:translateY(8px);pointer-events:none;transition:opacity .24s ease,transform .24s ease}" +
      "#s09 .p09-hud.is-focus{opacity:1;transform:none}" +
      "#s09 .p09-hud-badge{display:inline-block;font-family:var(--latin);font-size:11.5px;font-weight:700;letter-spacing:.12em;color:var(--gold);background:rgba(190,151,72,.12);padding:2px 8px;border-radius:4px;margin-right:10px;vertical-align:middle}" +
      "#s09 .p09-hud-title{display:inline;font-size:16.5px;font-weight:700;color:var(--navy);line-height:1.3;vertical-align:middle}" +
      "#s09 .p09-hud-desc{margin:5px 0 0;font-size:13.5px;line-height:1.48;color:#475B70}" +
      "#s09 .p09-hd-top{display:flex;align-items:center;justify-content:space-between;gap:8px}" +
      "#s09 .p09-hd-tip{font-size:12px;letter-spacing:.04em;color:#8A6A2C;background:rgba(190,151,72,.10);border:1px solid rgba(190,151,72,.35);padding:2px 10px;border-radius:999px}" +
      /* 产线 SVG 与雷达信标 */
      "#s09 .p09-svg{position:absolute;left:0;top:0;width:1180px;height:664px;overflow:visible;pointer-events:none;z-index:2}" +
      "@keyframes p09RailFlow{from{stroke-dashoffset:32}to{stroke-dashoffset:0}}" +
      "#s09 .p09-rail{fill:none;stroke:rgba(190,151,72,.68);stroke-width:2.2;stroke-dasharray:6 10;stroke-linecap:round;animation:p09RailFlow 1.6s linear infinite}" +
      "[data-motion='off'] #s09 .p09-rail,[data-motion='off'] #s09 .p09-pulse{animation:none!important}" +
      "#s09 .p09-svg [data-fp]{stroke-width:2.2;stroke-opacity:.92;transition:opacity .24s,stroke-width .24s}" +
      "#s09 .p09-svg [data-ftoken]{position:static;width:auto;height:auto;margin:0;background:none;border-radius:0;box-shadow:none;filter:drop-shadow(0 0 8px rgba(190,151,72,.95))}" +
      "#s09 .p09-beacon{transition:opacity .24s ease}" +
      "#s09 .p09-dot{fill:#013895;stroke:#FFFFFF;stroke-width:1.8}" +
      "#s09 .p09-dot-ring{fill:rgba(190,151,72,.22);stroke:#BE9748;stroke-width:1.6}" +
      "#s09 .p09-pulse{fill:none;stroke:#BE9748;stroke-width:1.8;opacity:0;transform-box:fill-box;transform-origin:center}" +
      "@keyframes p09Radar{0%{transform:scale(.6);opacity:.95}100%{transform:scale(2.1);opacity:0}}" +
      "#s09 .p09-beacon.is-active .p09-dot{fill:#BE9748}" +
      "#s09 .p09-beacon.is-active .p09-dot-ring{fill:rgba(1,56,149,.26);stroke:#013895;stroke-width:2.2}" +
      "#s09 .p09-beacon.is-active .p09-pulse{animation:p09Radar 1.5s ease-out infinite}" +
      "#s09 .p09.has-focus .p09-beacon:not(.is-active){opacity:.32}" +
      "#s09 .p09.has-focus .p09-drop:not(.is-active){opacity:.26}" +
      "#s09 .p09-drop.is-active{stroke:#013895;stroke-width:3}" +
      /* 产线工位标签（放大清晰，可点击） */
      "#s09 .p09-mark{position:absolute;top:430px;transform:translateX(-50%);z-index:4}" +
      "#s09 .p09-chip{display:inline-flex;align-items:center;gap:7px;padding:6px 13px 6px 6px;background:rgba(10,33,66,.94);border:1.5px solid rgba(190,151,72,.88);border-radius:999px;color:#FCFAF4;font-family:inherit;font-size:14.5px;font-weight:700;line-height:1.15;letter-spacing:.02em;white-space:nowrap;cursor:pointer;box-shadow:0 8px 20px rgba(5,18,36,.28);transition:transform .24s cubic-bezier(.22,1,.36,1),background .22s,box-shadow .22s,opacity .22s}" +
      "#s09 .p09-chip b{display:grid;place-items:center;width:22px;height:22px;border-radius:50%;background:var(--gold);color:#1E1606;font-family:var(--latin);font-size:12px;font-weight:700;line-height:1}" +
      "#s09 .p09-chip:hover,#s09 .p09-chip.is-active{background:#013895;border-color:#F2D086;transform:translateY(-4px) scale(1.1);box-shadow:0 14px 28px rgba(1,56,149,.36)}" +
      "#s09 .p09.has-focus .p09-chip:not(.is-active){opacity:.42}" +
      /* 右侧步骤清单（双向联动高亮） */
      "#s09 .p09-side{position:absolute;left:1214px;top:0;width:518px;height:664px}" +
      "#s09 .p09-h3{margin:8px 0 0;font-family:var(--serif);font-weight:400;font-size:32px;line-height:1.25;letter-spacing:.03em;color:var(--ink)}" +
      "#s09 .p09-rule{width:86px;height:2px;background:var(--gold);border:0;margin:14px 0 10px}" +
      "#s09 .p09-list{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:6px}" +
      "#s09 .p09-item{display:flex;gap:12px;padding:11px 14px;border-radius:8px;border:1px solid rgba(213,221,228,.75);border-left:3px solid transparent;background:rgba(255,255,255,.72);cursor:pointer;transition:all .22s ease}" +
      "#s09 .p09-item:hover,#s09 .p09-item.is-active{background:#FFFFFF;border-color:rgba(190,151,72,.68);border-left-color:var(--navy);box-shadow:0 8px 22px rgba(1,44,114,.10);transform:translateX(-4px)}" +
      "#s09 .p09-item.is-active .p09-n{background:var(--navy);color:#F0CE86}" +
      "#s09 .p09-n{flex:0 0 28px;height:28px;border-radius:50%;display:grid;place-items:center;margin-top:1px;background:rgba(190,151,72,.14);font-family:var(--latin);font-size:13px;font-weight:700;letter-spacing:.04em;color:#8A631B;transition:all .22s}" +
      "#s09 .p09-body{min-width:0;flex:1}" +
      "#s09 .p09-t{margin:0 0 3px;font-size:16.5px;font-weight:700;color:var(--blue);letter-spacing:.02em;line-height:1.3}" +
      "#s09 .p09-d{margin:0;font-size:14px;line-height:1.54;color:var(--ink)}" +
      "#s09 .p09-note{position:absolute;left:0;bottom:0;width:100%;margin:0;padding:11px 15px;background:#F1F4F6;border-left:3px solid var(--gold);border-radius:0 6px 6px 0;font-size:13.5px;line-height:1.62;color:var(--muted)}" +
      "body.no-motion #s09 .p09-pulse{animation:none!important}",
    motion: function (el, api) {
      var wrap = el.querySelector(".p09");
      var items = Array.prototype.slice.call(el.querySelectorAll(".p09-item"));
      var chips = Array.prototype.slice.call(el.querySelectorAll(".p09-chip"));
      var beacons = Array.prototype.slice.call(el.querySelectorAll(".p09-beacon"));
      var drops = Array.prototype.slice.call(el.querySelectorAll(".p09-drop"));
      var hud = el.querySelector("[data-p09-hud]");
      var hudTag = el.querySelector("[data-p09-tag]");
      var hudTitle = el.querySelector("[data-p09-title]");
      var hudDesc = el.querySelector("[data-p09-desc]");
      var locked = -1;

      function focusStep(idx) {
        var active = idx >= 0 && idx < P09_STEPS.length;
        if (wrap) wrap.classList.toggle("has-focus", active);
        items.forEach(function (n, k) { n.classList.toggle("is-active", k === idx); });
        chips.forEach(function (n, k) { n.classList.toggle("is-active", k === idx); });
        beacons.forEach(function (n, k) { n.classList.toggle("is-active", k === idx); });
        drops.forEach(function (n, k) { n.classList.toggle("is-active", k === idx); });
        if (hud) hud.classList.toggle("is-focus", active);
        if (active) {
          var st = P09_STEPS[idx];
          if (hudTag) hudTag.textContent = st.tag;
          if (hudTitle) hudTitle.textContent = "0" + (idx + 1) + " · " + st.t;
          if (hudDesc) hudDesc.textContent = st.d;
        } else {
          if (hudTag) hudTag.textContent = "交互提示";
          if (hudTitle) hudTitle.textContent = "移入或点击右侧步骤，聚焦对应 3D 产线工位";
          if (hudDesc) hudDesc.textContent = "瓶盖码采集 → 热收缩 → 隔膜校验 → 赋码关联 → 自动码垛";
        }
      }

      if (!el.dataset.p09Bound) {
        el.dataset.p09Bound = "1";
        items.concat(chips).forEach(function (node) {
          var idx = Number(node.getAttribute("data-p09-idx"));
          node.addEventListener("mouseenter", function () { focusStep(idx); });
          node.addEventListener("mouseleave", function () { focusStep(locked); });
          node.addEventListener("click", function (ev) {
            ev.stopPropagation();
            locked = (locked === idx) ? -1 : idx;
            focusStep(locked);
          });
        });
      }

      locked = -1;
      focusStep(-1);
      if (api.reduced()) {
        revealAll(el);
        return null;
      }
      return window.Flow.run(el, { step: 620, flowGap: 0 });
    }
  });

  /* ============================================================
     P10 · 现场采集关联方案 · 案例视频（深色页，本地播放器）
     ============================================================ */

  slides.push({
    page: 10,
    chapter: 2,
    layout: "case-video",
    tone: "dark",
    hideTitle: true,
    title: "现场采集关联方案 · 案例视频",
    html:
      '<div class="p10">' +
      '<div class="p10-frame" data-anim="zoom">' +
      '<video class="p10-video" controls preload="metadata" playsinline data-no-advance poster="assets/media/image45.jpg" src="assets/media/case-video.mp4" aria-label="现场采集关联案例视频"></video>' +
      "</div>" +
      '<aside class="p10-side">' +
      '<div class="eyebrow" data-anim="fade">CASE VIDEO</div>' +
      '<h2 class="p10-title"><span data-anim="mask">现场采集</span><span data-anim="mask">案例视频</span></h2>' +
      '<hr class="p10-rule gold-rule" data-anim="line">' +
      '<p class="p10-desc" data-anim>原片由客户提供，可直接点击播放；本页仅作采集关联现场效果参考。</p>' +
      '<span class="flag p10-flag" data-anim="fade">本地片段 · 无外部引用</span>' +
      "</aside>" +
      "</div>",
    css:
      "#s10 .p10{position:absolute;inset:0}" +
      "#s10 .p10-frame{position:absolute;left:0;top:0;width:1180px;height:664px;background:#04101F;border:1px solid rgba(226,236,247,.18);box-shadow:0 30px 72px rgba(0,8,20,.46)}" +
      "#s10 .p10-video{display:block;width:100%;height:100%;object-fit:contain;background:#000}" +
      "#s10 .p10-side{position:absolute;left:1232px;top:14px;width:500px}" +
      "#s10 .p10-side .eyebrow{color:var(--gold)}" +
      "#s10 .p10-title{margin:24px 0 0;font-family:var(--serif);font-weight:400;font-size:54px;line-height:1.38;letter-spacing:.06em;color:var(--paper)}" +
      "#s10 .p10-title span{display:block}" +
      "#s10 .p10-rule{width:132px;height:2px;background:var(--gold);border:0;margin:32px 0 0}" +
      "#s10 .p10-desc{margin:28px 0 0;font-size:19px;line-height:1.94;color:#BCD0EA;letter-spacing:.01em}" +
      "#s10 .p10-flag{display:inline-block;margin-top:30px;padding:5px 14px;border:1px solid rgba(190,151,72,.55);background:rgba(190,151,72,.12);color:var(--gold-soft);font-size:14px;letter-spacing:.1em}",
    motion: function (el) {
      var video = el.querySelector("video");
      if (!video) return null;
      try {
        video.pause();
      } catch (e) {
        /* 忽略 */
      }
      return function () {
        try {
          video.pause();
        } catch (e2) {
          /* 忽略 */
        }
      };
    }
  });

  /* ============================================================
     P11 · 全链条追溯——从工厂发货到经销商签收业务流程
     三条差异化架构泳道 + 15 枚语义精准微动效矢量图标 + 步间流光箭头
     ============================================================ */

  var P11_ICONS = {
    /* 1-1 出库单建单：单据与同步箭头 */
    order:
      '<svg class="p11-svg-ic" viewBox="0 0 56 56" fill="none">' +
        '<rect x="11" y="8" width="28" height="38" rx="4" fill="#FFFFFF" stroke="#013895" stroke-width="1.8"/>' +
        '<rect x="18" y="5" width="14" height="6" rx="2" fill="#013895"/>' +
        '<rect x="16" y="17" width="16" height="3" rx="1.5" fill="#013895"/>' +
        '<rect class="p11-anim-bar1" x="16" y="24" width="18" height="2.6" rx="1.3" fill="#8AA8CC"/>' +
        '<rect class="p11-anim-bar2" x="16" y="30" width="13" height="2.6" rx="1.3" fill="#8AA8CC"/>' +
        '<rect x="16" y="36" width="10" height="2.6" rx="1.3" fill="#BE9748"/>' +
        '<g class="p11-anim-spin" style="transform-origin:42px 39px">' +
          '<circle cx="42" cy="39" r="9" fill="#013895" stroke="#FFFFFF" stroke-width="2"/>' +
          '<path d="M38.5 39 A3.8 3.8 0 1 1 44.5 42" stroke="#F0CE86" stroke-width="2" stroke-linecap="round"/>' +
          '<path d="M44.8 39.2 L44.8 42.6 L41.4 42.2" stroke="#F0CE86" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>' +
        '</g>' +
      '</svg>',

    /* 1-2 免扫码出库：整箱直通快箭 */
    fastout:
      '<svg class="p11-svg-ic" viewBox="0 0 56 56" fill="none">' +
        '<rect x="10" y="18" width="26" height="24" rx="3.5" fill="#E9C79B" stroke="#8C6233" stroke-width="1.6"/>' +
        '<path d="M10 26 H36" stroke="#8C6233" stroke-width="1.4"/>' +
        '<rect x="19" y="18" width="8" height="8" fill="#F8EAD4"/>' +
        '<g class="p11-anim-slide">' +
          '<path d="M28 14 H44" stroke="#013895" stroke-width="2.6" stroke-linecap="round"/>' +
          '<path d="M40 9.5 L45.5 14 L40 18.5" stroke="#013895" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>' +
          '<path d="M33 34 H47" stroke="#BE9748" stroke-width="2.8" stroke-linecap="round"/>' +
          '<path d="M43 29.5 L48.5 34 L43 38.5" stroke="#BE9748" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>' +
        '</g>' +
      '</svg>',

    /* 1-3 绑定经销商：单据与经销商锁链互联 */
    bind:
      '<svg class="p11-svg-ic" viewBox="0 0 56 56" fill="none">' +
        '<rect x="7" y="14" width="18" height="24" rx="3" fill="#FFFFFF" stroke="#013895" stroke-width="1.7"/>' +
        '<rect x="11" y="20" width="10" height="2.4" rx="1.2" fill="#013895"/>' +
        '<rect x="11" y="26" width="8" height="2.4" rx="1.2" fill="#8AA8CC"/>' +
        '<circle cx="41" cy="20" r="6" fill="#0A4BA8"/>' +
        '<path d="M32 38 C32 31 36 28 41 28 C46 28 50 31 50 38 Z" fill="#013895"/>' +
        '<g class="p11-anim-pulse" style="transform-origin:28px 28px">' +
          '<rect x="21" y="24" width="14" height="8" rx="4" fill="#F2CE82" stroke="#8C641C" stroke-width="1.5"/>' +
          '<line x1="25" y1="28" x2="31" y2="28" stroke="#013895" stroke-width="2" stroke-linecap="round"/>' +
        '</g>' +
      '</svg>',

    /* 1-4 随货直发：行驶冷链物流车 */
    ship:
      '<svg class="p11-svg-ic" viewBox="0 0 56 56" fill="none">' +
        '<g class="p11-anim-slide" stroke="#BE9748" stroke-width="2" stroke-linecap="round">' +
          '<line x1="4" y1="22" x2="10" y2="22"/><line x1="2" y1="28" x2="9" y2="28" opacity=".65"/>' +
        '</g>' +
        '<g class="p11-anim-bounce">' +
          '<rect x="11" y="15" width="24" height="21" rx="3" fill="#FFFFFF" stroke="#013895" stroke-width="1.7"/>' +
          '<rect x="11" y="21" width="24" height="6" fill="#013895"/>' +
          '<rect x="11" y="27" width="24" height="2" fill="#BE9748"/>' +
          '<path d="M35 20 H44 C46 20 48 22 49 24 L51 30 V36 H35 Z" fill="#0A4BA8"/>' +
          '<path d="M38 23 H44 L46.5 28 H38 Z" fill="#D5E8FF"/>' +
        '</g>' +
        '<circle cx="20" cy="39" r="5" fill="#1C2A3E"/><circle cx="20" cy="39" r="2.2" fill="#DCE6F2"/>' +
        '<circle cx="43" cy="39" r="5" fill="#1C2A3E"/><circle cx="43" cy="39" r="2.2" fill="#DCE6F2"/>' +
      '</svg>',

    /* 1-5 置待签收：待签收状态时钟 */
    wait:
      '<svg class="p11-svg-ic" viewBox="0 0 56 56" fill="none">' +
        '<rect x="10" y="9" width="27" height="36" rx="4" fill="#FFFFFF" stroke="#013895" stroke-width="1.7"/>' +
        '<rect x="15" y="17" width="16" height="2.8" rx="1.4" fill="#013895"/>' +
        '<rect x="15" y="24" width="12" height="2.4" rx="1.2" fill="#9BB3CE"/>' +
        '<rect x="15" y="31" width="10" height="2.4" rx="1.2" fill="#9BB3CE"/>' +
        '<circle cx="39" cy="37" r="11" fill="#FFF8E8" stroke="#BE9748" stroke-width="2"/>' +
        '<line x1="39" y1="37" x2="39" y2="31" stroke="#013895" stroke-width="2" stroke-linecap="round"/>' +
        '<line class="p11-anim-clock" style="transform-origin:39px 37px" x1="39" y1="37" x2="44.5" y2="37" stroke="#BE9748" stroke-width="2" stroke-linecap="round"/>' +
        '<circle cx="39" cy="37" r="1.8" fill="#013895"/>' +
      '</svg>',

    /* 2-1 微信小程序登录：手机+微信绿认证 */
    wxlogin:
      '<svg class="p11-svg-ic" viewBox="0 0 56 56" fill="none">' +
        '<rect x="14" y="6" width="24" height="44" rx="5" fill="#0D264C" stroke="#013895" stroke-width="1.6"/>' +
        '<rect x="17" y="11" width="18" height="33" rx="2" fill="#F2F7FD"/>' +
        '<circle cx="26" cy="23" r="5" fill="#0A4BA8"/>' +
        '<path d="M19.5 34 C19.5 30 22 28.5 26 28.5 C30 28.5 32.5 30 32.5 34 Z" fill="#0A4BA8"/>' +
        '<g class="p11-anim-float">' +
          '<circle cx="40" cy="18" r="9.5" fill="#16A34A" stroke="#FFFFFF" stroke-width="2"/>' +
          '<circle cx="37.2" cy="17.5" r="1.4" fill="#FFFFFF"/><circle cx="42.8" cy="17.5" r="1.4" fill="#FFFFFF"/>' +
          '<path d="M36.5 21.5 Q40 24 43.5 21.5" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round"/>' +
        '</g>' +
      '</svg>',

    /* 2-2 查看待签收单：清单+放大镜聚焦 */
    list:
      '<svg class="p11-svg-ic" viewBox="0 0 56 56" fill="none">' +
        '<rect x="9" y="8" width="32" height="39" rx="4" fill="#FFFFFF" stroke="#013895" stroke-width="1.7"/>' +
        '<rect x="14" y="15" width="22" height="5" rx="2" fill="#EBF3FC"/>' +
        '<rect x="14" y="24" width="22" height="5" rx="2" fill="#EBF3FC"/>' +
        '<rect x="14" y="33" width="16" height="5" rx="2" fill="#FFF4DC"/>' +
        '<circle cx="17" cy="17.5" r="1.6" fill="#013895"/><circle cx="17" cy="26.5" r="1.6" fill="#013895"/><circle cx="17" cy="35.5" r="1.6" fill="#BE9748"/>' +
        '<g class="p11-anim-float">' +
          '<circle cx="39" cy="36" r="8.5" fill="#FFFFFF" stroke="#0A4BA8" stroke-width="2.2"/>' +
          '<line x1="45" y1="42" x2="50" y2="47" stroke="#BE9748" stroke-width="3" stroke-linecap="round"/>' +
        '</g>' +
      '</svg>',

    /* 2-3 逐箱扫码：箱码与激光扫描线 */
    scanbox:
      '<svg class="p11-svg-ic" viewBox="0 0 56 56" fill="none">' +
        '<rect x="12" y="12" width="32" height="32" rx="4" fill="#E4C193" stroke="#8C6233" stroke-width="1.6"/>' +
        '<rect x="18" y="18" width="20" height="20" rx="2.5" fill="#FFFFFF"/>' +
        '<g fill="#013895">' +
          '<rect x="21" y="21" width="5" height="5"/><rect x="30" y="21" width="5" height="5"/>' +
          '<rect x="21" y="30" width="5" height="5"/><rect x="30" y="30" width="2.4" height="2.4"/><rect x="33" y="33" width="2.4" height="2.4"/>' +
        '</g>' +
        '<path d="M8 16 V10 H14 M48 16 V10 H42 M8 40 V46 H14 M48 40 V46 H42" stroke="#013895" stroke-width="2.2" stroke-linecap="round"/>' +
        '<line class="p11-anim-scan" x1="10" y1="28" x2="46" y2="28" stroke="#16A34A" stroke-width="2.6" stroke-linecap="round"/>' +
      '</svg>',

    /* 2-4 异常留痕：手录数字码/扫瓶盖外码补救 */
    fallback:
      '<svg class="p11-svg-ic" viewBox="0 0 56 56" fill="none">' +
        '<rect x="9" y="12" width="26" height="32" rx="4" fill="#FFFFFF" stroke="#013895" stroke-width="1.7"/>' +
        '<rect x="14" y="18" width="16" height="7" rx="2" fill="#EBF3FC" stroke="#0A4BA8" stroke-width="1.2"/>' +
        '<line class="p11-anim-blink" x1="25" y1="19.8" x2="25" y2="23.2" stroke="#013895" stroke-width="1.8"/>' +
        '<g fill="#7C96B4">' +
          '<circle cx="16.5" cy="30.5" r="2"/><circle cx="22" cy="30.5" r="2"/><circle cx="27.5" cy="30.5" r="2"/>' +
          '<circle cx="16.5" cy="36.5" r="2"/><circle cx="22" cy="36.5" r="2"/><circle cx="27.5" cy="36.5" r="2"/>' +
        '</g>' +
        '<g class="p11-anim-pulse" style="transform-origin:41px 35px">' +
          '<circle cx="41" cy="35" r="9.5" fill="#0B4EB2" stroke="#FFFFFF" stroke-width="2"/>' +
          '<rect x="37" y="31" width="8" height="8" rx="1.2" fill="#FFFFFF"/>' +
          '<rect x="39" y="33" width="4" height="4" fill="#0B4EB2"/>' +
        '</g>' +
      '</svg>',

    /* 2-5 确认收货：绿勾上传回传云端 */
    confirm:
      '<svg class="p11-svg-ic" viewBox="0 0 56 56" fill="none">' +
        '<path d="M16 36 H41 C45.5 36 49 32.8 49 28.5 C49 24.5 46 21.3 42.2 21 C41 14.5 35.4 10 28.6 10 C21.2 10 15.2 15.6 14.7 22.8 C10.8 23.4 8 26.7 8 30.6 C8 33.7 11.4 36 16 36 Z" fill="#EBF3FC" stroke="#013895" stroke-width="1.7"/>' +
        '<g class="p11-anim-float">' +
          '<circle cx="28.5" cy="24" r="9.5" fill="#16A34A"/>' +
          '<path d="M24 24 L27.2 27.2 L33.5 20.8" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>' +
        '</g>' +
        '<path class="p11-anim-up" d="M28.5 48 V39 M24.5 42.5 L28.5 38.5 L32.5 42.5" stroke="#BE9748" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>' +
      '</svg>',

    /* 3-1 签收数据归集：多层数据库汇聚 */
    db:
      '<svg class="p11-svg-ic" viewBox="0 0 56 56" fill="none">' +
        '<ellipse cx="28" cy="16" rx="16" ry="6" fill="#0A4BA8"/>' +
        '<path d="M12 16 V26 C12 29.3 19.2 32 28 32 C36.8 32 44 29.3 44 26 V16" fill="#EBF3FC" stroke="#013895" stroke-width="1.7"/>' +
        '<path d="M12 26 V35 C12 38.3 19.2 41 28 41 C36.8 41 44 38.3 44 35 V26" fill="#DCE9FA" stroke="#013895" stroke-width="1.7"/>' +
        '<path d="M12 35 V43 C12 46.3 19.2 49 28 49 C36.8 49 44 46.3 44 43 V35" fill="#013895"/>' +
        '<g class="p11-anim-pulse" style="transform-origin:28px 16px">' +
          '<ellipse cx="28" cy="16" rx="11" ry="3.2" fill="#F0CE86" opacity=".9"/>' +
        '</g>' +
        '<circle cx="38" cy="43" r="2" fill="#4EE8B2"/>' +
      '</svg>',

    /* 3-2 窜货稽查：地图定位与雷达预警波 */
    alert:
      '<svg class="p11-svg-ic" viewBox="0 0 56 56" fill="none">' +
        '<circle class="p11-anim-radar" style="transform-origin:28px 34px" cx="28" cy="34" r="14" stroke="#DC2626" stroke-width="1.8" opacity=".55"/>' +
        '<ellipse cx="28" cy="44" rx="15" ry="4.5" fill="#013895" opacity=".12"/>' +
        '<path d="M28 9 C19.5 9 13 15.5 13 23.8 C13 34 28 45 28 45 C28 45 43 34 43 23.8 C43 15.5 36.5 9 28 9 Z" fill="#013895"/>' +
        '<circle cx="28" cy="23.5" r="7.5" fill="#FFFFFF"/>' +
        '<rect x="26.8" y="18.8" width="2.4" height="6" rx="1.2" fill="#DC2626"/>' +
        '<circle cx="28" cy="27.3" r="1.4" fill="#DC2626"/>' +
      '</svg>',

    /* 3-3 扫码营销：红包礼盒与漂浮金币 */
    promo:
      '<svg class="p11-svg-ic" viewBox="0 0 56 56" fill="none">' +
        '<rect x="11" y="23" width="34" height="24" rx="3.5" fill="#D9383A" stroke="#9B1C1E" stroke-width="1.5"/>' +
        '<rect x="9" y="18" width="38" height="7.5" rx="2.5" fill="#EF4444"/>' +
        '<rect x="25" y="18" width="6" height="29" fill="#F2CE82"/>' +
        '<g class="p11-anim-float">' +
          '<circle cx="28" cy="11" r="7.5" fill="#F2CE82" stroke="#BE9748" stroke-width="1.5"/>' +
          '<text x="28" y="14.5" text-anchor="middle" fill="#784C0C" font-size="10" font-weight="700" font-family="sans-serif">¥</text>' +
        '</g>' +
      '</svg>',

    /* 3-4 签收率统计：动态增长柱图与趋势线 */
    stats:
      '<svg class="p11-svg-ic" viewBox="0 0 56 56" fill="none">' +
        '<rect x="9" y="10" width="38" height="36" rx="4" fill="#FFFFFF" stroke="#013895" stroke-width="1.7"/>' +
        '<rect class="p11-anim-bar1" x="15" y="28" width="6" height="12" rx="1.5" fill="#8FB8E8"/>' +
        '<rect class="p11-anim-bar2" x="25" y="22" width="6" height="18" rx="1.5" fill="#0A4BA8"/>' +
        '<rect class="p11-anim-bar3" x="35" y="16" width="6" height="24" rx="1.5" fill="#BE9748"/>' +
        '<path d="M15 24 L26 18 L38 13" stroke="#013895" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<circle cx="38" cy="13" r="2.2" fill="#BE9748"/>' +
      '</svg>',

    /* 3-5 分级返利：阶梯奖台与闪耀勋章 */
    rebate:
      '<svg class="p11-svg-ic" viewBox="0 0 56 56" fill="none">' +
        '<rect x="9" y="34" width="12" height="13" rx="2" fill="#9BB5D4"/>' +
        '<rect x="22" y="26" width="12" height="21" rx="2" fill="#013895"/>' +
        '<rect x="35" y="30" width="12" height="17" rx="2" fill="#0A4BA8"/>' +
        '<g class="p11-anim-float">' +
          '<circle cx="28" cy="15" r="8.5" fill="#F2CE82" stroke="#BE9748" stroke-width="1.6"/>' +
          '<path d="M28 10.5 L29.4 13.4 L32.6 13.8 L30.3 16 L30.8 19.2 L28 17.6 L25.2 19.2 L25.7 16 L23.4 13.8 L26.6 13.4 Z" fill="#FFFFFF"/>' +
        '</g>' +
      '</svg>'
  };

  var P11_LANES = [
    {
      n: "01",
      name: "工厂仓库出库",
      role: "发货方",
      tag: "不扫码直发 · 省工时",
      theme: "lane-1",
      steps: [
        { icon: "order", t: "出库单建单", d: "同步 ERP / WMS 出库单，按经销商编码建单" },
        { icon: "fastout", t: "免扫码出库", d: "出库免逐箱扫码，按单整单发货省仓储工时" },
        { icon: "bind", t: "绑定经销商", d: "出库单与经销商一一绑定，作签收核对依据" },
        { icon: "ship", t: "随货直发", d: "整箱随车直发，产品身份码暂不落经销商" },
        { icon: "wait", t: "置待签收", d: "单据置为已发货未签收，等待经销商确认收货" }
      ]
    },
    {
      n: "02",
      name: "经销商收货签收",
      role: "收货方",
      tag: "微信小程序 · 确权属",
      theme: "lane-2",
      steps: [
        { icon: "wxlogin", t: "微信小程序登录", d: "收货员微信授权登录，自动绑定所属经销商" },
        { icon: "list", t: "查看待签收单", d: "自动列出本经销商全部待签收发货单列表" },
        { icon: "scanbox", t: "逐箱扫码", d: "逐箱扫描箱码并自动计入已签收数量" },
        { icon: "fallback", t: "异常留痕", d: "难扫膜包码支持手录数字码或扫瓶盖外码" },
        { icon: "confirm", t: "确认收货", d: "核对实收数量确认签收，数据实时回传平台" }
      ]
    },
    {
      n: "03",
      name: "平台数据应用",
      role: "追溯平台",
      tag: "稽查 · 营销 · 分级返利",
      theme: "lane-3",
      steps: [
        { icon: "db", t: "签收数据归集", d: "签收记录入库，成为产品流向权威数据源" },
        { icon: "alert", t: "窜货稽查", d: "扫码地与签收区域不符，自动触发窜货预警" },
        { icon: "promo", t: "扫码营销", d: "按签收归属匹配活动策略，防跨区套利领奖" },
        { icon: "stats", t: "签收率统计", d: "统计各经销商发货与签收量，核算月签收率" },
        { icon: "rebate", t: "分级返利", d: "按签收率分档定级，系统按比例自动核发返利" }
      ]
    }
  ];

  slides.push({
    page: 11,
    chapter: 2,
    layout: "three-lane-flow",
    title: "全链条追溯——从工厂发货到经销商签收业务流程",
    kicker: "三条协同泳道 · 十五个标准业务节点 · 发货方 / 收货方 / 平台全闭环",
    html:
      '<div class="p11">' +
      '<div class="p11-lanes">' +
      P11_LANES.map(function (lane, li) {
        return (
          '<section class="p11-lane ' + lane.theme + '" data-flow>' +
            '<aside class="p11-pillar" data-anim="fade" data-anim-i="' + li * 2 + '">' +
              '<div class="p11-p-top"><span class="p11-p-num">' + lane.n + '</span><span class="p11-p-role">' + lane.role + "</span></div>" +
              '<h3 class="p11-p-name">' + lane.name + "</h3>" +
              '<div class="p11-p-tag">' + lane.tag + "</div>" +
              (li < 2 ? '<div class="p11-p-down" aria-hidden="true"><span></span></div>' : "") +
            "</aside>" +
            '<div class="p11-track">' +
              lane.steps.map(function (st, si) {
                return (
                  '<article class="p11-card" data-fs="' + (si + 1) + '">' +
                    '<div class="p11-card-top">' +
                      '<span class="p11-ic">' + P11_ICONS[st.icon] + "</span>" +
                      '<div class="p11-meta">' +
                        '<span class="p11-step-no">STEP ' + (li + 1) + "." + (si + 1) + "</span>" +
                        '<h4 class="p11-t">' + st.t + "</h4>" +
                      "</div>" +
                    "</div>" +
                    '<p class="p11-d">' + st.d + "</p>" +
                  "</article>" +
                  (si < 4 ? '<span class="p11-chev" style="--ci:' + si + '" aria-hidden="true"><i></i></span>' : "")
                );
              }).join("") +
            "</div>" +
          "</section>"
        );
      }).join("") +
      "</div>" +
      '<div class="p11-summary" data-anim="fade">' +
        '<span class="p11-sum-badge">全链协同机制</span>' +
        '<p class="p11-sum-txt"><b>发货方不扫码直发</b>（零额外仓储工时）<i>→</i><b>收货方逐箱扫码签收</b>（锁定渠道权属）<i>→</i><b>平台归集数据</b>（驱动窜货稽查、精准营销与分级返利）</p>' +
      "</div>" +
      "</div>",
    css:
      "#s11 .p11{position:absolute;inset:0;display:flex;flex-direction:column;gap:14px}" +
      "#s11 .p11-lanes{position:relative;flex:1;min-height:0;display:flex;flex-direction:column;gap:16px;overflow:visible}" +
      /* 单条泳道：左侧角色柱 + 右侧 5 步卡片流 */
      "#s11 .p11-lane{position:relative;z-index:1;flex:1;min-height:0;display:flex;align-items:stretch;gap:16px;overflow:visible}" +
      "#s11 .p11-lane:has(.p11-card:hover){z-index:25}" +
      "#s11 .p11-pillar{position:relative;flex:0 0 202px;display:flex;flex-direction:column;justify-content:center;padding:16px 18px;border-radius:10px;color:#FFFFFF;box-shadow:0 10px 24px rgba(1,28,72,.12)}" +
      "#s11 .lane-1 .p11-pillar{background:linear-gradient(145deg,#013895,#0A4EB2);border-top:3px solid #E8C27A}" +
      "#s11 .lane-2 .p11-pillar{background:linear-gradient(145deg,#0B529E,#136CC4);border-top:3px solid #7DD3FC}" +
      "#s11 .lane-3 .p11-pillar{background:linear-gradient(145deg,#132847,#1E3B66);border-top:3px solid #E8C27A}" +
      "#s11 .p11-p-top{display:flex;align-items:center;justify-content:space-between;margin-bottom:8px}" +
      "#s11 .p11-p-num{font-family:var(--latin);font-size:26px;font-weight:700;line-height:1;color:#F0CE86;letter-spacing:.02em}" +
      "#s11 .p11-p-role{font-size:12px;font-weight:700;letter-spacing:.08em;color:rgba(255,255,255,.92);background:rgba(255,255,255,.15);padding:3px 9px;border-radius:99px}" +
      "#s11 .p11-p-name{margin:0;font-size:22px;font-weight:700;line-height:1.25;letter-spacing:.02em;color:#FFFFFF}" +
      "#s11 .p11-p-tag{margin-top:8px;font-size:13px;line-height:1.35;color:rgba(225,238,255,.86)}" +
      /* 泳道间垂直流向连接点 */
      "#s11 .p11-p-down{position:absolute;left:50%;bottom:-16px;width:2px;height:16px;background:var(--gold);transform:translateX(-50%);z-index:5}" +
      "#s11 .p11-p-down span{position:absolute;left:50%;bottom:-1px;width:0;height:0;border-left:5px solid transparent;border-right:5px solid transparent;border-top:6px solid var(--gold);transform:translateX(-50%)}" +
      /* 右侧 5 步流光轨道（允许悬停放大越界浮起） */
      "#s11 .p11-track{flex:1;min-width:0;display:flex;align-items:stretch;gap:8px;overflow:visible}" +
      "#s11 .p11-card{position:relative;z-index:1;flex:1;min-width:0;display:flex;flex-direction:column;justify-content:flex-start;padding:15px 14px 13px;background:#FFFFFF;border:1px solid var(--line);border-radius:10px;box-shadow:0 6px 18px rgba(19,43,71,.045);cursor:pointer;transform-origin:center center;transition:transform .32s cubic-bezier(.16,1,.3,1),box-shadow .32s var(--ease),border-color .25s var(--ease),opacity .26s var(--ease);will-change:transform}" +
      "#s11 .lane-1 .p11-card{transform-origin:50% 24%}" +
      "#s11 .lane-3 .p11-card{transform-origin:50% 76%}" +
      "#s11 .p11-card:first-of-type{transform-origin:16% 50%}" +
      "#s11 .p11-card:last-of-type{transform-origin:84% 50%}" +
      "#s11 .lane-1 .p11-card:first-of-type{transform-origin:16% 24%}" +
      "#s11 .lane-1 .p11-card:last-of-type{transform-origin:84% 24%}" +
      "#s11 .lane-3 .p11-card:first-of-type{transform-origin:16% 76%}" +
      "#s11 .lane-3 .p11-card:last-of-type{transform-origin:84% 76%}" +
      "#s11 .p11-card::before{content:'';position:absolute;left:0;top:0;width:0;height:3px;border-radius:10px 10px 0 0;background:linear-gradient(90deg,var(--navy),var(--gold));transition:width .52s var(--ease)}" +
      "#s11 .p11-card.is-on::before{width:100%}" +
      /* 悬停聚光放大效果 */
      "#s11 .p11-lanes:has(.p11-card:hover) .p11-card:not(:hover){opacity:.54}" +
      "#s11 .p11-card:hover{z-index:40;transform:scale(1.28);border-color:var(--gold);background:#FFFFFF;box-shadow:0 28px 64px rgba(1,32,84,.26),0 0 0 2.5px rgba(190,151,72,.35)}" +
      "#s11 .p11-card:hover::before{height:4px}" +
      "#s11 .p11-card-top{display:flex;align-items:center;gap:11px}" +
      "#s11 .p11-ic{flex:0 0 58px;width:58px;height:58px;border-radius:13px;display:grid;place-items:center;background:radial-gradient(120% 120% at 25% 18%,#FFFFFF 0%,#F2F6FC 85%,#E7EFF9 100%);border:1px solid rgba(1,56,149,.12);box-shadow:0 4px 12px rgba(1,40,104,.07);transition:transform .28s var(--ease),border-color .28s var(--ease)}" +
      "#s11 .p11-card:hover .p11-ic{transform:scale(1.06);border-color:rgba(190,151,72,.55)}" +
      "#s11 .p11-svg-ic{width:46px;height:46px;display:block;overflow:visible}" +
      "#s11 .p11-meta{min-width:0;display:flex;flex-direction:column;gap:3px}" +
      "#s11 .p11-step-no{font-family:var(--latin);font-size:12px;font-weight:700;letter-spacing:.12em;color:var(--gold)}" +
      "#s11 .p11-t{margin:0;font-size:22px;font-weight:700;color:var(--navy);line-height:1.22;white-space:nowrap;letter-spacing:.01em}" +
      "#s11 .p11-d{margin:12px 0 0;padding-top:11px;border-top:1px solid rgba(213,221,228,.68);font-size:16px;line-height:1.54;color:#283C52;letter-spacing:.01em;text-align:left}" +
      /* 步间流光箭头 */
      "#s11 .p11-chev{flex:0 0 14px;display:flex;align-items:center;justify-content:center}" +
      "#s11 .p11-chev i{width:8px;height:8px;border-top:2px solid var(--gold);border-right:2px solid var(--gold);transform:rotate(45deg);opacity:.85;animation:p11Chev 2.2s ease-in-out calc(var(--ci,0) * .26s) infinite}" +
      /* 底部总结条 */
      "#s11 .p11-summary{flex:0 0 46px;display:flex;align-items:center;gap:14px;padding:0 20px;background:#FFFFFF;border:1px solid var(--line);border-left:4px solid var(--gold);border-radius:6px;box-shadow:0 4px 14px rgba(19,43,71,.04)}" +
      "#s11 .p11-sum-badge{flex:0 0 auto;font-size:12.5px;font-weight:700;letter-spacing:.06em;color:#FFFFFF;background:var(--navy);padding:4px 12px;border-radius:99px}" +
      "#s11 .p11-sum-txt{margin:0;font-size:14.5px;color:#394C62;letter-spacing:.01em}" +
      "#s11 .p11-sum-txt b{color:var(--ink);font-weight:700}" +
      "#s11 .p11-sum-txt i{font-style:normal;color:var(--gold);font-weight:700;margin:0 10px}" +
      /* 15 枚图标专属微动效 */
      "@keyframes p11Spin{0%{transform:rotate(0deg)}100%{transform:rotate(360deg)}}" +
      "@keyframes p11Slide{0%,100%{transform:translateX(0)}50%{transform:translateX(3px)}}" +
      "@keyframes p11Bounce{0%,100%{transform:translateY(0)}50%{transform:translateY(-2px)}}" +
      "@keyframes p11Float{0%,100%{transform:translateY(0)}50%{transform:translateY(-3.5px)}}" +
      "@keyframes p11Scan{0%,100%{transform:translateY(-8px);opacity:.55}50%{transform:translateY(8px);opacity:1}}" +
      "@keyframes p11Pulse{0%,100%{transform:scale(.94);opacity:.78}50%{transform:scale(1.06);opacity:1}}" +
      "@keyframes p11Radar{0%{transform:scale(.68);opacity:.85}100%{transform:scale(1.18);opacity:0}}" +
      "@keyframes p11Clock{0%{transform:rotate(0deg)}100%{transform:rotate(360deg)}}" +
      "@keyframes p11Blink{0%,49%{opacity:1}50%,100%{opacity:.15}}" +
      "@keyframes p11Up{0%,100%{transform:translateY(2px);opacity:.5}50%{transform:translateY(-2px);opacity:1}}" +
      "@keyframes p11Bar{0%,100%{transform:scaleY(.82)}50%{transform:scaleY(1)}}" +
      "@keyframes p11Chev{0%,100%{opacity:.45;transform:rotate(45deg) translate(0,0)}50%{opacity:1;transform:rotate(45deg) translate(1.5px,-1.5px)}}" +
      "#s11 .p11-anim-spin{animation:p11Spin 7s linear infinite}" +
      "#s11 .p11-anim-slide{animation:p11Slide 1.8s ease-in-out infinite}" +
      "#s11 .p11-anim-bounce{animation:p11Bounce 1.5s ease-in-out infinite}" +
      "#s11 .p11-anim-float{animation:p11Float 2.4s ease-in-out infinite}" +
      "#s11 .p11-anim-scan{animation:p11Scan 2.0s ease-in-out infinite}" +
      "#s11 .p11-anim-pulse{animation:p11Pulse 2.2s ease-in-out infinite}" +
      "#s11 .p11-anim-radar{animation:p11Radar 2.2s ease-out infinite}" +
      "#s11 .p11-anim-clock{animation:p11Clock 6s linear infinite}" +
      "#s11 .p11-anim-blink{animation:p11Blink 1.1s steps(1) infinite}" +
      "#s11 .p11-anim-up{animation:p11Up 1.8s ease-in-out infinite}" +
      "#s11 .p11-anim-bar1{transform-box:fill-box;transform-origin:bottom;animation:p11Bar 2.1s ease-in-out infinite}" +
      "#s11 .p11-anim-bar2{transform-box:fill-box;transform-origin:bottom;animation:p11Bar 2.1s .3s ease-in-out infinite}" +
      "#s11 .p11-anim-bar3{transform-box:fill-box;transform-origin:bottom;animation:p11Bar 2.1s .6s ease-in-out infinite}" +
      "body.no-motion #s11 .p11-svg-ic *,body.no-motion #s11 .p11-chev i{animation:none!important}" +
      "@media (prefers-reduced-motion:reduce){#s11 .p11-svg-ic *,#s11 .p11-chev i{animation:none!important}}",
    motion: function (el, api) {
      if (api.reduced()) {
        revealAll(el);
        return null;
      }
      return window.Flow.run(el, { step: 340, flowGap: 720, tokenDuration: 700 });
    }
  });

  /* ============================================================
     P12 · 市场流通的稽查
     ============================================================ */

  var P12_SHOTS = [
    { file: "image58.jpeg", label: "查询助手 · 扫码入口" },
    { file: "image59.jpeg", label: "防伪查询 · 防伪信息" },
    { file: "image60.jpeg", label: "防伪查询 · 生产与物流信息" },
    { file: "image61.jpeg", label: "防窜信息 · 区域归属" },
    { file: "image62.jpeg", label: "物流信息 · 流通轨迹" }
  ];

  slides.push({
    page: 12,
    chapter: 2,
    layout: "inspection-shots",
    title: "市场流通的稽查",
    kicker: "按管理区域权限扫码查询 · 越区流通可获系统提示并追溯所属区域",
    html:
      '<div class="p12">' +
      '<div class="p12-shots">' +
      P12_SHOTS.map(function (shot, i) {
        return (
          '<figure class="p12-shot" data-anim="rise" data-anim-i="' + i + '"' +
          ' data-zoom data-zoom-label="' + shot.label + '" role="button" tabindex="0"' +
          ' aria-label="放大查看：' + shot.label + '">' +
          '<img src="assets/media/' + shot.file + '" alt="' + shot.label + '">' +
          "</figure>"
        );
      }).join("") +
      "</div>" +
      '<div class="p12-band">' +
      '<div class="p12-band-in">' +
      '<div class="p12-band-top">' +
      '<div class="eyebrow">FIELD INSPECTION</div>' +
      '<span class="p12-hint">点击任一界面，放大查看</span>' +
      "</div>" +
      '<p class="p12-text" data-anim="fade">' +
      "市场管理人员，根据自己的管理区域权限，可以通过APP或微信小程序扫描袋/盒/碗码（外码或内码）、箱码获取该产品的在自己管理区域的流通信息。如果该产品不属于自己管理区域流通的产品，可以得到系统提示（与管理权限的设置有关），进一步进行该产品所属区域的信息查询。" +
      "</p>" +
      "</div>" +
      "</div>" +
      "</div>",
    css:
      "#s12 .p12{position:absolute;inset:0}" +
      "#s12 .p12-shots{position:absolute;left:0;top:0;width:1732px;height:470px;display:flex;align-items:flex-start;justify-content:space-between}" +
      "#s12 .p12-shot{position:relative;flex:0 0 auto;margin:0;height:470px;border-radius:12px;overflow:hidden;border:1px solid var(--line);background:var(--white);box-shadow:0 16px 34px rgba(19,43,71,.13);cursor:zoom-in;transition:border-color .3s var(--ease),box-shadow .3s var(--ease)}" +
      "#s12 .p12-shot img{display:block;height:470px;width:auto;transition:transform .5s var(--ease-out)}" +
      "#s12 .p12-shot:hover,#s12 .p12-shot:focus-visible{border-color:var(--gold);box-shadow:0 26px 50px rgba(19,43,71,.22);outline:none}" +
      "#s12 .p12-shot:hover img,#s12 .p12-shot:focus-visible img{transform:scale(1.028)}" +
      "#s12 .p12-shot::after{content:'放大';position:absolute;right:10px;bottom:10px;z-index:2;padding:4px 10px;border-radius:999px;background:rgba(9,24,42,.82);color:#FCFAF4;font-size:12.5px;letter-spacing:.1em;opacity:0;transform:translateY(5px);transition:opacity .26s var(--ease),transform .26s var(--ease);pointer-events:none}" +
      "#s12 .p12-shot:hover::after,#s12 .p12-shot:focus-visible::after{opacity:1;transform:none}" +
      "#s12 .p12-band{position:absolute;left:0;right:0;bottom:0;height:168px;background:#F1F4F6;border-left:3px solid var(--gold);display:flex;align-items:center;padding:0 36px}" +
      "#s12 .p12-band-in{display:flex;flex-direction:column;gap:10px;width:100%}" +
      "#s12 .p12-band-top{display:flex;align-items:baseline;justify-content:space-between}" +
      "#s12 .p12-band .eyebrow{font-size:13px;color:var(--gold);letter-spacing:.34em}" +
      "#s12 .p12-hint{font-size:12.5px;letter-spacing:.08em;color:var(--muted)}" +
      "#s12 .p12-text{margin:0;font-size:20px;line-height:1.9;color:var(--ink);letter-spacing:.01em}"
  });
})();
