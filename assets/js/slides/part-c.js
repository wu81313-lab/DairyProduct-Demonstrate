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

  

  /* ============================================================
     P11 · 全链条追溯——从工厂发货到经销商签收业务流程
     三条差异化架构泳道 + 15 枚语义精准微动效矢量图标 + 步间流光箭头
     ============================================================ */

  var P11_ICONS = {
    /* 1-1 追溯出库 · PDA：工业手持 PDA 扫码终端 */
    pda:
      '<svg class="p11-svg-ic" viewBox="0 0 56 56" fill="none">' +
        '<rect x="15" y="6" width="24" height="44" rx="5" fill="#0D264C" stroke="#013895" stroke-width="1.7"/>' +
        '<rect x="18.5" y="11" width="17" height="18" rx="2" fill="#EBF4FD"/>' +
        '<line class="p11-anim-scan" x1="19.5" y1="20" x2="34.5" y2="20" stroke="#16A34A" stroke-width="2.2" stroke-linecap="round"/>' +
        '<g fill="#7FA2C8">' +
          '<rect x="19" y="33" width="4" height="3" rx="1"/><rect x="25" y="33" width="4" height="3" rx="1"/><rect x="31" y="33" width="4" height="3" rx="1"/>' +
          '<rect x="19" y="39" width="4" height="3" rx="1"/><rect x="25" y="39" width="4" height="3" rx="1"/><rect x="31" y="39" width="4" height="3" rx="1"/>' +
        '</g>' +
        '<path class="p11-anim-pulse" style="transform-origin:43px 16px" d="M40 12 Q46 16 40 20 M43 9 Q51 16 43 23" stroke="#BE9748" stroke-width="2" stroke-linecap="round"/>' +
      '</svg>',

    /* 1-2 选择出库单：单据与同步选择 */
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

    /* 1-3 扫码出库：多级垛/托/箱码扫描 */
    scanmulti:
      '<svg class="p11-svg-ic" viewBox="0 0 56 56" fill="none">' +
        '<rect x="8" y="27" width="18" height="16" rx="2.5" fill="#DCE9FA" stroke="#013895" stroke-width="1.6"/>' +
        '<rect x="28" y="27" width="18" height="16" rx="2.5" fill="#E9C79B" stroke="#8C6233" stroke-width="1.5"/>' +
        '<rect x="18" y="12" width="18" height="15" rx="2.5" fill="#FFFFFF" stroke="#013895" stroke-width="1.6"/>' +
        '<rect x="22" y="15.5" width="4" height="4" fill="#013895"/><rect x="28" y="15.5" width="4" height="4" fill="#013895"/>' +
        '<rect x="22" y="21" width="4" height="3" fill="#BE9748"/>' +
        '<rect x="6" y="44" width="44" height="4" rx="1.5" fill="#013895"/>' +
        '<line class="p11-anim-scan" x1="12" y1="24" x2="44" y2="24" stroke="#16A34A" stroke-width="2.4" stroke-linecap="round"/>' +
      '</svg>',

    /* 1-4 确认数量并提交出库：数量核验与绿勾提交 */
    confirmout:
      '<svg class="p11-svg-ic" viewBox="0 0 56 56" fill="none">' +
        '<rect x="9" y="10" width="32" height="36" rx="4" fill="#FFFFFF" stroke="#013895" stroke-width="1.7"/>' +
        '<rect x="14" y="17" width="15" height="3" rx="1.5" fill="#013895"/>' +
        '<rect x="14" y="24" width="21" height="2.6" rx="1.3" fill="#9BB3CE"/>' +
        '<rect x="14" y="31" width="14" height="2.6" rx="1.3" fill="#9BB3CE"/>' +
        '<g class="p11-anim-float">' +
          '<circle cx="40" cy="38" r="10.5" fill="#16A34A" stroke="#FFFFFF" stroke-width="2"/>' +
          '<path d="M35.5 38 L38.6 41.2 L44.8 34.8" stroke="#FFFFFF" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>' +
        '</g>' +
      '</svg>',

    /* 1-5 库内关联重组：节点解绑与散箱组托重组 */
    regroup:
      '<svg class="p11-svg-ic" viewBox="0 0 56 56" fill="none">' +
        '<g stroke="#8AA8CC" stroke-width="1.8" stroke-dasharray="3 2">' +
          '<line x1="28" y1="28" x2="14" y2="14"/><line x1="28" y1="28" x2="42" y2="14"/>' +
          '<line x1="28" y1="28" x2="14" y2="42"/><line x1="28" y1="28" x2="42" y2="42"/>' +
        '</g>' +
        '<circle cx="14" cy="14" r="5" fill="#FFFFFF" stroke="#013895" stroke-width="1.8"/>' +
        '<circle cx="42" cy="14" r="5" fill="#FFFFFF" stroke="#0A4BA8" stroke-width="1.8"/>' +
        '<circle cx="14" cy="42" r="5" fill="#FFFFFF" stroke="#0A4BA8" stroke-width="1.8"/>' +
        '<circle cx="42" cy="42" r="5" fill="#FFF4DC" stroke="#BE9748" stroke-width="1.8"/>' +
        '<g class="p11-anim-pulse" style="transform-origin:28px 28px">' +
          '<circle cx="28" cy="28" r="8.5" fill="#013895" stroke="#FFFFFF" stroke-width="2"/>' +
          '<path d="M24.5 28 H31.5 M28 24.5 V31.5" stroke="#F0CE86" stroke-width="2.2" stroke-linecap="round"/>' +
        '</g>' +
      '</svg>',

    /* 2-1 创建送货单：小程序送达签到建单 */
    createdeliv:
      '<svg class="p11-svg-ic" viewBox="0 0 56 56" fill="none">' +
        '<rect x="9" y="10" width="38" height="30" rx="4" fill="#FFFFFF" stroke="#013895" stroke-width="1.8"/>' +
        '<path d="M21 40 L17 48 M35 40 L39 48 M28 40 V47" stroke="#013895" stroke-width="1.8" stroke-linecap="round"/>' +
        '<path d="M15 31 L23 22 L30 27 L40 17" stroke="#0A4BA8" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<circle cx="15" cy="31" r="2.6" fill="#013895"/><circle cx="23" cy="22" r="2.6" fill="#BE9748"/>' +
        '<circle cx="30" cy="27" r="2.6" fill="#013895"/>' +
        '<g class="p11-anim-pulse" style="transform-origin:40px 17px">' +
          '<circle cx="40" cy="17" r="3.6" fill="#BE9748"/>' +
        '</g>' +
      '</svg>',

    /* 2-2 选择收货终端：门店与收货对象选定 */
    selectstore:
      '<svg class="p11-svg-ic" viewBox="0 0 56 56" fill="none">' +
        '<path d="M10 21 L14 11 H42 L46 21 Z" fill="#0A4BA8"/>' +
        '<rect x="12" y="21" width="32" height="24" rx="2.5" fill="#FFFFFF" stroke="#013895" stroke-width="1.7"/>' +
        '<rect x="23" y="30" width="10" height="15" rx="1.5" fill="#EBF3FC" stroke="#013895" stroke-width="1.4"/>' +
        '<g class="p11-anim-float">' +
          '<circle cx="42" cy="14" r="8" fill="#BE9748" stroke="#FFFFFF" stroke-width="2"/>' +
          '<path d="M38.8 14 L41.1 16.3 L45.4 11.8" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>' +
        '</g>' +
      '</svg>',

    /* 2-3 选择出库产品：扫外箱码识别乳品 */
    selectprod:
      '<svg class="p11-svg-ic" viewBox="0 0 56 56" fill="none">' +
        '<rect x="22" y="8" width="12" height="6" rx="2" fill="#013895"/>' +
        '<path d="M23 14 H33 L37 22 V43 C37 46 35 48 32 48 H24 C21 48 19 46 19 43 V22 Z" fill="#FFFFFF" stroke="#013895" stroke-width="1.8"/>' +
        '<rect x="19" y="27" width="18" height="10" fill="#EBF3FC"/>' +
        '<rect x="24" y="29" width="8" height="6" rx="1" fill="#0A4BA8"/>' +
        '<path d="M11 20 V14 H17 M45 20 V14 H39 M11 38 V44 H17 M45 38 V44 H39" stroke="#BE9748" stroke-width="2" stroke-linecap="round"/>' +
        '<line class="p11-anim-scan" x1="13" y1="30" x2="43" y2="30" stroke="#16A34A" stroke-width="2.2" stroke-linecap="round"/>' +
      '</svg>',

    /* 2-4 输入发货信息：小程序表单录入 */
    shipinfo:
      '<svg class="p11-svg-ic" viewBox="0 0 56 56" fill="none">' +
        '<rect x="14" y="6" width="28" height="44" rx="5" fill="#0D264C" stroke="#013895" stroke-width="1.6"/>' +
        '<rect x="17" y="11" width="22" height="33" rx="2" fill="#FFFFFF"/>' +
        '<rect x="20" y="15" width="16" height="5" rx="1.5" fill="#EBF3FC" stroke="#0A4BA8" stroke-width="1"/>' +
        '<line class="p11-anim-blink" x1="31" y1="16.4" x2="31" y2="18.8" stroke="#013895" stroke-width="1.6"/>' +
        '<rect x="20" y="23" width="16" height="3.5" rx="1.2" fill="#DCE9FA"/>' +
        '<rect x="20" y="29" width="12" height="3.5" rx="1.2" fill="#DCE9FA"/>' +
        '<rect x="20" y="36" width="16" height="5" rx="2" fill="#013895"/>' +
      '</svg>',

    /* 2-5 单箱扫码：单箱扫码计数 +1 */
    boxscan:
      '<svg class="p11-svg-ic" viewBox="0 0 56 56" fill="none">' +
        '<rect x="10" y="14" width="30" height="30" rx="4" fill="#E4C193" stroke="#8C6233" stroke-width="1.6"/>' +
        '<rect x="16" y="20" width="18" height="18" rx="2" fill="#FFFFFF"/>' +
        '<g fill="#013895">' +
          '<rect x="18.5" y="22.5" width="4.5" height="4.5"/><rect x="26.5" y="22.5" width="4.5" height="4.5"/>' +
          '<rect x="18.5" y="30.5" width="4.5" height="4.5"/><rect x="27" y="31" width="3.5" height="3.5"/>' +
        '</g>' +
        '<line class="p11-anim-scan" x1="8" y1="29" x2="42" y2="29" stroke="#16A34A" stroke-width="2.4" stroke-linecap="round"/>' +
        '<g class="p11-anim-float">' +
          '<circle cx="43" cy="14" r="9.5" fill="#013895" stroke="#FFFFFF" stroke-width="2"/>' +
          '<text x="43" y="17.6" text-anchor="middle" fill="#F0CE86" font-size="10.5" font-weight="700" font-family="sans-serif">+1</text>' +
        '</g>' +
      '</svg>',

    /* 3-1 未送达（出库记录）：待送达出库单列表 */
    undelivered:
      '<svg class="p11-svg-ic" viewBox="0 0 56 56" fill="none">' +
        '<rect x="9" y="8" width="30" height="38" rx="4" fill="#FFFFFF" stroke="#013895" stroke-width="1.7"/>' +
        '<rect x="14" y="15" width="20" height="4.5" rx="1.8" fill="#EBF3FC"/>' +
        '<rect x="14" y="23" width="20" height="4.5" rx="1.8" fill="#EBF3FC"/>' +
        '<rect x="14" y="31" width="14" height="4.5" rx="1.8" fill="#FFF4DC"/>' +
        '<circle cx="40" cy="38" r="9.5" fill="#FFF8E8" stroke="#BE9748" stroke-width="2"/>' +
        '<line x1="40" y1="38" x2="40" y2="33" stroke="#013895" stroke-width="2" stroke-linecap="round"/>' +
        '<line class="p11-anim-clock" style="transform-origin:40px 38px" x1="40" y1="38" x2="44.5" y2="38" stroke="#BE9748" stroke-width="2" stroke-linecap="round"/>' +
      '</svg>',

    /* 3-2 送达 · 弹「签收码」：手机弹出签收二维码 */
    signcode:
      '<svg class="p11-svg-ic" viewBox="0 0 56 56" fill="none">' +
        '<rect x="14" y="6" width="28" height="44" rx="5" fill="#0D264C" stroke="#013895" stroke-width="1.6"/>' +
        '<rect x="17" y="11" width="22" height="33" rx="2" fill="#F2F7FD"/>' +
        '<g class="p11-anim-pulse" style="transform-origin:28px 27px">' +
          '<rect x="20" y="18" width="16" height="16" rx="2.5" fill="#FFFFFF" stroke="#BE9748" stroke-width="1.6"/>' +
          '<rect x="22.5" y="20.5" width="4" height="4" fill="#013895"/><rect x="29.5" y="20.5" width="4" height="4" fill="#013895"/>' +
          '<rect x="22.5" y="27.5" width="4" height="4" fill="#013895"/><rect x="29.5" y="27.5" width="4" height="4" fill="#BE9748"/>' +
        '</g>' +
        '<rect x="22" y="38" width="12" height="2.6" rx="1.3" fill="#013895"/>' +
      '</svg>',

    /* 3-3 已送达（待签收）：待签收可重调签收码 */
    waitverify:
      '<svg class="p11-svg-ic" viewBox="0 0 56 56" fill="none">' +
        '<circle cx="24" cy="18" r="6.5" fill="#0A4BA8"/>' +
        '<path d="M12 42 C12 33 17 29 24 29 C31 29 36 33 36 42 Z" fill="#013895"/>' +
        '<g class="p11-anim-float">' +
          '<rect x="31" y="22" width="17" height="17" rx="3.5" fill="#FFF8E8" stroke="#BE9748" stroke-width="1.8"/>' +
          '<rect x="34.5" y="25.5" width="3.5" height="3.5" fill="#013895"/><rect x="41" y="25.5" width="3.5" height="3.5" fill="#013895"/>' +
          '<rect x="34.5" y="32" width="3.5" height="3.5" fill="#013895"/><rect x="41" y="32" width="3.5" height="3.5" fill="#BE9748"/>' +
        '</g>' +
      '</svg>',

    /* 3-4 终端签收查验：门店终端扫码查验收货 */
    termcheck:
      '<svg class="p11-svg-ic" viewBox="0 0 56 56" fill="none">' +
        '<path d="M11 19 V11 H19 M45 19 V11 H37 M11 37 V45 H19 M45 37 V45 H37" stroke="#013895" stroke-width="2.3" stroke-linecap="round"/>' +
        '<rect x="18" y="18" width="20" height="20" rx="3" fill="#FFFFFF" stroke="#9BB3CE" stroke-width="1.4"/>' +
        '<rect x="21" y="21" width="5" height="5" fill="#013895"/><rect x="30" y="21" width="5" height="5" fill="#013895"/>' +
        '<rect x="21" y="30" width="5" height="5" fill="#013895"/><rect x="30" y="30" width="5" height="5" fill="#BE9748"/>' +
        '<line class="p11-anim-scan" x1="12" y1="28" x2="44" y2="28" stroke="#16A34A" stroke-width="2.6" stroke-linecap="round"/>' +
      '</svg>',

    /* 3-5 已签收 · 签收记录：签收闭环与状态留档 */
    signedrec:
      '<svg class="p11-svg-ic" viewBox="0 0 56 56" fill="none">' +
        '<rect x="9" y="10" width="32" height="36" rx="4" fill="#FFFFFF" stroke="#013895" stroke-width="1.7"/>' +
        '<rect x="14" y="17" width="16" height="3" rx="1.5" fill="#013895"/>' +
        '<rect x="14" y="24" width="20" height="2.6" rx="1.3" fill="#8AA8CC"/>' +
        '<rect x="14" y="31" width="14" height="2.6" rx="1.3" fill="#8AA8CC"/>' +
        '<g class="p11-anim-float">' +
          '<circle cx="40" cy="37" r="10.5" fill="#16A34A" stroke="#FFFFFF" stroke-width="2"/>' +
          '<path d="M35.5 37 L38.6 40.2 L44.8 33.8" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>' +
        '</g>' +
      '</svg>'
  };

  var P11_LANES = [
    {
      n: "01",
      name: "工厂仓库出库",
      role: "发货方",
      tag: "PDA 扫码发货",
      theme: "lane-1",
      steps: [
        { icon: "pda", t: "追溯出库 · PDA", d: "工厂仓库 PDA 进入「追溯出库」，可选扫码出库 / 单据出库" },
        { icon: "order", t: "选择出库单", d: "下载并选择出库单，按运单号 / 客户编码 / 客户名称定位" },
        { icon: "scanmulti", t: "扫码出库", d: "按垛 / 托 / 箱 / 层 / 袋逐级扫码；支持虚拟托盘码、实物托盘、箱码、单品码出库" },
        { icon: "confirmout", t: "确认数量并提交出库", d: "扫码移除错扫码，确认扫码数量；提交或提交并出库，扣减库存" },
        { icon: "regroup", t: "库内关联重组", d: "关联解除 → 追加关联 / 散箱组托 / 合并托盘（库内作业，按需执行）" }
      ]
    },
    {
      n: "02",
      name: "经销商发货",
      role: "发货方",
      tag: "小程序创建送货单",
      theme: "lane-2",
      steps: [
        { icon: "createdeliv", t: "创建送货单", d: "点击「送达签到」创建送货单；仓库内扫码建待签收单，或卸货时创建" },
        { icon: "selectstore", t: "选择收货终端", d: "从终端列表中选择本次收货门店，确定送达对象" },
        { icon: "selectprod", t: "选择出库产品", d: "可点「识别产品」扫外箱码选定，也可在列表选择或手工输入" },
        { icon: "shipinfo", t: "输入发货信息", d: "手填箱数、数量、赠品类型、批次号" },
        { icon: "boxscan", t: "单箱扫码", d: "每次扫码成功「扫码箱数」+1；一个出库单每个码只能扫一次" }
      ]
    },
    {
      n: "03",
      name: "单据流转与终端签收",
      role: "收货方",
      tag: "门店终端",
      theme: "lane-3",
      steps: [
        { icon: "undelivered", t: "未送达（出库记录）", d: "经销商在「出库记录」中查看未送达的单据" },
        { icon: "signcode", t: "送达 · 弹「签收码」", d: "选择未送达单据点「送达」，弹出签收码，终端扫码签收确认" },
        { icon: "waitverify", t: "已送达（待签收）", d: "已送达终端但未签收，可在此状态下再调出「签收码」给终端扫码" },
        { icon: "termcheck", t: "终端签收查验", d: "终端在「签收查验」中扫送货人员单据签收码，进行收货" },
        { icon: "signedrec", t: "已签收 · 签收记录", d: "核对单据无误后点击「签收」；主页「签收记录」查看签收单状态" }
      ]
    }
  ];

  slides.push({
    page: 10,
    chapter: 2,
    layout: "three-lane-flow",
    title: "全链条追溯——从工厂发货到经销商签收业务流程",
    kicker: "三条协同泳道 · 十五个标准业务节点 · 工厂PDA扫码出库 / 经销商小程序发货 / 门店终端签收闭环",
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
        '<p class="p11-sum-txt"><b>工厂仓库 PDA 扫码出库</b>（多级码出库与库内关联重组）<i>→</i><b>经销商小程序建单发货</b>（选终端、选品与单箱扫码）<i>→</i><b>单据流转与终端签收</b>（弹出签收码扫码查验收货闭环）</p>' +
      "</div>" +
      "</div>",
    css:
      "#s10 .p11{position:absolute;inset:0;display:flex;flex-direction:column;gap:14px}" +
      "#s10 .p11-lanes{position:relative;flex:1;min-height:0;display:flex;flex-direction:column;gap:16px;overflow:visible}" +
      /* 单条泳道：左侧角色柱 + 右侧 5 步卡片流 */
      "#s10 .p11-lane{position:relative;z-index:1;flex:1;min-height:0;display:flex;align-items:stretch;gap:16px;overflow:visible}" +
      "#s10 .p11-lane:has(.p11-card:hover){z-index:25}" +
      "#s10 .p11-pillar{position:relative;flex:0 0 202px;display:flex;flex-direction:column;justify-content:center;padding:16px 18px;border-radius:10px;color:#FFFFFF;box-shadow:0 10px 24px rgba(1,28,72,.12)}" +
      "#s10 .lane-1 .p11-pillar{background:linear-gradient(145deg,#013895,#0A4EB2);border-top:3px solid #E8C27A}" +
      "#s10 .lane-2 .p11-pillar{background:linear-gradient(145deg,#0B529E,#136CC4);border-top:3px solid #7DD3FC}" +
      "#s10 .lane-3 .p11-pillar{background:linear-gradient(145deg,#132847,#1E3B66);border-top:3px solid #E8C27A}" +
      "#s10 .p11-p-top{display:flex;align-items:center;justify-content:space-between;margin-bottom:8px}" +
      "#s10 .p11-p-num{font-family:var(--latin);font-size:26px;font-weight:700;line-height:1;color:#F0CE86;letter-spacing:.02em}" +
      "#s10 .p11-p-role{font-size:12px;font-weight:700;letter-spacing:.08em;color:rgba(255,255,255,.92);background:rgba(255,255,255,.15);padding:3px 9px;border-radius:99px}" +
      "#s10 .p11-p-name{margin:0;font-size:22px;font-weight:700;line-height:1.25;letter-spacing:.02em;color:#FFFFFF}" +
      "#s10 .p11-p-tag{margin-top:8px;font-size:13px;line-height:1.35;color:rgba(225,238,255,.86)}" +
      /* 泳道间垂直流向连接点 */
      "#s10 .p11-p-down{position:absolute;left:50%;bottom:-16px;width:2px;height:16px;background:var(--gold);transform:translateX(-50%);z-index:5}" +
      "#s10 .p11-p-down span{position:absolute;left:50%;bottom:-1px;width:0;height:0;border-left:5px solid transparent;border-right:5px solid transparent;border-top:6px solid var(--gold);transform:translateX(-50%)}" +
      /* 右侧 5 步流光轨道（允许悬停放大越界浮起） */
      "#s10 .p11-track{flex:1;min-width:0;display:flex;align-items:stretch;gap:8px;overflow:visible}" +
      "#s10 .p11-card{position:relative;z-index:1;flex:1;min-width:0;display:flex;flex-direction:column;justify-content:flex-start;padding:15px 14px 13px;background:#FFFFFF;border:1px solid var(--line);border-radius:10px;box-shadow:0 6px 18px rgba(19,43,71,.045);cursor:pointer;transform-origin:center center;transition:transform .32s cubic-bezier(.16,1,.3,1),box-shadow .32s var(--ease),border-color .25s var(--ease),opacity .26s var(--ease);will-change:transform}" +
      "#s10 .lane-1 .p11-card{transform-origin:50% 24%}" +
      "#s10 .lane-3 .p11-card{transform-origin:50% 76%}" +
      "#s10 .p11-card:first-of-type{transform-origin:16% 50%}" +
      "#s10 .p11-card:last-of-type{transform-origin:84% 50%}" +
      "#s10 .lane-1 .p11-card:first-of-type{transform-origin:16% 24%}" +
      "#s10 .lane-1 .p11-card:last-of-type{transform-origin:84% 24%}" +
      "#s10 .lane-3 .p11-card:first-of-type{transform-origin:16% 76%}" +
      "#s10 .lane-3 .p11-card:last-of-type{transform-origin:84% 76%}" +
      "#s10 .p11-card::before{content:'';position:absolute;left:0;top:0;width:0;height:3px;border-radius:10px 10px 0 0;background:linear-gradient(90deg,var(--navy),var(--gold));transition:width .52s var(--ease)}" +
      "#s10 .p11-card.is-on::before{width:100%}" +
      /* 悬停聚光放大效果 */
      "#s10 .p11-lanes:has(.p11-card:hover) .p11-card:not(:hover){opacity:.54}" +
      "#s10 .p11-card:hover{z-index:40;transform:scale(1.28);border-color:var(--gold);background:#FFFFFF;box-shadow:0 28px 64px rgba(1,32,84,.26),0 0 0 2.5px rgba(190,151,72,.35)}" +
      "#s10 .p11-card:hover::before{height:4px}" +
      "#s10 .p11-card-top{display:flex;align-items:center;gap:11px}" +
      "#s10 .p11-ic{flex:0 0 54px;width:54px;height:54px;border-radius:12px;display:grid;place-items:center;background:radial-gradient(120% 120% at 25% 18%,#FFFFFF 0%,#F2F6FC 85%,#E7EFF9 100%);border:1px solid rgba(1,56,149,.12);box-shadow:0 4px 12px rgba(1,40,104,.07);transition:transform .28s var(--ease),border-color .28s var(--ease)}" +
      "#s10 .p11-card:hover .p11-ic{transform:scale(1.06);border-color:rgba(190,151,72,.55)}" +
      "#s10 .p11-svg-ic{width:44px;height:44px;display:block;overflow:visible}" +
      "#s10 .p11-meta{min-width:0;display:flex;flex-direction:column;gap:2px}" +
      "#s10 .p11-step-no{font-family:var(--latin);font-size:11.5px;font-weight:700;letter-spacing:.12em;color:var(--gold)}" +
      "#s10 .p11-t{margin:0;font-size:18.5px;font-weight:700;color:var(--navy);line-height:1.24;letter-spacing:0}" +
      "#s10 .p11-d{margin:10px 0 0;padding-top:9px;border-top:1px solid rgba(213,221,228,.68);font-size:14.5px;line-height:1.5;color:#283C52;letter-spacing:.005em;text-align:left}" +
      /* 步间流光箭头 */
      "#s10 .p11-chev{flex:0 0 14px;display:flex;align-items:center;justify-content:center}" +
      "#s10 .p11-chev i{width:8px;height:8px;border-top:2px solid var(--gold);border-right:2px solid var(--gold);transform:rotate(45deg);opacity:.85;animation:p11Chev 2.2s ease-in-out calc(var(--ci,0) * .26s) infinite}" +
      /* 底部总结条 */
      "#s10 .p11-summary{flex:0 0 46px;display:flex;align-items:center;gap:14px;padding:0 20px;background:#FFFFFF;border:1px solid var(--line);border-left:4px solid var(--gold);border-radius:6px;box-shadow:0 4px 14px rgba(19,43,71,.04)}" +
      "#s10 .p11-sum-badge{flex:0 0 auto;font-size:12.5px;font-weight:700;letter-spacing:.06em;color:#FFFFFF;background:var(--navy);padding:4px 12px;border-radius:99px}" +
      "#s10 .p11-sum-txt{margin:0;font-size:14.5px;color:#394C62;letter-spacing:.01em}" +
      "#s10 .p11-sum-txt b{color:var(--ink);font-weight:700}" +
      "#s10 .p11-sum-txt i{font-style:normal;color:var(--gold);font-weight:700;margin:0 10px}" +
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
      "#s10 .p11-anim-spin{animation:p11Spin 7s linear infinite}" +
      "#s10 .p11-anim-slide{animation:p11Slide 1.8s ease-in-out infinite}" +
      "#s10 .p11-anim-bounce{animation:p11Bounce 1.5s ease-in-out infinite}" +
      "#s10 .p11-anim-float{animation:p11Float 2.4s ease-in-out infinite}" +
      "#s10 .p11-anim-scan{animation:p11Scan 2.0s ease-in-out infinite}" +
      "#s10 .p11-anim-pulse{animation:p11Pulse 2.2s ease-in-out infinite}" +
      "#s10 .p11-anim-radar{animation:p11Radar 2.2s ease-out infinite}" +
      "#s10 .p11-anim-clock{animation:p11Clock 6s linear infinite}" +
      "#s10 .p11-anim-blink{animation:p11Blink 1.1s steps(1) infinite}" +
      "#s10 .p11-anim-up{animation:p11Up 1.8s ease-in-out infinite}" +
      "#s10 .p11-anim-bar1{transform-box:fill-box;transform-origin:bottom;animation:p11Bar 2.1s ease-in-out infinite}" +
      "#s10 .p11-anim-bar2{transform-box:fill-box;transform-origin:bottom;animation:p11Bar 2.1s .3s ease-in-out infinite}" +
      "#s10 .p11-anim-bar3{transform-box:fill-box;transform-origin:bottom;animation:p11Bar 2.1s .6s ease-in-out infinite}" +
      "body.no-motion #s10 .p11-svg-ic *,body.no-motion #s10 .p11-chev i{animation:none!important}" +
      "@media (prefers-reduced-motion:reduce){#s10 .p11-svg-ic *,#s10 .p11-chev i{animation:none!important}}",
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
    page: 11,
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
      "#s11 .p12{position:absolute;inset:0}" +
      "#s11 .p12-shots{position:absolute;left:0;top:0;width:1732px;height:470px;display:flex;align-items:flex-start;justify-content:space-between}" +
      "#s11 .p12-shot{position:relative;flex:0 0 auto;margin:0;height:470px;border-radius:12px;overflow:hidden;border:1px solid var(--line);background:var(--white);box-shadow:0 16px 34px rgba(19,43,71,.13);cursor:zoom-in;transition:border-color .3s var(--ease),box-shadow .3s var(--ease)}" +
      "#s11 .p12-shot img{display:block;height:470px;width:auto;transition:transform .5s var(--ease-out)}" +
      "#s11 .p12-shot:hover,#s11 .p12-shot:focus-visible{border-color:var(--gold);box-shadow:0 26px 50px rgba(19,43,71,.22);outline:none}" +
      "#s11 .p12-shot:hover img,#s11 .p12-shot:focus-visible img{transform:scale(1.028)}" +
      "#s11 .p12-shot::after{content:'放大';position:absolute;right:10px;bottom:10px;z-index:2;padding:4px 10px;border-radius:999px;background:rgba(9,24,42,.82);color:#FCFAF4;font-size:12.5px;letter-spacing:.1em;opacity:0;transform:translateY(5px);transition:opacity .26s var(--ease),transform .26s var(--ease);pointer-events:none}" +
      "#s11 .p12-shot:hover::after,#s11 .p12-shot:focus-visible::after{opacity:1;transform:none}" +
      "#s11 .p12-band{position:absolute;left:0;right:0;bottom:0;height:168px;background:#F1F4F6;border-left:3px solid var(--gold);display:flex;align-items:center;padding:0 36px}" +
      "#s11 .p12-band-in{display:flex;flex-direction:column;gap:10px;width:100%}" +
      "#s11 .p12-band-top{display:flex;align-items:baseline;justify-content:space-between}" +
      "#s11 .p12-band .eyebrow{font-size:13px;color:var(--gold);letter-spacing:.34em}" +
      "#s11 .p12-hint{font-size:12.5px;letter-spacing:.08em;color:var(--muted)}" +
      "#s11 .p12-text{margin:0;font-size:20px;line-height:1.9;color:var(--ink);letter-spacing:.01em}"
  });
})();
