/* ============================================================
   P05 某饮料数字化营销流程 —— 3D 分镜动画（three.js）
   右侧 01–05 与五个 3D 镜头一一对应：点哪一步播哪一步，播完停住，不自动跳转。
   ============================================================ */
(function () {
  "use strict";
  var slides = window.DECK_SLIDES = window.DECK_SLIDES || [];

  var STEPS = [
    { chip: "赋码与关联", title: "瓶盖 / 拉环赋内外码 · 三级关联", desc: "瓶盖、拉环赋予对应关联的内外码；包装生产完成「瓶盖外码—箱码—托盘码」的关联。" },
    { chip: "工厂发货", title: "工厂发货：瓶码 / 箱码 ↔ 发货信息", desc: "工厂发货完成瓶码 / 箱码与发货信息的对应关联，整托装车出库。" },
    { chip: "经销商签收", title: "经销商扫码签收 · 向下级发货", desc: "经销商扫码签收完成入库，并扫码向下级渠道发货，形成渠道流转记录。" },
    { chip: "三端扫码", title: "店长 / 消费者 / 促销员扫码领奖", desc: "店长扫箱内码、消费者扫瓶盖内码、促销员完成注册流程并审核生效后扫码，分别获取奖品。" },
    { chip: "活动配置", title: "市场部按四维度配置活动", desc: "市场部针对不同产品、区域、销售通路、用户设置促销活动，并下发到对应终端。" },
    { chip: "终端落地", title: "零售终端与现饮终端两类活动", desc: "针对零售终端店长与消费者的不同促销活动；针对现饮终端促销员与消费者的不同促销活动。" }
  ];

  var instance = null;

  slides.push({
    page: 5,
    chapter: 1,
    layout: "flow-3d",
    title: "某饮料数字化营销流程",
    kicker: "赋码关联 → 工厂发货 → 经销商签收 → 三端扫码 → 活动配置 → 终端落地 · 点击右侧步骤切换 3D 分镜",
    html:
      '<div class="tour">' +
      '<div class="tour-left">' +
      '<div class="tour-stage" id="p05-stage" data-anim="zoom">' +
      '<img class="p05-fallback" src="assets/img/p05-flow.png" alt="饮料数字化营销流程图">' +

      '<div class="p05-rail">' + STEPS.map(function (s, i) {
        return '<div class="ri" data-rail="' + i + '"><b>' + String(i + 1).padStart(2, "0") + "</b><span>" + s.chip + "</span></div>";
      }).join("") + "</div>" +
      '<div class="p05-badge">3D&nbsp;STORYBOARD</div>' +
      "</div>" +
      '<div class="tour-caption"><span class="n" data-cap-n>01</span><div><div class="t" data-cap-t>瓶盖赋码与包装关联</div><div class="d" data-cap-d></div></div></div>' +
      "</div>" +
      '<aside class="tour-side">' +
      '<div class="eyebrow">FLOW&nbsp;&nbsp;WALKTHROUGH</div>' +
      '<h3>六镜看完整条营销链</h3>' +
      '<ol class="tour-chips">' + STEPS.map(function (s, i) {
        return '<li><button type="button" class="step-chip" data-step="' + i + '"><b>' + String(i + 1).padStart(2, "0") + "</b>" + s.chip + "</button></li>";
      }).join("") + "</ol>" +
      '<div class="tour-actions"><button type="button" class="flow-replay" data-tour-replay>' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 12a8 8 0 1 0 2.6-5.9"/><path d="M4 4v5h5"/></svg>重播当前动画</button>' +
      '<span class="tour-hint">点 01–06 切换镜头</span></div>' +
      "</aside></div>",
    css:
      "#s05 .tour{position:absolute;inset:0;display:flex;gap:28px}" +
      "#s05 .tour-left{flex:1;min-width:0;display:flex;flex-direction:column}" +
      "#s05 .tour-stage{position:relative;width:100%;height:566px;overflow:hidden;border:1px solid var(--line);background:radial-gradient(72% 78% at 50% 16%,#FFFFFF 0%,#FDFBF6 46%,#F6F0E6 100%)}" +
      "#s05 .tour-stage::after{content:'';position:absolute;inset:0;pointer-events:none;background:radial-gradient(120% 100% at 50% 120%,rgba(190,151,72,.05),transparent 60%)}" +
      "#s05 #p05-stage canvas{position:absolute;inset:0;width:100%;height:100%;display:block}" +
      "#s05 .p05-fallback{display:none;position:absolute;inset:0;width:100%;height:100%;object-fit:contain}" +
      "#s05 .tour-stage.is-fallback .p05-fallback{display:block}" +
      "#s05 .tour-stage.is-fallback .p05-shot{display:none}" +
      "#s05 .p05-shot{display:none;position:absolute;left:22px;top:18px;display:flex;align-items:baseline;gap:10px;z-index:3;font-family:var(--latin)}" +
      "#s05 .p05-shot b{font-size:13px;letter-spacing:.18em;color:var(--gold)}" +
      "#s05 .p05-shot span{font-size:14px;letter-spacing:.12em;color:var(--muted)}" +
      "#s05 .p05-rail{position:absolute;left:50%;transform:translateX(-50%);top:14px;z-index:4;display:flex;gap:5px}" +
      "#s05 .p05-rail .ri{display:flex;align-items:baseline;gap:5px;padding:5px 11px 6px;background:rgba(255,255,255,.8);border:1px solid var(--line);border-bottom:2px solid transparent;transition:all .25s var(--ease)}" +
      "#s05 .p05-rail .ri b{font-family:var(--latin);font-size:10.5px;letter-spacing:.1em;color:var(--muted);font-weight:400}" +
      "#s05 .p05-rail .ri span{font-size:13.5px;color:var(--ink);letter-spacing:.02em}" +
      "#s05 .p05-rail .ri.is-on{background:#013895;border-color:#013895;border-bottom-color:var(--gold);transform:translateY(-2px)}" +
      "#s05 .p05-rail .ri.is-on b{color:#E8C27A}" +
      "#s05 .p05-rail .ri.is-on span{color:#fff;font-weight:700}" +
      "#s05 .p05-badge{position:absolute;right:18px;top:16px;z-index:3;font-family:var(--latin);font-size:10.5px;letter-spacing:.28em;color:rgba(0,71,157,.42)}" +
      "#s05 .tour-caption{position:relative;margin-top:14px;display:flex;align-items:flex-start;gap:16px;padding:12px 18px 14px;background:var(--white);border:1px solid var(--line);border-top:2px solid var(--gold);height:82px;overflow:hidden}" +
      "#s05 .tour-caption .n{font-family:var(--latin);font-size:22px;color:var(--gold);letter-spacing:.04em;line-height:1.2}" +
      "#s05 .tour-caption .t{font-size:18px;font-weight:700;color:var(--blue);margin-bottom:4px}" +
      "#s05 .tour-caption .d{font-size:14.5px;line-height:1.62;color:var(--ink)}" +
      "#s05 .tour-side{flex:0 0 430px;display:flex;flex-direction:column;gap:16px;padding-top:2px}" +
      "#s05 .tour-side h3{margin:6px 0 6px;font-family:var(--serif);font-weight:400;font-size:30px;color:var(--ink);letter-spacing:.02em}" +
      "#s05 .tour-chips{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:7px}" +
      "#s05 .step-chip{width:100%;justify-content:flex-start;gap:12px;font-size:14.5px;padding:9px 14px;cursor:pointer;background:#fff;border:1px solid var(--line);border-left:3px solid transparent;transition:all .25s var(--ease)}" +
      "#s05 .step-chip b{font-family:var(--latin);font-size:12px;letter-spacing:.12em;color:var(--gold);font-weight:400}" +
      "#s05 .step-chip:hover{border-color:rgba(190,151,72,.5)}" +
      "#s05 .step-chip.is-cur{background:rgba(190,151,72,.13);border-color:rgba(190,151,72,.55);border-left:3px solid var(--gold);color:var(--blue);font-weight:700}" +
      "#s05 .tour-actions{margin-top:auto;display:flex;align-items:center;gap:14px}" +
      "#s05 .tour-hint{font-size:13px;color:var(--muted);letter-spacing:.04em}",
    motion: function (el, api) {
      var stage = el.querySelector("#p05-stage");
      var chips = Array.prototype.slice.call(el.querySelectorAll("[data-step]"));
      var rails = Array.prototype.slice.call(el.querySelectorAll("[data-rail]"));
      var capN = el.querySelector("[data-cap-n]");
      var capT = el.querySelector("[data-cap-t]");
      var capD = el.querySelector("[data-cap-d]");
      var shotN = el.querySelector("[data-shot-n]");
      var shotT = el.querySelector("[data-shot-t]");
      var replay = el.querySelector("[data-tour-replay]");
      if (!stage) return null;

      function paint(i) {
        if (capN) capN.textContent = String(i + 1).padStart(2, "0");
        if (capT) capT.textContent = STEPS[i].title;
        if (capD) capD.textContent = STEPS[i].desc;
        if (shotN) shotN.textContent = String(i + 1).padStart(2, "0");
        if (shotT) shotT.textContent = STEPS[i].chip;
        chips.forEach(function (c, k) { c.classList.toggle("is-cur", k === i); });
        rails.forEach(function (r, k) { r.classList.toggle("is-on", k === i); });
      }

      if (!instance) {
        try { instance = window.P05Factory ? window.P05Factory() : null; } catch (e) { instance = null; }
      }
      if (!instance) {
        stage.classList.add("is-fallback");
        paint(0);
        return null;
      }

      var current = 0;

      function go(i) {
        current = Math.max(0, Math.min(STEPS.length - 1, i));
        paint(current);
        if (api.reduced()) { instance.renderShot(current, 0.9); return; }
        instance.playShot(current, paint);
      }

      paint(0);
      if (api.reduced()) { instance.renderShot(0, 0.9); return function () { }; }

      instance.playShot(0, paint);

      chips.forEach(function (chip) {
        chip.addEventListener("click", function () {
          var k = Number(chip.getAttribute("data-step"));
          if (k === current) { go(k); return; }
          go(k);
        });
      });
      if (replay) {
        replay.addEventListener("click", function () { go(current); });
      }
      return function () { instance.stop(); };
    }
  });
})();
