/* ============================================================
   V2.2 核心页：封面、三个部分扉页、码安全、奖品合规、封底
   ============================================================ */
(function () {
  "use strict";

  var SECTIONS = [
    ["弥特智能与行业案例", "以码为轴，连接生产、渠道与消费者"],
    ["乳业追溯项目方案", "从赋码采集到全链追溯的实施路径"],
    ["扫码营销与运营", "让每一次扫码都产生业务价值"]
  ];

  var slides = window.DECK_SLIDES = window.DECK_SLIDES || [];

  /* ---------------- P01 封面（全画幅旗舰乳业视觉 + 弥特科技官方徽标） ---------------- */

  slides.push({
    page: 1,
    chapter: 1,
    layout: "cover",
    chrome: false,
    title: "乳业追溯营销项目方案 | 广州弥特智能科技有限公司",
    html:
      '<div class="cover">' +
      '<img class="cover-bg" src="assets/img/cover-hero-bg.png" alt="乳业一物一码全链路追溯营销主视觉">' +
      '<div class="cover-scrim" aria-hidden="true"></div>' +
      '<div class="cover-grid-lines" aria-hidden="true"></div>' +
      '<header class="cover-top" data-anim="fade">' +
        '<img class="cover-logo" src="assets/img/mtscitech-logo-hd.png" alt="彌特科技 MTSCITECH">' +
        '<span class="cover-top-sep" aria-hidden="true"></span>' +
        '<span class="cover-cloud-pill"><b>云码知®</b><i>数字化追溯营销平台</i></span>' +
      '</header>' +
      '<div class="cover-main">' +
        '<div class="cover-eyebrow" data-anim="fade"><i class="dot"></i>SMART DAIRY SOLUTION&nbsp;&nbsp;·&nbsp;&nbsp;乳业行业通用方案</div>' +
        '<p class="cover-subhead" data-anim="rise">乳业全链路数字化</p>' +
        '<h1 class="cover-title"><span data-anim="mask">追溯营销</span><span data-anim="mask">项目方案</span></h1>' +
        '<div class="cover-bar" data-anim="line"></div>' +
        '<p class="cover-desc" data-anim="rise">以「一物一码」为核心底座，贯通产线多级赋码关联、渠道防窜稽查与消费者 / 促销员双端精准激励。</p>' +
        '<div class="cover-pillars" data-anim="rise" data-anim-i="4">' +
          '<div class="cp-item"><b>01</b><div><strong>多级赋码关联</strong><span>PET瓶 / 利乐盒 · 箱 / 裹包 · 托盘</span></div></div>' +
          '<div class="cp-item"><b>02</b><div><strong>全域智能防窜</strong><span>扫码即稽查 · 实时定位异常流向</span></div></div>' +
          '<div class="cp-item"><b>03</b><div><strong>双端精准营销</strong><span>消费者领奖 · 促销员佣金直发</span></div></div>' +
        '</div>' +
      '</div>' +
      '<footer class="cover-foot" data-anim="fade">' +
        '<div class="cover-company">' +
          '<strong>广州弥特智能科技有限公司</strong>' +
          '<i></i>' +
          '<a href="https://www.mtscitech.com/" target="_blank" rel="noopener" data-no-advance>https://www.mtscitech.com</a>' +
          '<i></i>' +
          '<span>400-863-9315</span>' +
        '</div>' +
        '<div class="cover-hint"><span class="cover-hint-key">→</span><span>按方向键或点击任意处开启演示</span></div>' +
      '</footer>' +
      "</div>",
    css:
      "#s01 .cover{position:absolute;inset:0;background:#FAF8F3;overflow:hidden}" +
      "@keyframes coverHeroPan{0%{transform:scale(1.005) translate3d(0,0,0)}100%{transform:scale(1.045) translate3d(-10px,-4px,0)}}" +
      "@keyframes hintNudge{0%,100%{transform:translateX(0)}50%{transform:translateX(4px)}}" +
      "@keyframes coverDotPulse{0%,100%{box-shadow:0 0 0 0 rgba(190,151,72,.55)}65%{box-shadow:0 0 0 7px rgba(190,151,72,0)}}" +
      "#s01 .cover-bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center center;display:block;animation:coverHeroPan 22s ease-in-out infinite alternate}" +
      /* 左侧柔和丝绒光幕：既保留右侧乳品科技大片全部通透感，又让左侧文字与真官方 Logo 具有极高对比度 */
      "#s01 .cover-scrim{position:absolute;inset:0;pointer-events:none;background:" +
        "linear-gradient(96deg,rgba(252,250,245,.94) 0%,rgba(252,250,245,.88) 33%,rgba(252,250,245,.56) 46%,rgba(252,250,245,.08) 57%,transparent 68%)," +
        "linear-gradient(180deg,rgba(255,255,255,.32) 0%,transparent 22%,transparent 82%,rgba(8,26,56,.10) 100%)}" +
      "#s01 .cover-grid-lines{position:absolute;inset:0;pointer-events:none;background:linear-gradient(90deg,transparent 95px,rgba(190,151,72,.14) 95px,rgba(190,151,72,.14) 96px,transparent 96px)}" +
      /* 顶部官方品牌锁版 */
      "#s01 .cover-top{position:absolute;left:96px;top:56px;z-index:4;display:flex;align-items:center;gap:24px}" +
      "#s01 .cover-logo{height:84px;width:auto;display:block;filter:drop-shadow(0 2px 6px rgba(12,28,54,.06))}" +
      "#s01 .cover-top-sep{width:1.5px;height:36px;background:linear-gradient(180deg,transparent,rgba(190,151,72,.78),transparent)}" +
      "#s01 .cover-cloud-pill{display:inline-flex;align-items:center;gap:10px;padding:9px 18px;border-radius:999px;background:rgba(255,255,255,.82);border:1px solid rgba(190,151,72,.45);backdrop-filter:blur(10px);box-shadow:0 6px 18px rgba(1,40,104,.07)}" +
      "#s01 .cover-cloud-pill b{font-size:17px;font-weight:700;letter-spacing:.08em;color:#013895}" +
      "#s01 .cover-cloud-pill i{font-style:normal;font-size:13.5px;letter-spacing:.06em;color:#5B6E84;padding-left:10px;border-left:1px solid rgba(19,43,71,.14)}" +
      /* 左侧主视觉排版区 */
      "#s01 .cover-main{position:absolute;left:96px;top:214px;width:820px;z-index:4}" +
      "#s01 .cover-eyebrow{display:inline-flex;align-items:center;gap:10px;padding:6px 16px;border-radius:999px;background:rgba(1,56,149,.07);border:1px solid rgba(1,56,149,.16);font-family:var(--latin);font-size:13px;font-weight:600;letter-spacing:.22em;color:#013895}" +
      "#s01 .cover-eyebrow .dot{width:7px;height:7px;border-radius:50%;background:var(--gold);animation:coverDotPulse 2.4s ease-out infinite}" +
      "#s01 .cover-subhead{margin:24px 0 0;font-family:var(--serif);font-size:44px;font-weight:400;letter-spacing:.12em;color:#013895;line-height:1.2}" +
      "#s01 .cover-title{margin:10px 0 0;font-family:var(--serif);font-weight:700;font-size:96px;line-height:1.18;letter-spacing:.04em;color:#091A34}" +
      "#s01 .cover-title span{display:block;overflow:hidden;background:linear-gradient(135deg,#071936 0%,#013895 62%,#0E54BD 100%);-webkit-background-clip:text;background-clip:text;color:transparent}" +
      "#s01 .cover-bar{margin-top:30px;width:116px;height:3.5px;border-radius:99px;background:linear-gradient(90deg,#BE9748 0%,#E8C97F 65%,rgba(232,201,127,.15) 100%);transform-origin:left center}" +
      "#s01 .cover-desc{margin:24px 0 0;max-width:650px;font-size:21px;line-height:1.72;letter-spacing:.02em;color:#334860}" +
      /* 三大核心价值毛玻璃胶囊条 */
      "#s01 .cover-pillars{margin-top:36px;display:grid;grid-template-columns:repeat(3,1fr);gap:14px;width:780px}" +
      "#s01 .cp-item{display:flex;align-items:flex-start;gap:12px;padding:15px 16px;border-radius:10px;background:rgba(255,255,255,.78);border:1px solid rgba(1,56,149,.12);border-top:2.5px solid var(--gold);backdrop-filter:blur(12px);box-shadow:0 10px 26px rgba(12,32,68,.07);transition:transform .28s var(--ease),box-shadow .28s ease}" +
      "#s01 .cp-item:hover{transform:translateY(-4px);box-shadow:0 16px 34px rgba(1,48,128,.13)}" +
      "#s01 .cp-item b{font-family:var(--latin);font-size:20px;font-weight:700;line-height:1.1;color:var(--gold)}" +
      "#s01 .cp-item strong{display:block;font-size:16.5px;font-weight:700;color:#0A2244;letter-spacing:.03em}" +
      "#s01 .cp-item span{display:block;margin-top:4px;font-size:12.5px;line-height:1.45;color:#556980}" +
      /* 底部通栏公司署名与演示提示 */
      "#s01 .cover-foot{position:absolute;left:96px;right:96px;bottom:42px;z-index:4;display:flex;align-items:center;justify-content:space-between;padding-top:20px;border-top:1px solid rgba(19,43,71,.12)}" +
      "#s01 .cover-company{display:flex;align-items:center;gap:16px;font-size:15.5px;letter-spacing:.06em;color:#3A4F66}" +
      "#s01 .cover-company strong{font-weight:700;color:#0A2244;letter-spacing:.08em}" +
      "#s01 .cover-company i{width:1px;height:14px;background:rgba(190,151,72,.65)}" +
      "#s01 .cover-company a{font-family:var(--latin);letter-spacing:.06em;color:#013895;text-decoration:none;border-bottom:1px solid rgba(190,151,72,.55);padding-bottom:1px;transition:color .2s}" +
      "#s01 .cover-company a:hover{color:var(--gold)}" +
      "#s01 .cover-company span{font-family:var(--latin);letter-spacing:.06em;color:#556980}" +
      "#s01 .cover-hint{display:flex;align-items:center;gap:10px;padding:7px 16px 7px 10px;border-radius:999px;background:rgba(255,255,255,.78);border:1px solid rgba(190,151,72,.45);backdrop-filter:blur(10px);font-size:14px;letter-spacing:.08em;color:#1D3656;box-shadow:0 6px 18px rgba(1,28,74,.10)}" +
      "#s01 .cover-hint-key{display:inline-grid;place-items:center;width:24px;height:24px;border-radius:50%;background:#013895;color:#F0CE86;font-family:var(--latin);font-size:13px;animation:hintNudge 2.2s ease-in-out infinite}" +
      "[data-motion='off'] #s01 .cover-bg,[data-motion='off'] #s01 .cover-eyebrow .dot,[data-motion='off'] #s01 .cover-hint-key{animation:none!important}"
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
      label: "乳业追溯项目方案",
      topics: "项目组成 · 赋码与采集关联 · 全链条追溯 · 市场稽查",
      range: "P06 — P11", count: 6,
      title: "乳业追溯项目方案规划",
      sub: "从赋码采集到全链追溯的实施路径"
    },
    {
      page: 12, index: 3,
      label: "扫码营销与运营",
      topics: "抽奖流程 · 消费者与促销员 · 窜货预警 · 区域覆盖 · 码安全 · 奖品合规",
      range: "P12 — P19", count: 8,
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
    ".v22-toc-row{position:relative;display:grid;grid-template-columns:84px 1fr auto;align-items:baseline;height:190px;padding:46px 26px 0 30px;border-bottom:1px solid var(--line);cursor:pointer;transition:background .24s ease,padding-left .24s ease}" +
    ".v22-toc-row:hover{background:linear-gradient(90deg,rgba(1,56,149,.045),rgba(190,151,72,.04) 70%,transparent);padding-left:40px}" +
    ".v22-toc-row:hover .v22-toc-h{color:var(--navy)}" +
    ".v22-toc-row:hover .v22-toc-go{opacity:1;transform:translateX(0)}" +
    ".v22-toc-n{font-family:var(--latin);font-size:24px;line-height:1;letter-spacing:.1em;color:var(--gold)}" +
    ".v22-toc-main{min-width:0}" +
    ".v22-toc-h{margin:0;font-family:var(--serif);font-weight:400;font-size:48px;line-height:1.12;letter-spacing:.02em;color:var(--ink);transition:color .22s}" +
    ".v22-toc-k{margin:15px 0 0;font-size:17px;line-height:1.5;letter-spacing:.05em;color:var(--muted)}" +
    ".v22-toc-meta{display:flex;align-items:center;gap:14px;white-space:nowrap}" +
    ".v22-toc-r{font-family:var(--latin);font-size:15px;letter-spacing:.1em;color:var(--muted)}" +
    ".v22-toc-meta i{width:1px;height:12px;background:var(--line)}" +
    ".v22-toc-c{font-size:12.5px;letter-spacing:.12em;color:rgba(105,122,141,.75)}" +
    ".v22-toc-go{margin-left:8px;font-size:16px;color:var(--gold);opacity:.45;transform:translateX(-4px);transition:all .24s ease}" +
    ".v22-toc-row.is-cur .v22-toc-h{color:var(--navy)}" +
    ".v22-toc-row.is-cur .v22-toc-r{color:var(--navy)}" +
    "@keyframes tocMarkIn{from{transform:scaleY(0);opacity:0}to{transform:scaleY(1);opacity:1}}" +
    "@keyframes tocArrow{0%,100%{transform:translateX(0)}50%{transform:translateX(5px)}}" +
    ".v22-toc-row.is-cur .v22-toc-go{opacity:1;animation:tocArrow 2.2s ease-in-out infinite}" +
    ".v22-toc-row.is-cur::before{content:'';position:absolute;left:0;top:44px;width:4px;height:96px;background:linear-gradient(180deg,#E8C77B,var(--gold));transform-origin:top center}" +
    ".slide.is-active .v22-toc-row.is-cur::before{animation:tocMarkIn .78s var(--ease-out) .28s both}" +
    "[data-motion='off'] .v22-toc-row.is-cur::before,[data-motion='off'] .v22-toc-row.is-cur .v22-toc-go{animation:none!important}";

  PARTS.forEach(function (item, order) {
    var rows = PARTS.map(function (sec, i) {
      return '<li class="v22-toc-row' + (i + 1 === item.index ? " is-cur" : "") + '" data-toc-idx="' + i + '" data-no-advance role="button" tabindex="0" data-anim="rise" data-anim-i="' + (i + 3) + '">' +
        '<span class="v22-toc-n">' + String(i + 1).padStart(2, "0") + "</span>" +
        '<div class="v22-toc-main">' +
        '<h3 class="v22-toc-h">' + sec.label + "</h3>" +
        '<p class="v22-toc-k">' + sec.topics + "</p>" +
        "</div>" +
        '<div class="v22-toc-meta"><span class="v22-toc-r">' + sec.range + '</span><i></i><span class="v22-toc-c">' + sec.count + ' 页</span><span class="v22-toc-go" aria-hidden="true">→</span></div>' +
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
      css: order === 0 ? dividerCss : "",
      motion: function (el) {
        if (!el.dataset.tocBound) {
          el.dataset.tocBound = "1";
          Array.prototype.forEach.call(el.querySelectorAll("[data-toc-idx]"), function (row) {
            var jump = function (ev) {
              ev.stopPropagation();
              var idx = Number(row.getAttribute("data-toc-idx"));
              var target = PARTS[idx];
              if (!target || !window.Deck) return;
              if (target.page === item.page) window.Deck.next();
              else window.Deck.go(target.page);
            };
            row.addEventListener("click", jump);
            row.addEventListener("keydown", function (ev) {
              if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); jump(ev); }
            });
          });
        }
        return null;
      }
    });
  });


  /* ---------------- P19 码的安全性保障措施 ---------------- */
  /* 七条措施按「攻击面」归并为三层纵深：生成印制 → 接口访问 → 实物激活。
     升级：左侧盾牌动态防护光环 + 7 卡片悬停聚焦 + 两次激活流光校验条。 */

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
    '<span class="gate-chip"><em>GATE 01 · 第一次激活</em><b>包装产线采集关联</b></span>' +
    '<span class="gate-arrow" aria-hidden="true"><svg viewBox="0 0 38 14" fill="none"><path class="gate-dash" d="M2 7h29" stroke="#BE9748" stroke-width="2" stroke-dasharray="4 3" stroke-linecap="round"/><path d="M27 2.5 33 7l-6 4.5" stroke="#BE9748" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>' +
    '<span class="gate-chip"><em>GATE 02 · 第二次激活</em><b>经销商扫码签收</b></span>' +
    '<span class="gate-arrow" aria-hidden="true"><svg viewBox="0 0 38 14" fill="none"><path class="gate-dash" d="M2 7h29" stroke="#BE9748" stroke-width="2" stroke-dasharray="4 3" stroke-linecap="round"/><path d="M27 2.5 33 7l-6 4.5" stroke="#BE9748" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>' +
    '<span class="gate-out fx-sheen"><i class="gate-ok">✓</i><span>可参与营销活动</span></span>' +
    "</div>" +
    '<p class="gate-note">两次验证缺一不可；未进入生产与发货的码无法参与营销活动。</p>' +
    "</div>";

  slides.push({
    page: 18,
    chapter: 3,
    layout: "security",
    title: "码的安全性保障措施",
    kicker: "从码规则、码包到接口与激活，七道防线",
    html:
      '<div class="sec">' +
      '<aside class="sec-seal" data-anim="zoom">' +
      '<div class="sec-shield-box">' +
        '<svg class="sec-aura" viewBox="0 0 240 240" aria-hidden="true">' +
          '<circle class="sec-ring-out" cx="120" cy="120" r="108" fill="none" stroke="rgba(190,151,72,.45)" stroke-width="1.4" stroke-dasharray="6 6"/>' +
          '<circle class="sec-ring-in" cx="120" cy="120" r="92" fill="rgba(1,56,149,.035)" stroke="rgba(1,56,149,.18)" stroke-width="1.2"/>' +
        '</svg>' +
        '<img src="assets/img/shield.png" alt="码安全盾牌">' +
      '</div>' +
      '<p>7&nbsp;SECURITY<br>LAYERS</p>' +
      '<span class="sec-seal-pill">全链路防伪防刷</span>' +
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
      "#s18 .sec{position:absolute;inset:0;display:grid;grid-template-columns:252px 1fr;column-gap:42px}" +
      "#s18 .sec-seal{margin:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px}" +
      "#s18 .sec-shield-box{position:relative;width:236px;height:236px;display:grid;place-items:center}" +
      "#s18 .sec-aura{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}" +
      "@keyframes secSpin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}" +
      "@keyframes secPulse{0%,100%{transform:scale(.96);opacity:.65}50%{transform:scale(1.03);opacity:1}}" +
      "@keyframes secDash{from{stroke-dashoffset:14}to{stroke-dashoffset:0}}" +
      "#s18 .sec-ring-out{transform-origin:120px 120px;animation:secSpin 26s linear infinite}" +
      "#s18 .sec-ring-in{transform-origin:120px 120px;animation:secPulse 3.6s ease-in-out infinite}" +
      "#s18 .sec-seal img{position:relative;z-index:2;width:176px;height:auto;display:block;filter:drop-shadow(0 16px 28px rgba(19,43,71,.18))}" +
      "#s18 .sec-seal p{margin:0;font-family:var(--latin);font-size:11px;line-height:1.95;letter-spacing:.26em;color:var(--gold);text-align:center}" +
      "#s18 .sec-seal-pill{padding:4px 13px;border-radius:999px;background:rgba(1,56,149,.07);border:1px solid rgba(1,56,149,.18);color:var(--navy);font-size:12.5px;font-weight:700;letter-spacing:.08em}" +
      "#s18 .sec-bands{display:flex;flex-direction:column;justify-content:center}" +
      "#s18 .sec-band{position:relative;border-top:1px solid var(--line);padding:22px 0 24px;display:grid;grid-template-columns:196px 1fr;column-gap:26px}" +
      "#s18 .sec-band:last-child{border-bottom:1px solid var(--line)}" +
      "#s18 .sec-band::before{content:'';position:absolute;left:0;top:-3.5px;width:7px;height:7px;border-radius:50%;background:var(--gold)}" +
      "#s18 .sec-stage{position:relative;padding:2px 0 0 20px}" +
      "#s18 .sec-stage::before{content:'';position:absolute;left:0;top:4px;width:2px;height:46px;background:var(--gold)}" +
      "#s18 .sec-name{margin:0;font-family:var(--serif);font-size:29px;font-weight:400;color:var(--navy);letter-spacing:.05em;line-height:1.25}" +
      "#s18 .sec-tag{display:table;margin:14px 0 0;padding:4px 10px 5px;background:rgba(190,151,72,.10);border:1px solid rgba(190,151,72,.42);border-radius:4px;color:#8A6A22;font-size:11.5px;font-weight:600;letter-spacing:.08em;line-height:1.35}" +
      "#s18 .sec-tiles{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;align-items:start}" +
      "#s18 .sec-band--gate .sec-tiles{grid-template-columns:366px 1fr;column-gap:24px;align-items:center}" +
      "#s18 .sec-tile{background:var(--white);border:1px solid var(--line);border-top:3px solid rgba(1,56,149,.18);border-radius:8px;padding:19px 22px 21px;box-shadow:0 6px 18px rgba(19,43,71,.04);transition:transform .24s ease,border-color .24s ease,box-shadow .24s ease}" +
      "#s18 .sec-tile:hover{transform:translateY(-4px);border-color:rgba(190,151,72,.75);border-top-color:var(--navy);box-shadow:0 16px 32px rgba(1,40,104,.12)}" +
      "#s18 .sec-n{display:block;font-family:var(--latin);font-size:12px;font-weight:700;letter-spacing:.18em;color:var(--gold)}" +
      "#s18 .sec-tile h4{margin:9px 0 0;font-size:20.5px;font-weight:700;color:var(--ink);letter-spacing:.03em;line-height:1.3}" +
      "#s18 .sec-tile p{margin:9px 0 0;font-size:14.5px;line-height:1.72;color:#4A5D71;min-height:3.44em}" +
      "#s18 .sec-gate{display:flex;flex-direction:column;gap:14px;padding:16px 18px;background:rgba(255,255,255,.78);border:1px solid rgba(190,151,72,.38);border-radius:10px}" +
      "#s18 .gate-row{display:flex;align-items:stretch}" +
      "#s18 .gate-chip{flex:1;display:flex;flex-direction:column;justify-content:center;background:#FFFFFF;border:1px solid rgba(1,56,149,.18);border-left:3px solid var(--gold);border-radius:6px;padding:12px 16px;box-shadow:0 4px 12px rgba(19,43,71,.05)}" +
      "#s18 .gate-chip em{font-style:normal;font-family:var(--latin);font-size:10.5px;font-weight:700;letter-spacing:.12em;color:var(--gold);margin-bottom:5px}" +
      "#s18 .gate-chip b{font-size:16px;font-weight:700;color:var(--ink);letter-spacing:.02em}" +
      "#s18 .gate-arrow{flex:0 0 42px;display:grid;place-items:center}" +
      "#s18 .gate-arrow svg{width:36px;height:14px;display:block}" +
      "#s18 .gate-dash{animation:secDash 1.1s linear infinite}" +
      "#s18 .gate-out{flex:0 0 198px;display:flex;align-items:center;justify-content:center;gap:8px;background:linear-gradient(135deg,#0B4BB2,#012D75);color:var(--paper);font-size:15px;font-weight:700;letter-spacing:.04em;border-radius:6px;padding:0 14px;box-shadow:0 8px 20px rgba(1,44,114,.20)}" +
      "#s18 .gate-ok{font-style:normal;display:grid;place-items:center;width:20px;height:20px;border-radius:50%;background:#18A979;color:#FFFFFF;font-size:12px;font-weight:700}" +
      "#s18 .gate-note{position:relative;margin:0;padding-left:14px;font-size:13.5px;line-height:1.58;color:#4B5E73;letter-spacing:.02em}" +
      "#s18 .gate-note::before{content:'';position:absolute;left:0;top:8px;width:5px;height:5px;border-radius:50%;background:var(--gold)}" +
      "body.no-motion #s18 .sec-ring-out,body.no-motion #s18 .sec-ring-in,body.no-motion #s18 .gate-dash{animation:none!important}"
  });

  /* ---------------- P20 营销奖品投放的合规性（5 元税务标尺 + 三场景合规矩阵） ---------------- */

  var P20_ICO_CASH =
    '<svg viewBox="0 0 44 44" fill="none"><rect x="6" y="10" width="32" height="24" rx="5" fill="#EBF6F2" stroke="#188C64" stroke-width="1.8"/><circle cx="22" cy="22" r="6.5" fill="#188C64"/><text x="22" y="25.8" text-anchor="middle" fill="#FFFFFF" font-size="11" font-weight="700" font-family="sans-serif">¥</text></svg>';
  var P20_ICO_REPEAT =
    '<svg viewBox="0 0 44 44" fill="none"><rect x="6" y="10" width="32" height="24" rx="5" fill="#EDF4FC" stroke="#013895" stroke-width="1.8"/><path d="M15 20 A8 8 0 0 1 29 19 M29 24 A8 8 0 0 1 15 25" stroke="#013895" stroke-width="2" stroke-linecap="round"/><path d="M27.5 16.5 L30.2 19.6 L26.3 20.5 M16.5 27.5 L13.8 24.4 L17.7 23.5" fill="#BE9748"/></svg>';
  var P20_ICO_TAX =
    '<svg viewBox="0 0 44 44" fill="none"><path d="M22 7 L35 12 V22 C35 30 29.2 35.4 22 38 C14.8 35.4 9 30 9 22 V12 Z" fill="#FFF7E6" stroke="#BE9748" stroke-width="1.8"/><path d="M17 22.5 L20.5 26 L28 18.2" stroke="#013895" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  slides.push({
    page: 19,
    chapter: 3,
    layout: "compliance",
    title: "营销奖品投放的合规性",
    kicker: "现金红包与实物奖品的税务处理方式",
    note: "以下为原稿税费口径说明，具体执行以财务与税务顾问确认为准。",
    html:
      '<div class="cmp">' +
      '<div class="cmp-ruler" data-anim="fade">' +
        '<div class="cmp-zone cmp-zone--low">' +
          '<span class="cmp-zone-tag">普惠免扣缴区间</span>' +
          '<b>红包金额 &lt; 5 元</b>' +
          '<span>用户无需缴纳个税 · 发放方按规税务申报</span>' +
        '</div>' +
        '<div class="cmp-pivot">' +
          '<div class="cmp-pivot-line"></div>' +
          '<div class="cmp-pivot-badge fx-sheen"><em>税务分界点</em><strong>5 元</strong></div>' +
          '<div class="cmp-pivot-line"></div>' +
        '</div>' +
        '<div class="cmp-zone cmp-zone--high">' +
          '<span class="cmp-zone-tag">依法代扣代缴区间</span>' +
          '<b>红包 / 实物价值 &gt; 5 元</b>' +
          '<span>领奖提交个人信息 · 由服务商统一代扣代缴</span>' +
        '</div>' +
      '</div>' +
      '<div class="cmp-grid">' +
        '<article class="cmp-col cmp-col--1" data-anim="rise">' +
          '<div class="cmp-col-top">' +
            '<span class="cmp-ic">' + P20_ICO_CASH + '</span>' +
            '<span class="cmp-badge cmp-badge--green">用户免税 · 常规申报</span>' +
          '</div>' +
          '<div class="cmp-col-eyebrow">01 · CASH &lt; ¥5</div>' +
          '<h3>小额现金红包</h3>' +
          '<p class="cmp-col-body">大部份设置为红包金额低于 <b>5 元</b>，依法获奖用户无需缴纳所得税，但发放方依然需要进行税务申报。</p>' +
          '<div class="cmp-col-foot">适用：高频普惠扫码红包、拉新动销</div>' +
        '</article>' +
        '<article class="cmp-col cmp-col--2" data-anim="rise" data-anim-i="1">' +
          '<div class="cmp-col-top">' +
            '<span class="cmp-ic">' + P20_ICO_REPEAT + '</span>' +
            '<span class="cmp-badge cmp-badge--blue">价格折让 · 免偶得税</span>' +
          '</div>' +
          '<div class="cmp-col-eyebrow">02 · REPURCHASE DISCOUNT</div>' +
          '<h3>复购现金红包</h3>' +
          '<p class="cmp-col-body">可以设置<b>复购现金红包</b>方式，则此红包的发放具有价格折让特性，不缴纳个人偶然所得税。</p>' +
          '<div class="cmp-col-foot">适用：回头客复购激励、阶梯满购返现</div>' +
        '</article>' +
        '<article class="cmp-col cmp-col--3" data-anim="rise" data-anim-i="2">' +
          '<div class="cmp-col-top">' +
            '<span class="cmp-ic">' + P20_ICO_TAX + '</span>' +
            '<span class="cmp-badge cmp-badge--gold">实名领奖 · 代扣代缴</span>' +
          '</div>' +
          '<div class="cmp-col-eyebrow">03 · CASH &amp; PHYSICAL &gt; ¥5</div>' +
          '<h3>大额红包与实物奖品</h3>' +
          '<ul class="cmp-list">' +
            '<li><b>现金红包 &gt; 5 元：</b>确需缴纳个人所得税的，要求用户在领取奖品时提交相关个人信息，由服务商代扣代缴个人所得税。</li>' +
            '<li><b>实物奖品 &gt; 5 元：</b>获得实物奖品应税价值高于 5 元的，领取时提交个人信息，由服务商代扣代缴个人所得税。</li>' +
          '</ul>' +
          '<div class="cmp-col-foot">奖品价值、发放方式与代扣代缴口径，按活动方案逐项确认。</div>' +
        '</article>' +
      '</div></div>',
    css:
      "#s19 .cmp{position:absolute;inset:0;display:flex;flex-direction:column;gap:24px}" +
      /* 顶部 5 元税务标尺 */
      "#s19 .cmp-ruler{flex:0 0 auto;display:grid;grid-template-columns:1fr 236px 1fr;align-items:center;padding:18px 28px;background:#FFFFFF;border:1px solid rgba(205,216,228,.95);border-radius:12px;box-shadow:0 10px 26px rgba(19,43,71,.06)}" +
      "#s19 .cmp-zone{display:flex;flex-direction:column;gap:5px}" +
      "#s19 .cmp-zone--high{align-items:flex-end;text-align:right}" +
      "#s19 .cmp-zone-tag{display:inline-block;width:fit-content;font-size:12px;font-weight:700;letter-spacing:.08em;padding:3px 10px;border-radius:999px}" +
      "#s19 .cmp-zone--low .cmp-zone-tag{background:#E8F6F0;color:#147553}" +
      "#s19 .cmp-zone--high .cmp-zone-tag{background:#FFF4DF;color:#9A6314}" +
      "#s19 .cmp-zone b{font-size:21px;font-weight:700;color:var(--ink);letter-spacing:.02em;margin-top:2px}" +
      "#s19 .cmp-zone span{font-size:14.5px;color:#52657A}" +
      "#s19 .cmp-pivot{display:flex;align-items:center;justify-content:center;gap:10px}" +
      "#s19 .cmp-pivot-line{flex:1;height:2px;background:linear-gradient(90deg,rgba(24,140,100,.35),var(--gold),rgba(190,151,72,.35))}" +
      "#s19 .cmp-pivot-badge{display:flex;flex-direction:column;align-items:center;justify-content:center;width:118px;height:66px;border-radius:12px;background:linear-gradient(145deg,#0B4BB2,#012D75);color:#FFFFFF;box-shadow:0 10px 22px rgba(1,44,114,.22);border:1.5px solid #F0CE86}" +
      "#s19 .cmp-pivot-badge em{font-style:normal;font-size:11px;letter-spacing:.1em;color:#F0CE86}" +
      "#s19 .cmp-pivot-badge strong{font-family:var(--latin);font-size:24px;line-height:1.15;letter-spacing:.04em}" +
      /* 下方三场景平衡矩阵 */
      "#s19 .cmp-grid{flex:1;min-height:0;display:grid;grid-template-columns:1fr 1fr 1.18fr;gap:24px}" +
      "#s19 .cmp-col{position:relative;display:flex;flex-direction:column;background:#FFFFFF;border:1px solid rgba(205,216,228,.95);border-top:4px solid var(--navy);border-radius:12px;padding:26px 28px 22px;box-shadow:0 10px 26px rgba(19,43,71,.05);transition:transform .24s ease,box-shadow .24s ease,border-color .24s ease}" +
      "#s19 .cmp-col--1{border-top-color:#188C64}" +
      "#s19 .cmp-col--2{border-top-color:#013895}" +
      "#s19 .cmp-col--3{border-top-color:#BE9748}" +
      "#s19 .cmp-col:hover{transform:translateY(-5px);box-shadow:0 20px 42px rgba(1,40,104,.12)}" +
      "#s19 .cmp-col-top{display:flex;align-items:center;justify-content:space-between;margin-bottom:18px}" +
      "#s19 .cmp-ic{width:48px;height:48px;display:grid;place-items:center}" +
      "#s19 .cmp-ic svg{width:44px;height:44px;display:block}" +
      "#s19 .cmp-badge{font-size:12.5px;font-weight:700;letter-spacing:.05em;padding:5px 12px;border-radius:999px}" +
      "#s19 .cmp-badge--green{background:#E8F6F0;color:#147553;border:1px solid rgba(24,140,100,.25)}" +
      "#s19 .cmp-badge--blue{background:#EAF2FC;color:#013895;border:1px solid rgba(1,56,149,.22)}" +
      "#s19 .cmp-badge--gold{background:#FFF5E2;color:#8E5F15;border:1px solid rgba(190,151,72,.38)}" +
      "#s19 .cmp-col-eyebrow{font-family:var(--latin);font-size:12px;font-weight:700;letter-spacing:.18em;color:var(--gold)}" +
      "#s19 .cmp-col h3{margin:8px 0 14px;font-family:var(--serif);font-size:29px;font-weight:700;color:var(--ink);letter-spacing:.02em;line-height:1.25}" +
      "#s19 .cmp-col-body{margin:0;font-size:17px;line-height:1.88;color:#33475C}" +
      "#s19 .cmp-col-body b{color:var(--navy)}" +
      "#s19 .cmp-list{margin:0;padding-left:18px;display:flex;flex-direction:column;gap:12px}" +
      "#s19 .cmp-list li{font-size:15.5px;line-height:1.74;color:#33475C}" +
      "#s19 .cmp-list li::marker{color:var(--gold)}" +
      "#s19 .cmp-list b{color:var(--ink)}" +
      "#s19 .cmp-col-foot{margin-top:auto;padding-top:14px;border-top:1px dashed rgba(205,216,228,.95);font-size:13.5px;line-height:1.55;color:#62758A}"
  });

  /* ---------------- P21 封底（呼应封面节点暗纹 + 三大价值支柱收束） ---------------- */

  slides.push({
    page: 20,
    chapter: 3,
    layout: "closing",
    chrome: false,
    title: "营销系统全链路数字化助力销售增长",
    html:
      '<div class="end">' +
      '<canvas class="end-net" width="680" height="580" aria-hidden="true"></canvas>' +
      '<img class="end-logo" data-anim="fade" src="assets/img/mtscitech-logo-hd.png" alt="彌特科技 MTSCITECH">' +
      '<p class="end-eyebrow" data-anim="fade">THANK&nbsp;YOU&nbsp;&nbsp;·&nbsp;&nbsp;2026</p>' +
      '<h2 class="end-title"><span data-anim="mask">营销系统全链路数字化</span><span data-anim="mask">助力销售增长</span></h2>' +
      '<hr class="end-rule" data-anim="line">' +
      '<p class="end-thanks" data-anim="rise">谢谢聆听</p>' +
      '<div class="end-pillars" data-anim="rise" data-anim-i="2">' +
        '<div class="end-pillar"><b>01</b><div><strong>全链追溯</strong><span>瓶盒—箱包—托盘多级关联与透明流转</span></div></div>' +
        '<div class="end-pillar"><b>02</b><div><strong>智能防窜</strong><span>扫码即稽查 · 实时定位异常流通</span></div></div>' +
        '<div class="end-pillar"><b>03</b><div><strong>精准营销</strong><span>消费者与促销员双端激励闭环</span></div></div>' +
      '</div>' +
      '<div class="end-meta" data-anim="fade"><span>乳业追溯营销项目方案&nbsp;&nbsp;·&nbsp;&nbsp;一物一码数字化解决方案</span><span>广州弥特智能科技有限公司&nbsp;&nbsp;·&nbsp;&nbsp;<a href="https://www.mtscitech.com/" target="_blank" rel="noopener" data-no-advance>https://www.mtscitech.com</a>&nbsp;&nbsp;·&nbsp;&nbsp;400-863-9315</span></div>' +
      "</div>",
    css:
      "#s20 .end{position:absolute;inset:0;background:radial-gradient(58% 62% at 96% 96%,rgba(0,71,157,.07),transparent 62%),radial-gradient(46% 52% at 82% 12%,rgba(190,151,72,.09),transparent 60%),var(--paper);overflow:hidden}" +
      "#s20 .end-net{position:absolute;right:84px;top:210px;width:520px;height:445px;opacity:.92;pointer-events:none}" +
      "#s20 .end-logo{position:absolute;right:104px;top:58px;height:94px;width:auto;display:block;filter:drop-shadow(0 2px 6px rgba(12,28,54,.06))}" +"#s20 .end-meta a{color:var(--navy);text-decoration:none;border-bottom:1px solid rgba(190,151,72,.5)}" +"#s20 .end-meta a:hover{color:var(--gold)}" +
      "#s20 .end-eyebrow{position:absolute;left:104px;top:206px;margin:0;font-family:var(--latin);font-size:13px;letter-spacing:.4em;color:var(--gold)}" +
      "#s20 .end-title{position:absolute;left:100px;top:254px;margin:0;font-family:var(--serif);font-weight:400;font-size:74px;line-height:1.42;letter-spacing:.03em;color:var(--ink);max-width:1160px}" +
      "#s20 .end-title span{display:block;overflow:hidden}" +
      "#s20 .end-rule{position:absolute;left:106px;top:510px;width:150px;height:2px;background:var(--gold);border:0;transform-origin:left center}" +
      "#s20 .end-thanks{position:absolute;left:106px;top:544px;margin:0;font-family:var(--serif);font-size:32px;letter-spacing:.3em;color:var(--blue)}" +
      "#s20 .end-pillars{position:absolute;left:104px;right:104px;bottom:164px;display:grid;grid-template-columns:repeat(3,1fr);gap:24px}" +
      "#s20 .end-pillar{display:flex;align-items:center;gap:16px;padding:18px 22px;background:rgba(255,255,255,.82);border:1px solid rgba(205,216,228,.88);border-left:3px solid var(--gold);border-radius:8px;box-shadow:0 8px 22px rgba(19,43,71,.04)}" +
      "#s20 .end-pillar b{font-family:var(--latin);font-size:24px;font-weight:700;color:var(--gold);line-height:1}" +
      "#s20 .end-pillar strong{display:block;font-size:19px;font-weight:700;color:var(--navy);letter-spacing:.04em}" +
      "#s20 .end-pillar span{display:block;margin-top:4px;font-size:14px;color:var(--muted)}" +
      "#s20 .end-meta{position:absolute;left:104px;right:104px;bottom:68px;display:flex;justify-content:space-between;font-size:14px;letter-spacing:.2em;color:var(--muted);border-top:1px solid var(--line);padding-top:22px}",
    motion: function (el, api) {
      var canvas = el.querySelector(".end-net");
      if (!canvas) return null;
      var ctx = canvas.getContext("2d");
      var w = canvas.width, h = canvas.height;
      var nodes = [], links = [], raf = 0, started = 0;
      for (var i = 0; i < 24; i++) {
        nodes.push({
          x: 50 + ((i * 173 + 67) % (w - 100)),
          y: 50 + ((i * 131 + 43) % (h - 100)),
          r: 2.5 + (i % 4) * 1.1,
          phase: i * 0.72
        });
      }
      nodes.forEach(function (a, i) {
        nodes.slice(i + 1).forEach(function (b) {
          var d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 185) links.push([a, b, d]);
        });
      });
      function draw(t) {
        ctx.clearRect(0, 0, w, h);
        links.forEach(function (l) {
          var alpha = .09 + .16 * (1 - l[2] / 185);
          ctx.strokeStyle = "rgba(1,56,149," + alpha.toFixed(3) + ")";
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.moveTo(l[0].x, l[0].y);
          ctx.lineTo(l[1].x, l[1].y);
          ctx.stroke();
        });
        nodes.forEach(function (n, i) {
          var pulse = .55 + .45 * Math.sin(t * 1.5 + n.phase);
          var r = n.r * (1 + .16 * pulse);
          ctx.beginPath();
          ctx.arc(n.x, n.y, r, 0, 6.2832);
          ctx.fillStyle = i % 3 === 0 ? "rgba(190,151,72," + (.52 + .35 * pulse).toFixed(3) + ")" : "rgba(1,56,149," + (.30 + .28 * pulse).toFixed(3) + ")";
          ctx.fill();
        });
      }
      if (api && api.reduced && api.reduced()) { draw(0.8); return null; }
      function frame(now) {
        if (!started) started = now;
        draw((now - started) / 1000);
        raf = requestAnimationFrame(frame);
      }
      raf = requestAnimationFrame(frame);
      return function () { cancelAnimationFrame(raf); };
    }
  });
})();
