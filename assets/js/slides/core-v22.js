/* ============================================================
   V2.2 核心页：封面、三个部分扉页、码安全、奖品合规、封底
   ============================================================ */
(function () {
  "use strict";

  var SECTIONS = [
    ["弥特智能与行业案例", "以码为轴，连接生产、渠道与消费者"],
    ["兰格格项目方案", "从赋码采集到全链追溯的实施路径"],
    ["扫码营销与运营", "让每一次扫码都产生业务价值"]
  ];

  var slides = window.DECK_SLIDES = window.DECK_SLIDES || [];

  /* ---------------- P01 封面 ---------------- */

  slides.push({
    page: 1,
    chapter: 1,
    layout: "cover",
    chrome: false,
    title: "内蒙古兰格格乳业 · 追溯营销项目方案",
    html:
      '<div class="cover">' +
      '<div class="cover-glow"></div>' +
      '<img class="cover-logo" src="assets/img/logo-blue.png" alt="弥特">' +
      '<div class="cover-eyebrow" data-anim="fade">MTSI · YUNMAZHI&nbsp;&nbsp;®</div>' +
      '<p class="cover-org" data-anim="rise">内蒙古兰格格乳业</p>' +
      '<h1 class="cover-title"><span data-anim="mask">追溯营销</span><span data-anim="mask">项目方案</span></h1>' +
      '<hr class="cover-rule" data-anim="line">' +
      '<p class="cover-line" data-anim="rise">弥特 · 云码知® 数字化追溯营销平台</p>' +
      '<p class="cover-ver" data-anim="fade">V2.2&nbsp;&nbsp;/&nbsp;&nbsp;2026.11.26</p>' +
      '<figure class="cover-panel" data-anim="zoom">' +
      '<img src="assets/img/cover-product.jpg" alt="兰格格 24 菌补充瓶产品">' +
      "</figure>" +
      '<canvas class="cover-net" width="520" height="470" aria-hidden="true"></canvas>' +
      '<div class="cover-hint" data-anim="fade"><span class="cover-hint-key">→</span> 或点击任意处开始</div>' +
      "</div>",
    css:
      "#s01 .cover{position:absolute;inset:0;background:var(--paper);overflow:hidden}" +
      "#s01 .cover-glow{position:absolute;inset:0;background:radial-gradient(circle at 20% 16%,rgba(0,71,157,.06),transparent 44%),radial-gradient(circle at 84% 86%,rgba(190,151,72,.09),transparent 46%)}" +
      "#s01 .cover-logo{position:absolute;left:95px;top:60px;height:126px;width:auto}" +
      "#s01 .cover-eyebrow{position:absolute;left:99px;top:228px;font-family:var(--latin);font-size:14px;letter-spacing:.42em;color:var(--gold)}" +
      "#s01 .cover-org{position:absolute;left:97px;top:268px;margin:0;font-family:var(--serif);font-size:52px;letter-spacing:.06em;color:var(--blue)}" +
      "#s01 .cover-title{position:absolute;left:94px;top:346px;margin:0;font-family:var(--serif);font-weight:400;font-size:104px;line-height:1.34;letter-spacing:.03em;color:var(--ink)}" +
      "#s01 .cover-title span{display:block;overflow:hidden}" +
      "#s01 .cover-rule{position:absolute;left:100px;top:634px;width:720px;height:2px;background:var(--gold);border:0;transform-origin:left center}" +
      "#s01 .cover-line{position:absolute;left:100px;top:672px;margin:0;font-size:25px;letter-spacing:.04em;color:var(--blue)}" +
      "#s01 .cover-ver{position:absolute;left:100px;top:724px;margin:0;font-family:var(--latin);font-size:20px;letter-spacing:.14em;color:var(--muted)}" +
      "#s01 .cover-panel{position:absolute;left:1200px;top:120px;width:560px;height:800px;margin:0;background:var(--navy);overflow:hidden}" +
      "#s01 .cover-panel img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}" +
      "#s01 .cover-panel::after{content:'';position:absolute;inset:0;background:linear-gradient(200deg,rgba(1,56,149,.3),transparent 42%,rgba(1,20,45,.36))}" +
      "#s01 .cover-net{position:absolute;left:790px;top:520px;width:260px;height:235px;opacity:.9;pointer-events:none}" +
      "#s01 .cover-hint{position:absolute;left:96px;bottom:52px;font-size:15px;letter-spacing:.12em;color:var(--muted);display:flex;align-items:center;gap:12px}" +
      "#s01 .cover-hint-key{display:inline-grid;place-items:center;width:26px;height:26px;border:1px solid var(--line);border-radius:50%;color:var(--gold);font-family:var(--latin)}",
    motion: function (el, api) {
      var canvas = el.querySelector(".cover-net");
      if (!canvas) return null;
      var ctx = canvas.getContext("2d");
      var w = canvas.width, h = canvas.height;
      var nodes = [], links = [], raf = 0, started = 0;
      for (var i = 0; i < 22; i++) {
        nodes.push({
          x: 40 + Math.random() * (w - 80),
          y: 40 + Math.random() * (h - 80),
          r: 2.2 + Math.random() * 3.6,
          phase: Math.random() * 6.28
        });
      }
      nodes.forEach(function (a, i) {
        nodes.slice(i + 1).forEach(function (b) {
          var d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 150) links.push([a, b, d]);
        });
      });
      function frame(now) {
        if (!started) started = now;
        var t = (now - started) / 1000;
        ctx.clearRect(0, 0, w, h);
        links.forEach(function (l) {
          var alpha = .10 + .18 * (1 - l[2] / 150);
          ctx.strokeStyle = "rgba(0,71,157," + alpha.toFixed(3) + ")";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(l[0].x, l[0].y);
          ctx.lineTo(l[1].x, l[1].y);
          ctx.stroke();
        });
        nodes.forEach(function (n, i) {
          var pulse = .55 + .45 * Math.sin(t * 1.6 + n.phase);
          var r = n.r * (1 + .18 * pulse);
          ctx.beginPath();
          ctx.arc(n.x, n.y, r, 0, 6.2832);
          ctx.fillStyle = i % 4 === 0 ? "rgba(190,151,72," + (.55 + .35 * pulse).toFixed(3) + ")" : "rgba(1,56,149," + (.35 + .3 * pulse).toFixed(3) + ")";
          ctx.fill();
        });
        raf = requestAnimationFrame(frame);
      }
      if (!api.reduced()) { canvas.style.opacity = "0"; canvas.style.transition = "opacity .9s ease"; setTimeout(function () { canvas.style.opacity = ".9"; }, 500); raf = requestAnimationFrame(frame); }
      return function () { cancelAnimationFrame(raf); };
    }
  });

  /* ---------------- 三个部分扉页（目录页）----------------
     一页只讲一件事：这是目录。左对齐编辑式排版，行内信息为
     「编号 — 章节名 — 该部分包含的页面 — 页码范围」，当前部分用
     左侧金色书签条标记，不再叠加深色卡片与幽灵数字。
     ------------------------------------------------------ */

  var PARTS = [
    {
      page: 2, index: 1,
      label: "弥特智能与行业案例",
      topics: "公司简介 · 乳品行业案例 · 数字化营销流程",
      range: "P02 — P05", count: 4,
      title: "广州弥特智能科技有限公司",
      sub: "一物一码追溯与营销系统服务商"
    },
    {
      page: 6, index: 2,
      label: "兰格格项目方案",
      topics: "项目组成 · 赋码与采集关联 · 全链条追溯 · 案例视频 · 市场稽查",
      range: "P06 — P12", count: 7,
      title: "兰格格项目方案规划",
      sub: "从赋码采集到全链追溯的实施路径"
    },
    {
      page: 13, index: 3,
      label: "扫码营销与运营",
      topics: "抽奖流程 · 消费者与促销员 · 窜货预警 · 区域覆盖 · 码安全 · 奖品合规",
      range: "P13 — P20", count: 8,
      title: "扫码营销活动场景",
      sub: "消费者与促销员的扫码激励设计"
    }
  ];

  /* 该版式需要整幅画面（不受正文框约束），故按舞台坐标绝对定位 */
  var dividerCss =
    ".v22-toc{position:absolute;left:-94px;top:-275px;width:1920px;height:1080px}" +
    ".v22-toc-eyebrow{position:absolute;left:94px;top:148px;margin:0;font-family:var(--latin);font-size:12.5px;letter-spacing:.44em;color:var(--gold)}" +
    ".v22-toc-title{position:absolute;left:89px;top:172px;margin:0;font-family:var(--serif);font-weight:400;font-size:92px;line-height:1.06;letter-spacing:.15em;color:var(--ink)}" +
    ".v22-toc-head{position:absolute;right:94px;top:146px;width:720px;text-align:right}" +
    ".v22-toc-part{margin:0;font-family:var(--latin);font-size:12.5px;letter-spacing:.3em;color:rgba(19,43,71,.42)}" +
    ".v22-toc-part b{font-weight:400;color:var(--gold)}" +
    ".v22-toc-ht{margin:20px 0 0;font-family:var(--serif);font-weight:400;font-size:30px;line-height:1.4;letter-spacing:.04em;color:var(--navy)}" +
    ".v22-toc-hs{margin:9px 0 0;font-size:16px;line-height:1.6;letter-spacing:.05em;color:var(--muted)}" +
    ".v22-toc-gold{position:absolute;left:94px;top:306px;width:120px;height:2px;background:var(--gold);transform-origin:left center}" +
    ".v22-toc-rule{position:absolute;left:94px;top:372px;width:1732px;height:1px;background:var(--line);transform-origin:left center}" +
    ".v22-toc-list{position:absolute;left:94px;top:372px;width:1732px;margin:0;padding:0;list-style:none}" +
    ".v22-toc-row{position:relative;display:grid;grid-template-columns:84px 1fr auto;align-items:baseline;height:190px;padding:46px 0 0 30px;border-bottom:1px solid var(--line)}" +
    ".v22-toc-n{font-family:var(--latin);font-size:24px;line-height:1;letter-spacing:.1em;color:var(--gold)}" +
    ".v22-toc-main{min-width:0}" +
    ".v22-toc-h{margin:0;font-family:var(--serif);font-weight:400;font-size:48px;line-height:1.12;letter-spacing:.02em;color:var(--ink)}" +
    ".v22-toc-k{margin:15px 0 0;font-size:17px;line-height:1.5;letter-spacing:.05em;color:var(--muted)}" +
    ".v22-toc-meta{display:flex;align-items:center;gap:14px;white-space:nowrap}" +
    ".v22-toc-r{font-family:var(--latin);font-size:15px;letter-spacing:.1em;color:var(--muted)}" +
    ".v22-toc-meta i{width:1px;height:12px;background:var(--line)}" +
    ".v22-toc-c{font-size:12.5px;letter-spacing:.12em;color:rgba(105,122,141,.75)}" +
    ".v22-toc-row.is-cur .v22-toc-h{color:var(--navy)}" +
    ".v22-toc-row.is-cur .v22-toc-r{color:var(--navy)}" +
    ".v22-toc-row.is-cur::before{content:'';position:absolute;left:0;top:44px;width:4px;height:96px;background:var(--gold)}";

  PARTS.forEach(function (item, order) {
    var rows = PARTS.map(function (sec, i) {
      return '<li class="v22-toc-row' + (i + 1 === item.index ? " is-cur" : "") + '" data-anim="rise" data-anim-i="' + (i + 3) + '">' +
        '<span class="v22-toc-n">' + String(i + 1).padStart(2, "0") + "</span>" +
        '<div class="v22-toc-main">' +
        '<h3 class="v22-toc-h">' + sec.label + "</h3>" +
        '<p class="v22-toc-k">' + sec.topics + "</p>" +
        "</div>" +
        '<div class="v22-toc-meta"><span class="v22-toc-r">' + sec.range + '</span><i></i><span class="v22-toc-c">' + sec.count + " 页</span></div>" +
        "</li>";
    }).join("");

    slides.push({
      page: item.page,
      chapter: item.index,
      layout: "section-divider",
      hideTitle: true,
      title: item.title,
      html:
        '<div class="v22-toc">' +
        '<p class="v22-toc-eyebrow" data-anim="fade">CONTENTS</p>' +
        '<h2 class="v22-toc-title" data-anim="mask">目录</h2>' +
        '<div class="v22-toc-gold" data-anim="line"></div>' +
        '<div class="v22-toc-head">' +
        '<p class="v22-toc-part" data-anim="fade">PART&nbsp;&nbsp;<b>' + String(item.index).padStart(2, "0") + '</b>&nbsp;&nbsp;/&nbsp;&nbsp;03</p>' +
        '<p class="v22-toc-ht" data-anim="rise">' + item.title + "</p>" +
        '<p class="v22-toc-hs" data-anim="fade">' + item.sub + "</p>" +
        "</div>" +
        '<div class="v22-toc-rule" data-anim="line"></div>' +
        '<ol class="v22-toc-list">' + rows + "</ol>" +
        "</div>",
      css: order === 0 ? dividerCss : ""
    });
  });


  /* ---------------- P19 码的安全性保障措施 ---------------- */
  /* 七条措施按「攻击面」归并为三层纵深：生成印制 → 接口访问 → 实物激活。
     版式：左盾牌徽记 + 右侧三条分层的横向条目带，编号 01–07 保持原稿顺序。 */

  var SECURITY = [
    ["码规则", "以数字+字母+特殊符号生成营销码，大幅提升营销码的防破解安全性。"],
    ["码包加密", "系统生成营销码后加密形成码包供印刷使用；扫码回传后由系统解密，再进入正常抽奖流程。"],
    ["印刷授权", "供印刷厂使用的码包单独加密，只有解密后才能正常印刷，避免多手传递造成码包泄漏。"],
    ["接口限流", "微信扫码接口在网络层对同一 IP 的并发请求数量设限，有效防止程序暴力破解。"],
    ["异常报警", "系统记录非正常扫码，按参数触发报警，可把异常 openid、IP 加入黑名单。"],
    ["频次限制", "对每一个微信 openid 设置每日最高扫码次数上限。"],
    ["两次激活", "包装采集与经销商扫码签收两次验证激活，未进入生产与发货的码无法参与营销活动。"]
  ];

  var SEC_GROUPS = [
    { name: "生成与印制", tag: "防伪造 · 防泄漏", items: [0, 1, 2] },
    { name: "接口与访问", tag: "防暴破 · 防刷量", items: [3, 4, 5] },
    { name: "实物与激活", tag: "防提前扫码", items: [6] }
  ];

  var SEC_GATE =
    '<div class="sec-gate" data-anim="fade">' +
    '<div class="gate-row">' +
    '<span class="gate-chip"><em>第 一 次</em><b>包装采集</b></span>' +
    '<span class="gate-arrow"><svg viewBox="0 0 28 12" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M0 6h23"/><path d="M18 1.5 23 6l-5 4.5"/></svg></span>' +
    '<span class="gate-chip"><em>第 二 次</em><b>经销商扫码签收</b></span>' +
    '<span class="gate-arrow"><svg viewBox="0 0 28 12" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M0 6h23"/><path d="M18 1.5 23 6l-5 4.5"/></svg></span>' +
    '<span class="gate-out">可参与营销活动</span>' +
    "</div>" +
    '<p class="gate-note">两次验证缺一不可；未进入生产与发货的码无法参与营销活动。</p>' +
    "</div>";

  slides.push({
    page: 19,
    chapter: 3,
    layout: "security",
    title: "码的安全性保障措施",
    kicker: "从码规则、码包到接口与激活，七道防线",
    html:
      '<div class="sec">' +
      '<aside class="sec-seal" data-anim="zoom">' +
      '<img src="assets/img/shield.png" alt="码安全盾牌">' +
      '<p>7&nbsp;SECURITY<br>LAYERS</p>' +
      "</aside>" +
      '<div class="sec-bands">' +
      SEC_GROUPS.map(function (g) {
        var single = g.items.length === 1;
        return '<section class="sec-band' + (single ? " sec-band--gate" : "") + '">' +
          '<div class="sec-stage" data-anim="rise">' +
          '<h3 class="sec-name">' + g.name + "</h3>" +
          '<p class="sec-tag">' + g.tag + "</p></div>" +
          '<div class="sec-tiles">' +
          g.items.map(function (idx) {
            return '<article class="sec-tile" data-anim="rise">' +
              '<span class="sec-n">' + String(idx + 1).padStart(2, "0") + "</span>" +
              "<h4>" + SECURITY[idx][0] + "</h4>" +
              "<p>" + SECURITY[idx][1] + "</p></article>";
          }).join("") +
          (single ? SEC_GATE : "") +
          "</div></section>";
      }).join("") +
      "</div></div>",
    css:
      "#s19 .sec{position:absolute;inset:0;display:grid;grid-template-columns:236px 1fr;column-gap:46px}" +
      "#s19 .sec-seal{margin:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px}" +
      "#s19 .sec-seal img{width:192px;height:auto;display:block;filter:drop-shadow(0 16px 28px rgba(19,43,71,.16))}" +
      "#s19 .sec-seal p{margin:0;font-family:var(--latin);font-size:10.5px;line-height:2.1;letter-spacing:.26em;color:var(--gold);text-align:center}" +
      "#s19 .sec-bands{display:flex;flex-direction:column;justify-content:center}" +
      "#s19 .sec-band{position:relative;border-top:1px solid var(--line);padding:24px 0 26px;display:grid;grid-template-columns:200px 1fr;column-gap:26px}" +
      "#s19 .sec-band:last-child{border-bottom:1px solid var(--line)}" +
      "#s19 .sec-band::before{content:'';position:absolute;left:0;top:-3px;width:7px;height:7px;border-radius:50%;background:var(--gold)}" +
      "#s19 .sec-stage{position:relative;padding:2px 0 0 20px}" +
      "#s19 .sec-stage::before{content:'';position:absolute;left:0;top:4px;width:2px;height:46px;background:var(--gold)}" +
      "#s19 .sec-name{margin:0;font-family:var(--serif);font-size:30px;font-weight:400;color:var(--navy);letter-spacing:.05em;line-height:1.25}" +
      "#s19 .sec-tag{display:table;margin:15px 0 0;padding:4px 10px 5px;background:rgba(190,151,72,.10);border:1px solid rgba(190,151,72,.42);color:#8A6A22;font-size:11px;letter-spacing:.08em;line-height:1.35}" +
      "#s19 .sec-tiles{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;align-items:start}" +
      "#s19 .sec-band--gate .sec-tiles{grid-template-columns:396px 1fr;column-gap:26px;align-items:center}" +
      "#s19 .sec-tile{background:var(--white);border:1px solid var(--line);border-radius:2px;padding:21px 22px 23px}" +
      "#s19 .sec-n{display:block;font-family:var(--latin);font-size:12px;letter-spacing:.18em;color:var(--gold)}" +
      "#s19 .sec-tile h4{margin:10px 0 0;font-size:21px;font-weight:700;color:var(--ink);letter-spacing:.03em;line-height:1.3}" +
      "#s19 .sec-tile p{margin:10px 0 0;font-size:14.5px;line-height:1.74;color:#4A5D71;min-height:3.48em}" +
      "#s19 .sec-gate{display:flex;flex-direction:column;gap:15px}" +
      "#s19 .gate-row{display:flex;align-items:stretch}" +
      "#s19 .gate-chip{flex:1;display:flex;flex-direction:column;justify-content:center;background:var(--white);border:1px solid var(--line);border-radius:2px;padding:11px 18px}" +
      "#s19 .gate-chip em{font-style:normal;font-family:var(--latin);font-size:10px;letter-spacing:.16em;color:var(--gold);margin-bottom:6px}" +
      "#s19 .gate-chip b{font-size:16px;font-weight:700;color:var(--ink);letter-spacing:.03em}" +
      "#s19 .gate-arrow{flex:0 0 42px;display:grid;place-items:center;color:var(--gold)}" +
      "#s19 .gate-arrow svg{width:28px;height:12px;display:block}" +
      "#s19 .gate-out{flex:0 0 186px;display:grid;place-items:center;background:var(--navy);color:var(--paper);font-size:15px;font-weight:700;letter-spacing:.05em;border-radius:2px;padding:0 12px}" +
      "#s19 .gate-note{position:relative;margin:0;padding-left:14px;font-size:13px;line-height:1.6;color:var(--muted);letter-spacing:.02em}" +
      "#s19 .gate-note::before{content:'';position:absolute;left:0;top:8px;width:5px;height:5px;border-radius:50%;background:var(--gold)}"
  });

  /* ---------------- P20 营销奖品投放的合规性 ---------------- */

  slides.push({
    page: 20,
    chapter: 3,
    layout: "compliance",
    title: "营销奖品投放的合规性",
    kicker: "现金红包与实物奖品的税务处理方式",
    note: "以下为原稿税费口径说明，具体执行以财务与税务顾问确认为准。",
    html:
      '<div class="cmp">' +
      '<div class="cmp-axis" data-anim="fade">' +
      '<div class="axis-side"><b>红包金额 &lt; 5 元</b><span>无需缴纳所得税；发放方仍需进行税务申报</span></div>' +
      '<div class="axis-mark"><i></i><em>5 元</em><i></i></div>' +
      '<div class="axis-side axis-right"><b>红包金额 &gt; 5 元</b><span>领取时提交个人信息，由服务商代扣代缴个人所得税</span></div>' +
      "</div>" +
      '<div class="cmp-cards">' +
      '<section class="cmp-card" data-anim="rise">' +
      '<div class="cmp-head"><span class="eyebrow">01&nbsp;&nbsp;/&nbsp;&nbsp;CASH</span><h3>现金红包奖品</h3></div>' +
      '<ul>' +
      '<li>大部份设置为红包金额低于 5 元，依法获奖用户无需缴纳所得税，但发放方依然需要进行税务申报。</li>' +
      '<li>可以设置复购现金红包方式，则此红包的发放具有价格折让特性，不缴纳个人偶然所得税。</li>' +
      '<li>对于大于 5 元、确需缴纳个人所得税的现金红包，要求用户在领取奖品时提交相关个人信息，由服务商代扣代缴个人所得税。</li>' +
      "</ul></section>" +
      '<section class="cmp-card" data-anim="rise" data-anim-i="2">' +
      '<div class="cmp-head"><span class="eyebrow">02&nbsp;&nbsp;/&nbsp;&nbsp;PHYSICAL</span><h3>实物奖品</h3></div>' +
      '<ul><li>获得实物奖品应税价值高于 5 元的，要求用户在领取奖品时提交相关个人信息，由服务商代扣代缴个人所得税。</li></ul>' +
      '<p class="cmp-note">奖品价值、发放方式与代扣代缴口径，按活动方案逐项确认。</p>' +
      "</section></div></div>",
    css:
      "#s20 .cmp{position:absolute;inset:0;display:flex;flex-direction:column;gap:26px}" +
      "#s20 .cmp-axis{flex:0 0 auto;display:flex;align-items:center;gap:22px;padding:18px 26px;background:var(--white);border:1px solid var(--line);border-top:2px solid var(--gold)}" +
      "#s20 .axis-side{flex:1;display:flex;flex-direction:column;gap:6px}" +
      "#s20 .axis-side b{font-size:17px;color:var(--blue);letter-spacing:.02em}" +
      "#s20 .axis-side span{font-size:14.5px;color:var(--muted);line-height:1.6}" +
      "#s20 .axis-right{text-align:right;align-items:flex-end}" +
      "#s20 .axis-mark{flex:0 0 150px;display:flex;align-items:center;gap:8px;justify-content:center}" +
      "#s20 .axis-mark i{flex:1;height:1px;background:var(--line)}" +
      "#s20 .axis-mark em{font-style:normal;font-family:var(--latin);font-size:19px;letter-spacing:.06em;color:var(--gold);white-space:nowrap}" +
      "#s20 .cmp-cards{flex:1;display:grid;grid-template-columns:1.32fr 1fr;gap:34px;align-items:center}" +
      "#s20 .cmp-card{position:relative;background:var(--white);border:1px solid var(--line);padding:34px 38px}" +
      "#s20 .cmp-card::before{content:'';position:absolute;left:0;top:0;width:44px;height:2px;background:var(--gold)}" +
      "#s20 .cmp-head{margin-bottom:22px}" +
      "#s20 .cmp-head h3{margin:10px 0 0;font-family:var(--serif);font-size:30px;font-weight:400;color:var(--blue);letter-spacing:.03em}" +
      "#s20 .cmp-card ul{margin:0;padding-left:20px}" +
      "#s20 .cmp-card li{font-size:17.5px;line-height:1.86;color:var(--ink);margin-bottom:14px}" +
      "#s20 .cmp-card li::marker{color:var(--gold)}" +
      "#s20 .cmp-note{margin:22px 0 0;font-size:15px;line-height:1.7;color:var(--muted)}"
  });

  /* ---------------- P21 封底 ---------------- */

  slides.push({
    page: 21,
    chapter: 3,
    layout: "closing",
    chrome: false,
    title: "营销系统全链路数字化助力销售增长",
    html:
      '<div class="end">' +
      '<img class="end-logo" src="assets/img/logo-blue.png" alt="弥特">' +
      '<p class="end-eyebrow" data-anim="fade">THANK&nbsp;YOU&nbsp;&nbsp;·&nbsp;&nbsp;2026</p>' +
      '<h2 class="end-title"><span data-anim="mask">营销系统全链路数字化</span><span data-anim="mask">助力销售增长</span></h2>' +
      '<hr class="end-rule" data-anim="line">' +
      '<p class="end-thanks" data-anim="rise">谢谢聆听</p>' +
      
      '<div class="end-meta" data-anim="fade"><span>内蒙古兰格格乳业&nbsp;&nbsp;·&nbsp;&nbsp;追溯营销项目方案&nbsp;&nbsp;V2.2</span><span>广州弥特智能科技有限公司</span></div>' +
      "</div>",
    css:
      "#s21 .end{position:absolute;inset:0;background:radial-gradient(58% 62% at 96% 96%,rgba(0,71,157,.07),transparent 62%),radial-gradient(46% 52% at 82% 12%,rgba(190,151,72,.08),transparent 60%),var(--paper);overflow:hidden}" +
      "#s21 .end-logo{position:absolute;right:104px;top:62px;height:112px;width:auto}" +
      "#s21 .end-eyebrow{position:absolute;left:104px;top:264px;margin:0;font-family:var(--latin);font-size:13px;letter-spacing:.4em;color:var(--gold)}" +
      "#s21 .end-title{position:absolute;left:100px;top:312px;margin:0;font-family:var(--serif);font-weight:400;font-size:72px;line-height:1.46;letter-spacing:.03em;color:var(--ink);max-width:1320px}" +
      "#s21 .end-title span{display:block;overflow:hidden}" +
      "#s21 .end-rule{position:absolute;left:106px;top:664px;width:150px;height:2px;background:var(--gold);border:0;transform-origin:left center}" +
      "#s21 .end-thanks{position:absolute;left:106px;top:702px;margin:0;font-family:var(--serif);font-size:30px;letter-spacing:.3em;color:var(--blue)}" +
      "#s21 .end-meta{position:absolute;left:104px;right:104px;bottom:78px;display:flex;justify-content:space-between;font-size:14px;letter-spacing:.2em;color:var(--muted);border-top:1px solid var(--line);padding-top:22px}"
  });
})();
