/* ============================================================
   V2.2 · 第三部分（续）P14–P18
   P14 双泳道扫码营销流程、P17 窜货预警判断链 使用 Flow 内核做动态演示
   ============================================================ */
(function () {
  "use strict";

  var slides = window.DECK_SLIDES = window.DECK_SLIDES || [];

  /* 可交互提示用的小光标（内联，避免额外请求） */
  var TAP = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 2.6v11.9l2.9-2.7 1.8 4 1.9-.9-1.8-3.9 4.4-.4z" fill="currentColor"/></svg>';

  /* 减少动态效果时直接给出终态：全部节点点亮、连线画完（截图亦是此态） */
  function settle(el) {
    var i;
    var on = el.querySelectorAll("[data-fs], [data-fhold]");
    for (i = 0; i < on.length; i++) on[i].classList.add("is-on");
    var paths = el.querySelectorAll("[data-fp]");
    for (i = 0; i < paths.length; i++) {
      paths[i].style.opacity = "1";
      paths[i].style.strokeDashoffset = "0";
    }
  }

  /* ============================================================
     P14 扫码抽奖营销流程（消费者 5 步 / 促销员 7 步 · 动态）
     泳道一坐标：节点宽 300，中心 X 150 / 508 / 866 / 1224 / 1582，图标中心 Y 110
     泳道二坐标：节点宽 214，中心 X 107 / 360 / 613 / 866 / 1119 / 1372 / 1625，图标中心 Y 88
     ============================================================ */

  slides.push({
    page: 14,
    chapter: 3,
    layout: "flow-dual-lane",
    title: "扫码抽奖营销流程",
    kicker: "消费者 5 步 · 促销员 7 步，两条链路依次演示",
    html:
      '<div class="p14">' +
      '<section class="lane lane--c" data-flow>' +
      '<div class="lane-head" data-fhold><b class="lane-num">①</b>' +
      '<span class="lane-t">消费者扫码营销流程</span><span class="lane-s">（消费者 · 微信小程序）</span></div>' +
      '<svg class="lane-svg" viewBox="0 0 1732 270" aria-hidden="true">' +
      '<path data-fp="2" d="M206 110 H452 M441 104 L452 110 L441 116"/>' +
      '<path data-fp="3" d="M564 110 H810 M799 104 L810 110 L799 116"/>' +
      '<path data-fp="4" d="M922 110 H1168 M1157 104 L1168 110 L1157 116"/>' +
      '<path data-fp="5" d="M1280 110 H1526 M1515 104 L1526 110 L1515 116"/>' +
      '<path data-ftrack="5" d="M150 110 H1582"/>' +
      "</svg>" +
      '<div class="nd" data-fs="1" style="left:0px;top:60px;width:300px">' +
      '<span class="nd-ic"><img src="assets/media/image54.png" alt=""><b>1</b></span>' +
      "<h4>扫描瓶盖内码</h4><p>消费者用微信扫瓶盖内码</p></div>" +
      '<div class="nd" data-fs="2" style="left:358px;top:60px;width:300px">' +
      '<span class="nd-ic"><img src="assets/media/image48.png" alt=""><b>2</b></span>' +
      "<h4>跳转小程序抽奖</h4><p>微信小程序直达抽奖页</p></div>" +
      '<div class="nd" data-fs="3" style="left:716px;top:60px;width:300px">' +
      '<span class="nd-ic"><img src="assets/media/image63.png" alt=""><b>3</b></span>' +
      "<h4>判断产品与区域</h4><p>按产品与销售区域匹配活动</p></div>" +
      '<div class="nd" data-fs="4" style="left:1074px;top:60px;width:300px">' +
      '<span class="nd-ic"><img src="assets/media/image47.png" alt=""><b>4</b></span>' +
      "<h4>按规则赋奖</h4><p>依预设规则判定中奖与奖级</p></div>" +
      '<div class="nd" data-fs="5" style="left:1432px;top:60px;width:300px">' +
      '<span class="nd-ic"><img src="assets/media/image55.png" alt=""><b>5</b></span>' +
      "<h4>奖品推送发放</h4><p>奖品推送至小程序自主领取</p></div>" +
      '<span data-ftoken></span>' +
      "</section>" +
      '<div class="p14-sep" data-anim="fade"></div>' +
      '<section class="lane lane--p" data-flow>' +
      '<div class="lane-head" data-fhold><b class="lane-num">②</b>' +
      '<span class="lane-t">促销员扫码营销流程</span><span class="lane-s">（促销员 · 渠道营销小程序）</span></div>' +
      '<svg class="lane-svg" viewBox="0 0 1732 220" aria-hidden="true">' +
      '<path data-fp="2" d="M157 88 H310 M299 82 L310 88 L299 94"/>' +
      '<path data-fp="3" d="M410 88 H563 M552 82 L563 88 L552 94"/>' +
      '<path data-fp="4" d="M663 88 H816 M805 82 L816 88 L805 94"/>' +
      '<path data-fp="5" d="M916 88 H1069 M1058 82 L1069 88 L1058 94"/>' +
      '<path data-fp="6" d="M1169 88 H1322 M1311 82 L1322 88 L1311 94"/>' +
      '<path data-fp="7" d="M1422 88 H1575 M1564 82 L1575 88 L1564 94"/>' +
      "</svg>" +
      '<div class="nd nd--sm" data-fs="1" style="left:0px;top:44px;width:214px">' +
      '<span class="nd-ic"><img src="assets/media/image54.png" alt=""><b>1</b></span>' +
      "<h4>打开营销小程序</h4><p>促销员进入渠道小程序</p></div>" +
      '<div class="nd nd--sm" data-fs="2" style="left:253px;top:44px;width:214px">' +
      '<span class="nd-ic"><img src="assets/media/image49.png" alt=""><b>2</b></span>' +
      "<h4>验证促销员身份</h4><p>校验身份，合格后进入</p></div>" +
      '<div class="nd nd--sm" data-fs="3" style="left:506px;top:44px;width:214px">' +
      '<span class="nd-ic"><img src="assets/media/image48.png" alt=""><b>3</b></span>' +
      "<h4>选择扫码抽奖</h4><p>选择「扫码抽奖」入口</p></div>" +
      '<div class="nd nd--sm" data-fs="4" style="left:759px;top:44px;width:214px">' +
      '<span class="nd-ic"><img src="assets/media/image54.png" alt=""><b>4</b></span>' +
      "<h4>扫描瓶盖内码</h4><p>调用微信扫码读取内码</p></div>" +
      '<div class="nd nd--sm" data-fs="5" style="left:1012px;top:44px;width:214px">' +
      '<span class="nd-ic"><img src="assets/media/image63.png" alt=""><b>5</b></span>' +
      "<h4>判断产品与区域</h4><p>匹配产品与销售区域</p></div>" +
      '<div class="nd nd--sm" data-fs="6" style="left:1265px;top:44px;width:214px">' +
      '<span class="nd-ic"><img src="assets/media/image47.png" alt=""><b>6</b></span>' +
      "<h4>按规则赋奖</h4><p>按规则判定中奖与奖级</p></div>" +
      '<div class="nd nd--sm" data-fs="7" style="left:1518px;top:44px;width:214px">' +
      '<span class="nd-ic"><img src="assets/media/image55.png" alt=""><b>7</b></span>' +
      "<h4>奖品推送发放</h4><p>推送小程序，自主领取</p></div>" +
      "</section>" +
      '<div class="p14-foot" data-anim="fade">' +
      '<p class="p14-hint">消费者链路先播放，促销员链路随后接上</p>' +
      '<button type="button" class="flow-replay" data-action="replay">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">' +
      '<path d="M4 12a8 8 0 1 0 2.6-5.9"/><path d="M4 4v5h5"/></svg>重播流程</button>' +
      "</div></div>",
    css:
      "#s14 .p14{position:absolute;inset:0}" +
      "#s14 .lane{position:absolute;left:0;width:1732px}" +
      "#s14 .lane--c{top:0;height:270px}" +
      "#s14 .lane--p{top:300px;height:220px}" +
      "#s14 .lane-svg{position:absolute;left:0;top:0;width:1732px;height:100%;overflow:visible;pointer-events:none}" +
      "#s14 .lane [data-fp]{stroke-width:1.7}" +
      "#s14 .lane--c [data-fp]{stroke:rgba(0,71,157,.55)}" +
      "#s14 .lane--p [data-fp]{stroke:rgba(123,63,160,.55)}" +
      "#s14 .lane-head{position:absolute;left:0;top:2px;height:32px;display:flex;align-items:center;gap:10px}" +
      "#s14 .lane-num{font-family:var(--serif);font-size:24px;line-height:1;color:var(--gold)}" +
      "#s14 .lane-t{font-size:21px;font-weight:700;letter-spacing:.02em;line-height:1}" +
      "#s14 .lane--c .lane-t{color:var(--blue)}" +
      "#s14 .lane--p .lane-t{color:#7B3FA0}" +
      "#s14 .lane-s{font-size:15px;letter-spacing:.02em;color:var(--muted)}" +
      "#s14 .nd{position:absolute;display:flex;flex-direction:column;align-items:center;text-align:center}" +
      "#s14 .nd-ic{position:relative;width:100px;height:100px;display:grid;place-items:center;background:var(--white);border:1px solid var(--line);border-radius:18px;box-shadow:0 8px 20px rgba(19,43,71,.06)}" +
      "#s14 .nd-ic img{max-width:64%;max-height:64%;display:block}" +
      "#s14 .nd-ic b{position:absolute;left:-11px;top:-11px;width:27px;height:27px;border-radius:50%;display:grid;place-items:center;font-family:var(--latin);font-size:12.5px;font-weight:400;color:#fff}" +
      "#s14 .lane--c .nd-ic b{background:var(--blue)}" +
      "#s14 .lane--p .nd-ic b{background:#7B3FA0}" +
      "#s14 .nd h4{margin:15px 0 0;font-size:18px;line-height:1.3;font-weight:700;color:var(--ink)}" +
      "#s14 .nd p{margin:7px 0 0;font-size:14.5px;line-height:1.55;color:var(--muted);max-width:292px}" +
      "#s14 .nd--sm .nd-ic{width:88px;height:88px;border-radius:16px}" +
      "#s14 .nd--sm h4{margin-top:13px;font-size:17.5px}" +
      "#s14 .nd--sm p{margin-top:6px;font-size:13.5px;max-width:206px}" +
      "#s14 .nd.is-on .nd-ic{box-shadow:0 12px 28px rgba(0,71,157,.13)}" +
      "#s14 .lane--p .nd.is-on .nd-ic{box-shadow:0 12px 28px rgba(123,63,160,.15)}" +
      "#s14 .p14-sep{position:absolute;left:0;top:282px;width:1732px;height:1px;background:linear-gradient(to right,rgba(213,221,228,.95),rgba(213,221,228,.18))}" +
      "#s14 .p14-foot{position:absolute;left:0;top:580px;width:1732px;display:flex;align-items:center;justify-content:space-between}" +
      "#s14 .p14-hint{margin:0;display:flex;align-items:center;gap:12px;font-size:14px;letter-spacing:.03em;color:var(--muted)}" +
      "#s14 .p14-hint::before{content:'';width:26px;height:1px;background:var(--gold)}",
    motion: function (el, api) {
      if (api && api.reduced && api.reduced()) { settle(el); return null; }
      return window.Flow.run(el, { step: 420, flowGap: 1400, tokenDuration: 1000 });
    }
  });

  /* ============================================================
     P15 消费者扫码营销（4 张手机界面）
     ============================================================ */

  slides.push({
    page: 15,
    chapter: 3,
    layout: "phone-gallery",
    title: "消费者扫码营销",
    html:
      '<div class="p15">' +
      '<p class="p15-lead" data-anim="fade">消费者扫描瓶盖内码后，在微信小程序内依次完成抽奖、中奖查收、防伪溯源查询与余额提现。</p>' +
      '<span class="shot-tip p15-tip" data-anim="fade">' + TAP + '点击任一界面，进入可交互原型</span>' +
      '<div class="p15-row">' +
      '<button class="shot" type="button" data-action="app" data-kind="consumer" data-state="draw" data-anim="rise" aria-label="打开消费者小程序原型：开奖前">' +
      '<span class="shot-img"><img src="assets/media/image64.png" alt="开奖前界面"></span>' +
      '<span class="shot-cap"><span class="cap-a"><b>01</b>开奖前</span><span class="cap-b">进入原型&nbsp;→</span></span></button>' +
      '<button class="shot" type="button" data-action="app" data-kind="consumer" data-state="prize" data-anim="rise" data-anim-i="1" aria-label="打开消费者小程序原型：中奖">' +
      '<span class="shot-img"><img src="assets/media/image65.png" alt="中奖界面"></span>' +
      '<span class="shot-cap"><span class="cap-a"><b>02</b>中奖</span><span class="cap-b">进入原型&nbsp;→</span></span></button>' +
      '<button class="shot" type="button" data-action="app" data-kind="consumer" data-state="trace" data-anim="rise" data-anim-i="2" aria-label="打开消费者小程序原型：防伪溯源">' +
      '<span class="shot-img"><img src="assets/media/image66.png" alt="防伪溯源界面"></span>' +
      '<span class="shot-cap"><span class="cap-a"><b>03</b>防伪溯源</span><span class="cap-b">进入原型&nbsp;→</span></span></button>' +
      '<button class="shot" type="button" data-action="app" data-kind="consumer" data-state="cashout" data-anim="rise" data-anim-i="3" aria-label="打开消费者小程序原型：提现">' +
      '<span class="shot-img"><img src="assets/media/image67.png" alt="提现界面"></span>' +
      '<span class="shot-cap"><span class="cap-a"><b>04</b>提现</span><span class="cap-b">进入原型&nbsp;→</span></span></button>' +
      "</div></div>",
    css:
      "#s15 .p15{position:absolute;inset:0}" +
      "#s15 .p15-lead{position:absolute;left:0;top:4px;margin:0;padding-left:18px;border-left:3px solid var(--gold);font-size:18px;line-height:1.5;letter-spacing:.02em;color:var(--ink)}" +
      "#s15 .p15-row{position:absolute;left:0;top:56px;width:1732px;display:flex;justify-content:center;align-items:flex-start;gap:86px}" +
      "#s15 .shot{display:block;position:relative;width:279px;margin:0;padding:0;border:0;background:none;font:inherit;color:inherit;text-align:center;cursor:pointer;-webkit-tap-highlight-color:transparent}" +
      "#s15 .shot-img{display:block;position:relative;width:279px;height:552px;border-radius:18px;overflow:hidden;border:1px solid rgba(213,221,228,.95);background:#F6F4ED;box-shadow:0 16px 38px rgba(19,43,71,.10);transition:transform .42s var(--ease-out),box-shadow .42s var(--ease-out),border-color .3s}" +
      "#s15 .shot-img img{width:100%;height:100%;object-fit:cover;display:block}" +
      "#s15 .shot-cap{position:relative;display:block;height:26px;margin-top:14px;font-size:16.5px;letter-spacing:.02em;color:var(--ink)}" +
      "#s15 .shot-cap b{font-family:var(--latin);font-size:12.5px;font-weight:400;letter-spacing:.16em;color:var(--gold);margin-right:9px}" +
      "#s15 .cap-a,#s15 .cap-b{position:absolute;left:0;right:0;top:0;display:block;transition:opacity .24s,transform .34s var(--ease-out)}" +
      "#s15 .cap-b{opacity:0;transform:translateY(5px);font-size:14px;letter-spacing:.09em;color:#8A6A2C}" +
      "#s15 .shot:hover .cap-a,#s15 .shot:focus-visible .cap-a{opacity:0;transform:translateY(-5px)}" +
      "#s15 .shot:hover .cap-b,#s15 .shot:focus-visible .cap-b{opacity:1;transform:none}" +
      "#s15 .shot:hover .shot-img,#s15 .shot:focus-visible .shot-img{transform:translateY(-9px);border-color:var(--gold);box-shadow:0 30px 56px rgba(19,43,71,.20)}" +
      "#s15 .shot:focus-visible{outline:none}" +
      "#s15 .shot-tip{display:inline-flex;align-items:center;gap:8px;height:30px;padding:0 14px;border:1px solid rgba(190,151,72,.42);border-radius:999px;color:#8A6A2C;font-size:13px;letter-spacing:.04em;background:rgba(190,151,72,.06)}" +
      "#s15 .shot-tip svg{width:13px;height:13px;flex:none}" +
      "#s15 .p15-tip{position:absolute;right:0;top:2px}"
  });

  /* ============================================================
     P16 数字化营销-促销员扫码促销（5 张手机界面）
     ============================================================ */

  slides.push({
    page: 16,
    chapter: 3,
    layout: "phone-gallery",
    title: "数字化营销-促销员扫码促销",
    kicker: "从推荐官注册到终端核销的完整链路",
    html:
      '<div class="p16">' +
      '<div class="p16-eyebrow" data-anim="fade">PROMOTER&nbsp;&nbsp;·&nbsp;&nbsp;CHANNEL&nbsp;MINI&nbsp;PROGRAM</div>' +
      '<span class="shot-tip p16-tip" data-anim="fade">' + TAP + '点击任一界面，进入可交互原型</span>' +
      '<div class="p16-row">' +
      '<button class="shot" type="button" data-action="app" data-kind="promoter" data-state="reg" data-anim="rise" aria-label="打开促销员小程序原型：注册认证">' +
      '<span class="shot-img"><img src="assets/media/image68.png" alt="推荐官认证界面"></span>' +
      '<span class="shot-cap"><span class="cap-a"><b>01</b>注册认证</span><span class="cap-b">进入原型&nbsp;→</span></span></button>' +
      '<button class="shot" type="button" data-action="app" data-kind="promoter" data-state="home" data-anim="rise" data-anim-i="1" aria-label="打开促销员小程序原型：工作台">' +
      '<span class="shot-img"><img src="assets/media/image69.png" alt="工作台界面"></span>' +
      '<span class="shot-cap"><span class="cap-a"><b>02</b>工作台</span><span class="cap-b">进入原型&nbsp;→</span></span></button>' +
      '<button class="shot" type="button" data-action="app" data-kind="promoter" data-state="prize" data-anim="rise" data-anim-i="2" aria-label="打开促销员小程序原型：中奖">' +
      '<span class="shot-img"><img src="assets/media/image70.png" alt="中奖界面"></span>' +
      '<span class="shot-cap"><span class="cap-a"><b>03</b>中奖</span><span class="cap-b">进入原型&nbsp;→</span></span></button>' +
      '<button class="shot" type="button" data-action="app" data-kind="promoter" data-state="rank" data-anim="rise" data-anim-i="3" aria-label="打开促销员小程序原型：佣金排行">' +
      '<span class="shot-img"><img src="assets/media/image71.png" alt="佣金排行榜界面"></span>' +
      '<span class="shot-cap"><span class="cap-a"><b>04</b>佣金排行</span><span class="cap-b">进入原型&nbsp;→</span></span></button>' +
      '<button class="shot" type="button" data-action="app" data-kind="promoter" data-state="verify" data-anim="rise" data-anim-i="4" aria-label="打开促销员小程序原型：终端核销">' +
      '<span class="shot-img"><img src="assets/media/image72.png" alt="终端核销界面"></span>' +
      '<span class="shot-cap"><span class="cap-a"><b>05</b>终端核销</span><span class="cap-b">进入原型&nbsp;→</span></span></button>' +
      "</div></div>",
    css:
      "#s16 .p16{position:absolute;inset:0}" +
      "#s16 .p16-eyebrow{position:absolute;left:0;top:44px;font-family:var(--latin);font-size:13px;letter-spacing:.26em;color:var(--gold)}" +
      "#s16 .p16-row{position:absolute;left:0;top:88px;width:1732px;display:flex;justify-content:center;align-items:flex-start;gap:64px}" +
      "#s16 .shot{display:block;position:relative;width:236px;margin:0;padding:0;border:0;background:none;font:inherit;color:inherit;text-align:center;cursor:pointer;-webkit-tap-highlight-color:transparent}" +
      "#s16 .shot-img{display:block;position:relative;width:236px;height:472px;border-radius:16px;overflow:hidden;border:1px solid rgba(213,221,228,.95);background:#F7F4ED;box-shadow:0 14px 34px rgba(19,43,71,.09);transition:transform .42s var(--ease-out),box-shadow .42s var(--ease-out),border-color .3s}" +
      "#s16 .shot-img img{width:100%;height:100%;object-fit:cover;display:block}" +
      "#s16 .shot-cap{position:relative;display:block;height:24px;margin-top:12px;font-size:15.5px;letter-spacing:.02em;color:var(--ink)}" +
      "#s16 .shot-cap b{font-family:var(--latin);font-size:12px;font-weight:400;letter-spacing:.16em;color:var(--gold);margin-right:8px}" +
      "#s16 .cap-a,#s16 .cap-b{position:absolute;left:0;right:0;top:0;display:block;transition:opacity .24s,transform .34s var(--ease-out)}" +
      "#s16 .cap-b{opacity:0;transform:translateY(5px);font-size:13px;letter-spacing:.09em;color:#8A6A2C}" +
      "#s16 .shot:hover .cap-a,#s16 .shot:focus-visible .cap-a{opacity:0;transform:translateY(-5px)}" +
      "#s16 .shot:hover .cap-b,#s16 .shot:focus-visible .cap-b{opacity:1;transform:none}" +
      "#s16 .shot:hover .shot-img,#s16 .shot:focus-visible .shot-img{transform:translateY(-8px);border-color:var(--gold);box-shadow:0 26px 48px rgba(19,43,71,.19)}" +
      "#s16 .shot:focus-visible{outline:none}" +
      "#s16 .shot-tip{display:inline-flex;align-items:center;gap:8px;height:30px;padding:0 14px;border:1px solid rgba(190,151,72,.42);border-radius:999px;color:#8A6A2C;font-size:13px;letter-spacing:.04em;background:rgba(190,151,72,.06)}" +
      "#s16 .shot-tip svg{width:13px;height:13px;flex:none}" +
      "#s16 .p16-tip{position:absolute;right:0;top:33px}"
  });

  /* ============================================================
     P17 消费者和促销员每一次扫码都在帮我们进行窜货预警判断
     左侧产品异地扫码分布图（裁去顶部筛选条）+ 右侧 4 步判断链
     ============================================================ */

  slides.push({
    page: 17,
    chapter: 3,
    layout: "anti-diversion",
    title: "消费者和促销员每一次扫码都在帮我们进行窜货预警判断",
    kicker: "扫码数据 → 区域比对 → 窜货预警 → 稽查处理",
    html:
      '<div class="p17">' +
      '<figure class="p17-map" data-anim="fade">' +
      '<img src="assets/media/image73.png" alt="产品异地扫码分布图">' +
      '<svg class="p17-pulse" viewBox="0 0 1096 604" aria-hidden="true">' +
      '<g transform="translate(818 296)">' +
      '<circle r="4.5" fill="#C0392B" stroke="#FFFFFF" stroke-width="1.6"/>' +
      '<circle r="5" fill="none" stroke="#C0392B" stroke-width="1.3">' +
      '<animate attributeName="r" values="6;26" dur="3s" begin="0s" repeatCount="indefinite"/>' +
      '<animate attributeName="opacity" values=".85;0" dur="3s" begin="0s" repeatCount="indefinite"/>' +
      "</circle></g>" +
      '<g transform="translate(812 350)">' +
      '<circle r="4.5" fill="#C0392B" stroke="#FFFFFF" stroke-width="1.6"/>' +
      '<circle r="5" fill="none" stroke="#C0392B" stroke-width="1.3">' +
      '<animate attributeName="r" values="6;26" dur="3s" begin="0.9s" repeatCount="indefinite"/>' +
      '<animate attributeName="opacity" values=".85;0" dur="3s" begin="0.9s" repeatCount="indefinite"/>' +
      "</circle></g>" +
      '<g transform="translate(741 492)">' +
      '<circle r="4.5" fill="#C0392B" stroke="#FFFFFF" stroke-width="1.6"/>' +
      '<circle r="5" fill="none" stroke="#C0392B" stroke-width="1.3">' +
      '<animate attributeName="r" values="6;26" dur="3s" begin="1.8s" repeatCount="indefinite"/>' +
      '<animate attributeName="opacity" values=".85;0" dur="3s" begin="1.8s" repeatCount="indefinite"/>' +
      "</circle></g>" +
      "</svg>" +
      '<figcaption>产品异地扫码分布 · 颜色由浅至深对应扫码次数由低到高</figcaption>' +
      "</figure>" +
      '<section class="p17-chain" data-flow>' +
      '<div class="p17-head" data-fhold><span class="eyebrow">SCAN&nbsp;·&nbsp;CHECK&nbsp;·&nbsp;ALERT&nbsp;·&nbsp;AUDIT</span>' +
      "<h3>从扫码到稽查的判断链</h3></div>" +
      '<svg class="p17-svg" viewBox="0 0 576 665" aria-hidden="true">' +
      '<path data-fp="2" d="M33 132 V276"/>' +
      '<path data-fp="3" d="M33 276 V420"/>' +
      '<path data-fp="4" d="M33 420 V564"/>' +
      '<path data-ftrack="4" d="M33 132 V564"/>' +
      "</svg>" +
      '<article class="jnode" data-fs="1" style="top:82px">' +
      '<span class="jno">1</span><div class="jtx"><h4>扫码数据归集</h4>' +
      "<p>消费者与促销员的每一次扫码，把扫码位置与时间回传平台。</p></div></article>" +
      '<article class="jnode" data-fs="2" style="top:226px">' +
      '<span class="jno">2</span><div class="jtx"><h4>比对经销商 / 区域归属</h4>' +
      "<p>以经销商签收归属为基准，比对扫码地是否落在其销售区域。</p></div></article>" +
      '<article class="jnode" data-fs="3" style="top:370px">' +
      '<span class="jno">3</span><div class="jtx"><h4>触发窜货预警</h4>' +
      "<p>扫码地与签收经销商区域不符，自动触发窜货预警。</p></div></article>" +
      '<article class="jnode" data-fs="4" style="top:514px">' +
      '<span class="jno">4</span><div class="jtx"><h4>稽查处理</h4>' +
      "<p>预警记录转入窜货稽查，由业务核实处理。</p></div></article>" +
      '<span data-ftoken></span>' +
      "</section></div>",
    css:
      "#s17 .p17{position:absolute;inset:0}" +
      "#s17 .p17-map{position:absolute;left:0;top:0;width:1096px;height:604px;margin:0;background:#fff;border:1px solid var(--line);overflow:hidden;box-shadow:0 18px 44px rgba(19,43,71,.12)}" +
      "#s17 .p17-map img{position:absolute;left:0;top:-52px;width:1096px;height:auto;display:block}" +
      "#s17 .p17-pulse{position:absolute;left:0;top:0;width:1096px;height:604px;pointer-events:none}" +
      "#s17 .p17-map figcaption{position:absolute;left:14px;bottom:12px;padding:6px 14px;background:rgba(252,250,244,.94);border-left:2px solid var(--gold);font-size:13.5px;letter-spacing:.03em;color:var(--muted)}" +
      "#s17 .p17-chain{position:absolute;left:1156px;top:0;width:576px;height:665px}" +
      "#s17 .p17-svg{position:absolute;left:0;top:0;width:576px;height:665px;overflow:visible;pointer-events:none}" +
      "#s17 .p17-chain [data-fp]{stroke:rgba(0,71,157,.40);stroke-width:1.6}" +
      "#s17 .p17-head{position:absolute;left:0;top:0}" +
      "#s17 .p17-head .eyebrow{font-size:13px;letter-spacing:.26em;color:var(--gold)}" +
      "#s17 .p17-head h3{margin:10px 0 0;font-family:var(--serif);font-weight:400;font-size:25px;letter-spacing:.03em;color:var(--ink)}" +
      "#s17 .jnode{position:absolute;left:0;width:576px;height:100px;background:var(--white);border:1px solid var(--line);box-shadow:0 10px 26px rgba(19,43,71,.05)}" +
      "#s17 .jno{position:absolute;left:16px;top:33px;width:34px;height:34px;border-radius:50%;display:grid;place-items:center;background:var(--paper);border:1px solid rgba(190,151,72,.65);font-family:var(--latin);font-size:13px;color:var(--gold)}" +
      "#s17 .jtx{position:absolute;left:66px;top:14px;right:20px}" +
      "#s17 .jtx h4{margin:0;font-size:19px;font-weight:700;letter-spacing:.02em;color:var(--blue)}" +
      "#s17 .jtx p{margin:6px 0 0;font-size:14.5px;line-height:1.6;color:var(--muted)}" +
      "#s17 .jnode.is-on .jno{background:var(--gold);border-color:var(--gold);color:#fff}",
    motion: function (el, api) {
      var map = el.querySelector(".p17-pulse");
      if (api && api.reduced && api.reduced()) {
        if (map) {
          try { map.pauseAnimations(); } catch (e) { /* 忽略 */ }
        }
        settle(el);
        return null;
      }
      return window.Flow.run(el, { step: 560, flowGap: 0 });
    }
  });

  /* ============================================================
     P18 区域终端覆盖及活跃度分析（地图 + 原稿正文 + 图例）
     ============================================================ */

  slides.push({
    page: 18,
    chapter: 3,
    layout: "coverage-map",
    title: "区域终端覆盖及活跃度分析",
    kicker: "以终端地图作为终端覆盖作战指引",
    html:
      '<div class="p18">' +
      '<figure class="p18-map" data-anim="fade">' +
      '<img src="assets/media/image75.jpg" alt="区域终端分布地图">' +
      '<figcaption>终端地图 · 名称 / 位置 / 数量</figcaption>' +
      "</figure>" +
      '<div class="p18-side">' +
      '<div class="p18-eyebrow" data-anim="fade">TERMINAL&nbsp;COVERAGE&nbsp;MAP</div>' +
      '<section class="cov-card" data-anim="rise">' +
      '<div class="cov-hd"><span class="cov-no">01</span><h4>终端覆盖底图</h4></div>' +
      "<p>通过地图图形式展示选定区域不同类型的所有终端名称、位置和数量，并且以不同颜色区分已经覆盖（已经有过发货记录或扫码记录）的终端名称、位置和数量。</p>" +
      "</section>" +
      '<section class="cov-card" data-anim="rise" data-anim-i="2">' +
      '<div class="cov-hd"><span class="cov-no">02</span><h4>终端活跃度分层</h4></div>' +
      "<p>同时以终端在设定时间段内的进货或扫码的数量区间进行终端活跃度的统计（统计表格式）和显示（地图图形式以同一种已覆盖终端颜色不同的颜色深度来体现）。</p>" +
      "</section>" +
      '<div class="cov-legend" data-anim="fade">' +
      '<span class="cov-tag"><i class="sw sw-on"></i>已覆盖</span>' +
      '<span class="cov-tag"><i class="sw sw-off"></i>未覆盖</span>' +
      '<span class="cov-tag"><i class="sw sw-heat"></i>活跃度<em>颜色越深越高</em></span>' +
      "</div>" +
      '<blockquote class="cov-quote" data-anim="rise" data-anim-i="4">可以此作为终端覆盖作战指引地图。</blockquote>' +
      "</div></div>",
    css:
      "#s18 .p18{position:absolute;inset:0}" +
      "#s18 .p18-map{position:absolute;left:0;top:0;width:1000px;height:600px;margin:0;background:#fff;border:1px solid var(--line);overflow:hidden;box-shadow:0 18px 44px rgba(19,43,71,.12)}" +
      "#s18 .p18-map img{width:100%;height:100%;object-fit:cover;display:block}" +
      "#s18 .p18-map figcaption{position:absolute;left:0;bottom:0;padding:9px 16px;background:rgba(252,250,244,.94);border-top:1px solid rgba(213,221,228,.8);font-size:13.5px;letter-spacing:.04em;color:var(--muted)}" +
      "#s18 .p18-side{position:absolute;left:1052px;top:0;width:680px;height:665px;display:flex;flex-direction:column;justify-content:center;gap:18px}" +
      "#s18 .p18-eyebrow{font-family:var(--latin);font-size:13px;letter-spacing:.26em;color:var(--gold)}" +
      "#s18 .cov-card{position:relative;background:var(--white);border:1px solid var(--line);padding:20px 24px 22px}" +
      "#s18 .cov-card::before{content:'';position:absolute;left:0;top:0;width:38px;height:2px;background:var(--gold)}" +
      "#s18 .cov-hd{display:flex;align-items:baseline;gap:12px;margin-bottom:8px}" +
      "#s18 .cov-hd h4{margin:0;font-size:19px;font-weight:700;letter-spacing:.02em;color:var(--blue)}" +
      "#s18 .cov-no{font-family:var(--latin);font-size:13px;letter-spacing:.14em;color:var(--gold)}" +
      "#s18 .cov-card p{margin:0;font-size:17px;line-height:1.8;color:var(--ink)}" +
      "#s18 .cov-legend{display:flex;align-items:center;gap:22px;padding:12px 18px;background:rgba(228,237,245,.42);border:1px solid rgba(213,221,228,.85)}" +
      "#s18 .cov-tag{display:inline-flex;align-items:center;gap:8px;font-size:14.5px;color:var(--ink)}" +
      "#s18 .cov-tag .sw{width:14px;height:14px;border-radius:50%;display:inline-block}" +
      "#s18 .cov-tag .sw-on{background:#00479D}" +
      "#s18 .cov-tag .sw-off{background:#fff;border:1.5px solid #9AA9B8}" +
      "#s18 .cov-tag .sw-heat{width:30px;height:10px;border-radius:3px;background:linear-gradient(90deg,#C7DAEC,#00479D)}" +
      "#s18 .cov-tag em{font-style:normal;font-size:12.5px;color:var(--muted);margin-left:2px}" +
      "#s18 .cov-quote{margin:0;padding:16px 22px;background:rgba(190,151,72,.08);border-left:3px solid var(--gold);font-size:17px;line-height:1.8;letter-spacing:.02em;color:var(--ink)}"
  });
})();
