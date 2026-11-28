/* ============================================================
   P05 某饮料数字化营销流程 —— 3D 分镜演示（three.js）
   顶部全宽六步流程轨 + 左侧纯净 3D 舞台 + 右侧分镜解读面板
   ============================================================ */
(function () {
  "use strict";
  var slides = window.DECK_SLIDES = window.DECK_SLIDES || [];

  var STEPS = [
    {
      chip: "赋码与关联",
      sub: "内外码 · 三级关联",
      tag: "STEP 01 · 源头赋码",
      title: "瓶盖 / 拉环赋内外码 · 三级关联",
      desc: "瓶盖与易拉罐拉环赋予一一对应的内外关联码；包装产线自动完成「瓶盖外码—箱码—托盘码」三级数据绑定。",
      points: [
        { k: "内外双码", v: "外码用于物流采集，内码防提前扫码" },
        { k: "三级关联", v: "瓶盖外码 → 箱码 → 托盘码层层绑定" },
        { k: "产线采集", v: "高速在线赋码与视觉自动核验关联" }
      ]
    },
    {
      chip: "工厂发货",
      sub: "瓶箱码 ↔ 发货单",
      tag: "STEP 02 · 出库关联",
      title: "工厂发货：瓶码 / 箱码 ↔ 发货信息",
      desc: "工厂出库扫码自动建立瓶码、箱码与发货单的对应关系，整托装入冷链物流车，锁定货品首站流向归属。",
      points: [
        { k: "单码绑定", v: "出库单号自动关联全部箱码与瓶码" },
        { k: "整托出库", v: "按托扫描秒级过账，提升发货效率" },
        { k: "流向锁定", v: "精准记录目标区域与首站经销商" }
      ]
    },
    {
      chip: "经销商签收",
      sub: "签收入库 · 下级发货",
      tag: "STEP 03 · 渠道流转",
      title: "经销商扫码签收 · 向下级发货",
      desc: "经销商收货扫码完成渠道入库核验并激活营销码；出货时同步扫码向下级渠道发货，沉淀完整流通轨迹。",
      points: [
        { k: "扫码签收", v: "核验到货批次，自动完成渠道入库" },
        { k: "二次激活", v: "签收后对应产品方可参与营销领奖" },
        { k: "下级发货", v: "多级流转全程留痕，筑牢防窜底座" }
      ]
    },
    {
      chip: "三端扫码",
      sub: "店长 / 消费者 / 促销员",
      tag: "STEP 04 · 终端激励",
      title: "店长 / 消费者 / 促销员扫码领奖",
      desc: "面向终端三类关键角色差异化发码：店长扫箱内码、消费者扫瓶盖内码、促销员经注册审核生效后扫码领激励。",
      points: [
        { k: "店长扫码", v: "开箱扫「箱内码」，获取动销返利" },
        { k: "消费者扫码", v: "揭盖扫「瓶盖内码」，即时赢红包" },
        { k: "促销员扫码", v: "注册提交门店资质，审核生效后扫码" }
      ]
    },
    {
      chip: "活动配置",
      sub: "四维度精准策略",
      tag: "STEP 05 · 营销配置",
      title: "市场部按四维度配置活动",
      desc: "市场部通过数字化后台，围绕产品、区域、销售通路与用户分层四个维度灵活组合促销策略，实时下发至终端。",
      points: [
        { k: "四维定向", v: "产品 / 区域 / 销售通路 / 用户分层" },
        { k: "策略组合", v: "满赠、现金红包、抽奖券包按需配置" },
        { k: "实时生效", v: "费用可控可追溯，动态调整中奖率" }
      ]
    },
    {
      chip: "终端落地",
      sub: "零售 + 现饮双场景",
      tag: "STEP 06 · 场景闭环",
      title: "零售终端与现饮终端两类活动",
      desc: "针对零售商超与餐饮现饮两类核心渠道分别落地差异化促销，同步拉动终端推力与消费拉力，形成营销闭环。",
      points: [
        { k: "零售终端", v: "店长开箱返利 + 消费者扫码复购" },
        { k: "现饮终端", v: "促销员开瓶激励 + 消费者现场抽奖" },
        { k: "数据回流", v: "终端动销与核销数据实时回传分析" }
      ]
    }
  ];

  var instance = null;

  slides.push({
    page: 5,
    chapter: 1,
    layout: "flow-3d",
    title: "某饮料数字化营销流程",
    kicker: "六段式 3D 动态推演 · 全链路追溯与三端营销闭环",
    html:
      '<div class="p05-wrap">' +
        '<nav class="p05-stepper" aria-label="营销流程步骤">' +
          STEPS.map(function (s, i) {
            return (
              '<button type="button" class="p05-tab" data-step="' + i + '">' +
                '<span class="p05-tab-num">' + String(i + 1).padStart(2, "0") + "</span>" +
                '<span class="p05-tab-txt">' +
                  '<b class="p05-tab-title">' + s.chip + "</b>" +
                  '<em class="p05-tab-sub">' + s.sub + "</em>" +
                "</span>" +
              "</button>"
            );
          }).join("") +
        "</nav>" +
        '<div class="p05-main">' +
          '<div class="p05-stage" id="p05-stage" data-anim="zoom">' +
            '<img class="p05-fallback" src="assets/img/p05-flow.png" alt="饮料数字化营销流程图">' +
            '<div class="p05-orbit-hint">拖拽旋转视角 · 双击复位</div>' +
          "</div>" +
          '<aside class="p05-panel">' +
            '<div class="p05-panel-head">' +
              '<span class="p05-panel-tag" data-cap-tag>STEP 01 · 源头赋码</span>' +
              '<span class="p05-panel-idx"><b data-cap-n>01</b><i>/ 06</i></span>' +
            "</div>" +
            '<h3 class="p05-panel-title" data-cap-t></h3>' +
            '<div class="p05-panel-rule"></div>' +
            '<p class="p05-panel-desc" data-cap-d></p>' +
            '<ul class="p05-points" data-cap-pts></ul>' +
            '<div class="p05-controls">' +
              '<div class="p05-nav-btns">' +
                '<button type="button" class="p05-btn" data-prev aria-label="上一镜">‹ 上一镜</button>' +
                '<button type="button" class="p05-btn is-primary" data-next aria-label="下一镜">下一镜 ›</button>' +
              "</div>" +
              '<button type="button" class="p05-replay" data-tour-replay title="重播当前镜头">' +
                '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 12a8 8 0 1 0 2.6-5.9"/><path d="M4 4v5h5"/></svg>' +
                "<span>重播</span>" +
              "</button>" +
            "</div>" +
          "</aside>" +
        "</div>" +
      "</div>",
    css:
      "#s05 .p05-wrap{position:absolute;inset:0;display:flex;flex-direction:column;gap:16px}" +
      /* 顶部全宽六步流程轨 */
      "#s05 .p05-stepper{display:grid;grid-template-columns:repeat(6,1fr);gap:10px;height:68px;flex:0 0 68px}" +
      "#s05 .p05-tab{position:relative;display:flex;align-items:center;gap:12px;padding:0 14px 0 16px;background:rgba(255,255,255,.88);border:1px solid var(--line);border-top:3px solid transparent;cursor:pointer;text-align:left;font-family:inherit;transition:all .26s var(--ease)}" +
      "#s05 .p05-tab:hover{background:#fff;border-color:rgba(1,56,149,.35);border-top-color:rgba(190,151,72,.65);transform:translateY(-1px)}" +
      "#s05 .p05-tab-num{font-family:var(--latin);font-size:21px;font-weight:700;letter-spacing:.02em;color:var(--gold);line-height:1;flex:0 0 auto;transition:color .25s}" +
      "#s05 .p05-tab-txt{display:flex;flex-direction:column;gap:3px;min-width:0}" +
      "#s05 .p05-tab-title{font-size:15.5px;font-weight:700;color:var(--ink);line-height:1.2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}" +
      "#s05 .p05-tab-sub{font-style:normal;font-size:12px;color:var(--muted);line-height:1.2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}" +
      "#s05 .p05-tab.is-done{background:rgba(255,255,255,.94);border-top-color:rgba(190,151,72,.55)}" +
      "#s05 .p05-tab.is-cur{background:#013895;border-color:#013895;border-top-color:#E8C27A;box-shadow:0 8px 22px rgba(1,56,149,.18);transform:translateY(-2px)}" +
      "#s05 .p05-tab.is-cur .p05-tab-num{color:#F0CE86}" +
      "#s05 .p05-tab.is-cur .p05-tab-title{color:#FFFFFF}" +
      "#s05 .p05-tab.is-cur .p05-tab-sub{color:rgba(220,235,255,.82)}" +
      /* 下方主展示区：左纯净 3D 舞台 + 右精编解读面板 */
      "#s05 .p05-main{flex:1;min-height:0;display:flex;gap:22px}" +
      "#s05 .p05-stage{position:relative;flex:1;min-width:0;height:100%;overflow:hidden;border:1px solid var(--line);background:radial-gradient(76% 80% at 50% 18%,#FFFFFF 0%,#FDFBF6 48%,#F5EFE4 100%);box-shadow:0 12px 34px rgba(19,43,71,.05)}" +
      "#s05 .p05-stage::after{content:'';position:absolute;inset:0;pointer-events:none;background:radial-gradient(110% 90% at 50% 115%,rgba(190,151,72,.06),transparent 62%)}" +
      "#s05 #p05-stage canvas{position:absolute;inset:0;width:100%;height:100%;display:block}" +
      "#s05 .p05-fallback{display:none;position:absolute;inset:0;width:100%;height:100%;object-fit:contain}" +
      "#s05 .p05-stage.is-fallback .p05-fallback{display:block}" +
      "#s05 .p05-orbit-hint{position:absolute;right:16px;bottom:14px;z-index:3;font-size:12px;letter-spacing:.04em;color:rgba(60,78,98,.64);background:rgba(255,255,255,.78);border:1px solid rgba(190,151,72,.28);padding:4px 12px;border-radius:99px;pointer-events:none;backdrop-filter:blur(4px)}" +
      /* 右侧解读面板 */
      "#s05 .p05-panel{flex:0 0 398px;display:flex;flex-direction:column;padding:24px 26px 22px;background:#FFFFFF;border:1px solid var(--line);border-top:3px solid var(--gold);box-shadow:0 12px 34px rgba(19,43,71,.05)}" +
      "#s05 .p05-panel-head{display:flex;align-items:baseline;justify-content:space-between;gap:12px;margin-bottom:14px}" +
      "#s05 .p05-panel-tag{font-family:var(--latin);font-size:12.5px;font-weight:600;letter-spacing:.14em;color:var(--gold);background:rgba(190,151,72,.11);padding:4px 10px;border-radius:2px}" +
      "#s05 .p05-panel-idx{display:flex;align-items:baseline;gap:4px;font-family:var(--latin)}" +
      "#s05 .p05-panel-idx b{font-size:32px;font-weight:700;color:var(--navy);line-height:1}" +
      "#s05 .p05-panel-idx i{font-style:normal;font-size:14px;color:var(--muted)}" +
      "#s05 .p05-panel-title{margin:0;font-family:var(--serif);font-size:24px;font-weight:700;line-height:1.36;color:var(--ink);letter-spacing:.01em}" +
      "#s05 .p05-panel-rule{width:42px;height:2px;background:var(--gold);margin:14px 0 14px}" +
      "#s05 .p05-panel-desc{margin:0 0 18px;font-size:14.5px;line-height:1.72;color:#394C62}" +
      "#s05 .p05-points{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:10px}" +
      "#s05 .p05-points li{display:flex;flex-direction:column;gap:3px;padding:10px 13px;background:#FBF9F4;border:1px solid rgba(213,221,228,.78);border-left:3px solid var(--navy)}" +
      "#s05 .p05-points li b{font-size:13.5px;font-weight:700;color:var(--navy);letter-spacing:.02em}" +
      "#s05 .p05-points li span{font-size:13px;line-height:1.45;color:#4B5E73}" +
      /* 面板底部统一控制栏 */
      "#s05 .p05-controls{margin-top:auto;padding-top:16px;border-top:1px solid rgba(213,221,228,.75);display:flex;align-items:center;justify-content:space-between;gap:10px}" +
      "#s05 .p05-nav-btns{display:flex;gap:8px;flex:1}" +
      "#s05 .p05-btn{flex:1;height:38px;padding:0 12px;font-family:inherit;font-size:13.5px;font-weight:600;color:var(--ink);background:#FFFFFF;border:1px solid var(--line);cursor:pointer;transition:all .2s var(--ease)}" +
      "#s05 .p05-btn:hover:not(:disabled){border-color:var(--navy);color:var(--navy);background:#F5F8FC}" +
      "#s05 .p05-btn.is-primary{background:#013895;border-color:#013895;color:#FFFFFF}" +
      "#s05 .p05-btn.is-primary:hover:not(:disabled){background:#0A4BA8;border-color:#0A4BA8;color:#FFFFFF}" +
      "#s05 .p05-btn:disabled{opacity:.38;cursor:not-allowed}" +
      "#s05 .p05-replay{display:inline-flex;align-items:center;justify-content:center;gap:5px;height:38px;padding:0 13px;font-family:inherit;font-size:13px;color:var(--muted);background:#FBF9F4;border:1px solid var(--line);cursor:pointer;transition:all .2s var(--ease)}" +
      "#s05 .p05-replay svg{width:14px;height:14px}" +
      "#s05 .p05-replay:hover{border-color:var(--gold);color:var(--navy);background:#FFFDF8}",
    motion: function (el, api) {
      var stage = el.querySelector("#p05-stage");
      var tabs = Array.prototype.slice.call(el.querySelectorAll("[data-step]"));
      var capTag = el.querySelector("[data-cap-tag]");
      var capN = el.querySelector("[data-cap-n]");
      var capT = el.querySelector("[data-cap-t]");
      var capD = el.querySelector("[data-cap-d]");
      var capPts = el.querySelector("[data-cap-pts]");
      var btnPrev = el.querySelector("[data-prev]");
      var btnNext = el.querySelector("[data-next]");
      var replay = el.querySelector("[data-tour-replay]");
      if (!stage) return null;

      function paint(i) {
        var st = STEPS[i];
        if (capTag) capTag.textContent = st.tag;
        if (capN) capN.textContent = String(i + 1).padStart(2, "0");
        if (capT) capT.textContent = st.title;
        if (capD) capD.textContent = st.desc;
        if (capPts) {
          capPts.innerHTML = st.points.map(function (p) {
            return "<li><b>" + p.k + "</b><span>" + p.v + "</span></li>";
          }).join("");
        }
        tabs.forEach(function (t, k) {
          t.classList.toggle("is-cur", k === i);
          t.classList.toggle("is-done", k < i);
        });
        if (btnPrev) btnPrev.disabled = i <= 0;
        if (btnNext) btnNext.disabled = i >= STEPS.length - 1;
      }

      if (!instance) {
        try { instance = window.P05Factory ? window.P05Factory() : null; } catch (e) { instance = null; }
      }
      window.__P05INST = instance;
      if (!instance) {
        stage.classList.add("is-fallback");
        paint(0);
        return null;
      }

      var current = 0;

      function go(i) {
        current = Math.max(0, Math.min(STEPS.length - 1, i));
        paint(current);
        if (api.reduced()) { instance.renderShot(current, 0.96); return; }
        instance.playShot(current, paint);
      }

      if (!el.dataset.p05Bound) {
        el.dataset.p05Bound = "1";
        tabs.forEach(function (tab) {
          tab.addEventListener("click", function (ev) {
            ev.stopPropagation();
            if (el._p05Go) el._p05Go(Number(tab.getAttribute("data-step")));
          });
        });
        if (btnPrev) {
          btnPrev.addEventListener("click", function (ev) {
            ev.stopPropagation();
            if (el._p05Prev) el._p05Prev();
          });
        }
        if (btnNext) {
          btnNext.addEventListener("click", function (ev) {
            ev.stopPropagation();
            if (el._p05Next) el._p05Next();
          });
        }
        if (replay) {
          replay.addEventListener("click", function (ev) {
            ev.stopPropagation();
            if (el._p05Replay) el._p05Replay();
          });
        }
      }
      el._p05Go = go;
      el._p05Prev = function () { if (current > 0) go(current - 1); };
      el._p05Next = function () { if (current < STEPS.length - 1) go(current + 1); };
      el._p05Replay = function () { go(current); };

      paint(0);
      if (api.reduced()) { instance.renderShot(0, 0.96); return function () { }; }

      instance.playShot(0, paint);
      return function () { instance.stop(); };
    }
  });
})();
