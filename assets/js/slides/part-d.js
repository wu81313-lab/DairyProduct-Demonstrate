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
     P14 扫码抽奖营销流程（消费者 5 步 / 促销员 7 步 · 定制动态图标 + 悬停放大）
     ============================================================ */

  var P14_ICONS = {
    cScan:
      '<svg class="p14-svg" viewBox="0 0 64 64" fill="none">' +
      '<ellipse cx="32" cy="48" rx="19" ry="7" fill="#0B4BB2" stroke="#013895" stroke-width="1.8"/>' +
      '<path d="M13 38 V48 C13 52 51 52 51 48 V38 Z" fill="#0E56C0" stroke="#013895" stroke-width="1.8"/>' +
      '<ellipse cx="32" cy="38" rx="19" ry="6.5" fill="#EBF3FD" stroke="#013895" stroke-width="1.8"/>' +
      '<rect x="24" y="34.5" width="5" height="5" rx="1" fill="#013895"/>' +
      '<rect x="35" y="34.5" width="5" height="5" rx="1" fill="#013895"/>' +
      '<rect x="29.8" y="37" width="4.4" height="3.2" rx=".8" fill="#BE9748"/>' +
      '<path d="M17 14 H23 M17 14 V20 M47 14 H41 M47 14 V20 M17 29 V23 M47 29 V23" stroke="#BE9748" stroke-width="2.2" stroke-linecap="round"/>' +
      '<line class="p14-anim-scan" x1="19" y1="22" x2="45" y2="22" stroke="#18A979" stroke-width="2.4" stroke-linecap="round"/>' +
      '</svg>',
    cWheel:
      '<svg class="p14-svg" viewBox="0 0 64 64" fill="none">' +
      '<rect x="16" y="8" width="32" height="48" rx="6" fill="#FFFFFF" stroke="#013895" stroke-width="2"/>' +
      '<rect x="20" y="13" width="24" height="36" rx="2.5" fill="#F4F8FE"/>' +
      '<g class="p14-anim-spin" style="transform-origin:32px 30px">' +
      '<circle cx="32" cy="30" r="10.5" fill="#FFF7E3" stroke="#BE9748" stroke-width="2"/>' +
      '<path d="M32 19.5 V40.5 M21.5 30 H42.5" stroke="#BE9748" stroke-width="1.4" opacity=".65"/>' +
      '<circle cx="32" cy="30" r="3.4" fill="#013895"/>' +
      '</g>' +
      '<path d="M32 15.5 L34.6 20 H29.4 Z" fill="#C93B2B"/>' +
      '<rect x="27" y="51.5" width="10" height="2" rx="1" fill="#013895" opacity=".45"/>' +
      '</svg>',
    cRegion:
      '<svg class="p14-svg" viewBox="0 0 64 64" fill="none">' +
      '<ellipse cx="32" cy="49" rx="20" ry="6.5" fill="#EBF3FD" stroke="#9AB5D8" stroke-width="1.5"/>' +
      '<circle class="p14-anim-radar" cx="32" cy="49" r="10" stroke="#BE9748" stroke-width="1.6" style="transform-origin:32px 49px"/>' +
      '<path d="M32 11 C22.6 11 16 18.2 16 26.8 C16 37.5 32 49 32 49 C32 49 48 37.5 48 26.8 C48 18.2 41.4 11 32 11 Z" fill="#013895"/>' +
      '<circle cx="32" cy="26" r="7.5" fill="#FFFFFF"/>' +
      '<path d="M28.5 26.2 L31 28.8 L36 23.5" stroke="#BE9748" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>' +
      '</svg>',
    cRule:
      '<svg class="p14-svg" viewBox="0 0 64 64" fill="none">' +
      '<rect x="10" y="13" width="32" height="38" rx="5" fill="#FFFFFF" stroke="#013895" stroke-width="2"/>' +
      '<path d="M16 23 H36 M16 32 H36 M16 41 H30" stroke="#BFD3EB" stroke-width="2.4" stroke-linecap="round"/>' +
      '<circle class="p14-anim-slide" cx="24" cy="23" r="3.4" fill="#013895"/>' +
      '<circle class="p14-anim-slide2" cx="31" cy="32" r="3.4" fill="#BE9748"/>' +
      '<circle cx="22" cy="41" r="3.4" fill="#18A979"/>' +
      '<g class="p14-anim-float">' +
      '<circle cx="46" cy="41" r="11" fill="#F5D78E" stroke="#BE9748" stroke-width="1.8"/>' +
      '<path d="M46 34.5 L48 39 L52.8 39.5 L49.1 42.6 L50.2 47.2 L46 44.7 L41.8 47.2 L42.9 42.6 L39.2 39.5 L44 39 Z" fill="#013895"/>' +
      '</g>' +
      '</svg>',
    cGift:
      '<svg class="p14-svg" viewBox="0 0 64 64" fill="none">' +
      '<rect x="14" y="25" width="36" height="28" rx="5" fill="#C93B2B" stroke="#9B2317" stroke-width="1.8"/>' +
      '<path d="M14 33 Q32 42 50 33" stroke="#F4D387" stroke-width="2.2" fill="none"/>' +
      '<circle cx="32" cy="38" r="6" fill="#F5D78E" stroke="#BE9748" stroke-width="1.4"/>' +
      '<text x="32" y="42" text-anchor="middle" fill="#9B2317" font-size="10.5" font-weight="700" font-family="sans-serif">¥</text>' +
      '<g class="p14-anim-float">' +
      '<circle cx="32" cy="14" r="7" fill="#F5D78E" stroke="#BE9748" stroke-width="1.6"/>' +
      '<text x="32" y="17.8" text-anchor="middle" fill="#013895" font-size="10" font-weight="700" font-family="sans-serif">¥</text>' +
      '</g>' +
      '<path class="p14-anim-pulse" d="M15 16 L18 19 M49 16 L46 19" stroke="#BE9748" stroke-width="2" stroke-linecap="round"/>' +
      '</svg>',
    pApp:
      '<svg class="p14-svg" viewBox="0 0 64 64" fill="none">' +
      '<rect x="17" y="9" width="30" height="46" rx="6" fill="#FFFFFF" stroke="#0C4F82" stroke-width="2"/>' +
      '<rect x="21" y="15" width="22" height="32" rx="2.5" fill="#EDF5FC"/>' +
      '<circle class="p14-anim-pulse" cx="32" cy="30" r="8" fill="#0C4F82" style="transform-origin:32px 30px"/>' +
      '<path d="M28.5 30.5 C28.5 27.5 31.5 27 32 30 C32.5 33 35.5 32.5 35.5 29.5" stroke="#F5D78E" stroke-width="2.2" stroke-linecap="round"/>' +
      '<rect x="27.5" y="50.5" width="9" height="2" rx="1" fill="#0C4F82" opacity=".45"/>' +
      '</svg>',
    pAuth:
      '<svg class="p14-svg" viewBox="0 0 64 64" fill="none">' +
      '<rect x="10" y="14" width="36" height="36" rx="5" fill="#FFFFFF" stroke="#0C4F82" stroke-width="2"/>' +
      '<circle cx="24" cy="27" r="5" fill="#D5E5F6" stroke="#0C4F82" stroke-width="1.6"/>' +
      '<path d="M16 41 C16 36 19.5 34 24 34 C28.5 34 32 36 32 41" fill="#0C4F82"/>' +
      '<path d="M35 24 H41 M35 30 H40" stroke="#9EB5CF" stroke-width="2" stroke-linecap="round"/>' +
      '<g class="p14-anim-pulse" style="transform-origin:46px 40px">' +
      '<path d="M46 28 L55 32 V40 C55 46 50.8 50 46 52 C41.2 50 37 46 37 40 V32 Z" fill="#BE9748" stroke="#FFFFFF" stroke-width="1.8"/>' +
      '<path d="M42.5 40.5 L45 43 L50 37.5" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>' +
      '</g>' +
      '</svg>',
    pEntry:
      '<svg class="p14-svg" viewBox="0 0 64 64" fill="none">' +
      '<rect x="11" y="12" width="42" height="34" rx="6" fill="#FFFFFF" stroke="#0C4F82" stroke-width="2"/>' +
      '<rect x="16" y="18" width="14" height="10" rx="2.5" fill="#E3EFFA"/>' +
      '<rect x="34" y="18" width="14" height="10" rx="2.5" fill="#FFF4D6" stroke="#BE9748" stroke-width="1.5"/>' +
      '<rect x="16" y="32" width="32" height="8" rx="2.5" fill="#0C4F82"/>' +
      '<text x="32" y="38.2" text-anchor="middle" fill="#FFFFFF" font-size="6.5" font-weight="700" font-family="sans-serif">扫码抽奖</text>' +
      '<g class="p14-anim-float">' +
      '<circle cx="45" cy="45" r="7.5" fill="#BE9748" opacity=".22"/>' +
      '<path d="M43 39 L43 52 L46.4 48.8 L49 54 L51.2 52.8 L48.6 47.7 L53 47.4 Z" fill="#013895" stroke="#FFFFFF" stroke-width="1.2"/>' +
      '</g>' +
      '</svg>',
    pScan:
      '<svg class="p14-svg" viewBox="0 0 64 64" fill="none">' +
      '<path d="M14 22 V14 H22 M42 14 H50 V22 M50 42 V50 H42 M22 50 H14 V42" stroke="#0C4F82" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<rect x="22" y="22" width="8" height="8" rx="1.2" fill="#013895"/><rect x="24.5" y="24.5" width="3" height="3" fill="#FFFFFF"/>' +
      '<rect x="34" y="22" width="8" height="8" rx="1.2" fill="#013895"/><rect x="36.5" y="24.5" width="3" height="3" fill="#FFFFFF"/>' +
      '<rect x="22" y="34" width="8" height="8" rx="1.2" fill="#013895"/><rect x="24.5" y="36.5" width="3" height="3" fill="#FFFFFF"/>' +
      '<rect x="34" y="34" width="4" height="4" rx=".8" fill="#BE9748"/><rect x="38.5" y="38.5" width="3.5" height="3.5" rx=".8" fill="#0C4F82"/>' +
      '<line class="p14-anim-scan" x1="16" y1="32" x2="48" y2="32" stroke="#BE9748" stroke-width="2.5" stroke-linecap="round"/>' +
      '</svg>',
    pRegion:
      '<svg class="p14-svg" viewBox="0 0 64 64" fill="none">' +
      '<rect x="11" y="15" width="42" height="34" rx="5" fill="#F4F8FE" stroke="#0C4F82" stroke-width="1.8"/>' +
      '<path d="M11 29 H53 M28 15 V49" stroke="#C7D9EE" stroke-width="1.5" stroke-dasharray="3 2"/>' +
      '<circle class="p14-anim-radar" cx="38" cy="27" r="7" stroke="#BE9748" stroke-width="1.6" style="transform-origin:38px 27px"/>' +
      '<circle cx="38" cy="27" r="4.5" fill="#BE9748"/>' +
      '<rect x="15" y="34" width="10" height="10" rx="2" fill="#0C4F82"/>' +
      '<path d="M18 39 L19.6 40.6 L22.8 37.2" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>' +
      '</svg>',
    pRule:
      '<svg class="p14-svg" viewBox="0 0 64 64" fill="none">' +
      '<rect x="11" y="12" width="42" height="40" rx="5" fill="#FFFFFF" stroke="#0C4F82" stroke-width="2"/>' +
      '<rect class="p14-anim-bar1" x="18" y="31" width="6.5" height="14" rx="2" fill="#9BBCE0"/>' +
      '<rect class="p14-anim-bar2" x="28.5" y="24" width="6.5" height="21" rx="2" fill="#0C4F82"/>' +
      '<rect class="p14-anim-bar3" x="39" y="18" width="6.5" height="27" rx="2" fill="#BE9748"/>' +
      '<path d="M16 46 H48" stroke="#0C4F82" stroke-width="1.6" stroke-linecap="round"/>' +
      '</svg>',
    pGift:
      '<svg class="p14-svg" viewBox="0 0 64 64" fill="none">' +
      '<rect x="11" y="23" width="42" height="29" rx="5" fill="#0C4F82" stroke="#013895" stroke-width="1.8"/>' +
      '<rect x="37" y="33" width="16" height="9" rx="3" fill="#F5D78E" stroke="#BE9748" stroke-width="1.4"/>' +
      '<circle cx="42" cy="37.5" r="2" fill="#013895"/>' +
      '<g class="p14-anim-float">' +
      '<circle cx="28" cy="15" r="7.5" fill="#F5D78E" stroke="#BE9748" stroke-width="1.6"/>' +
      '<text x="28" y="18.8" text-anchor="middle" fill="#013895" font-size="10.5" font-weight="700" font-family="sans-serif">¥</text>' +
      '</g>' +
      '<path d="M18 33 H30 M18 39 H26" stroke="#A6C8EB" stroke-width="2" stroke-linecap="round"/>' +
      '</svg>'
  };

  var P14_LANES = [
    {
      cls: "lane--c",
      no: "01",
      role: "消费者端",
      title: "消费者扫码营销",
      sub: "微信小程序<br>5 步极速领奖",
      nodes: [
        { ic: "cScan", t: "扫描瓶盖内码", d: "消费者用微信扫描瓶盖内码" },
        { ic: "cWheel", t: "跳转小程序抽奖", d: "微信直达品牌抽奖小程序页" },
        { ic: "cRegion", t: "判断产品与区域", d: "按 SKU 与销售区域精准匹配" },
        { ic: "cRule", t: "按规则赋奖", d: "依预设策略实时判定奖级" },
        { ic: "cGift", t: "奖品推送发放", d: "红包直推小程序自主领取" }
      ]
    },
    {
      cls: "lane--p",
      no: "02",
      role: "促销员端",
      title: "促销员扫码营销",
      sub: "渠道小程序<br>身份核验激励",
      nodes: [
        { ic: "pApp", t: "打开营销小程序", d: "进入渠道促销员小程序" },
        { ic: "pAuth", t: "验证促销员身份", d: "核验资质与归属门店", badge: "身份门禁" },
        { ic: "pEntry", t: "选择扫码抽奖", d: "点击「扫码抽奖」入口" },
        { ic: "pScan", t: "扫描瓶盖内码", d: "调起微信扫码读取内码" },
        { ic: "pRegion", t: "判断产品与区域", d: "核对 SKU 与销售区域" },
        { ic: "pRule", t: "按规则赋奖", d: "匹配促销员激励政策" },
        { ic: "pGift", t: "奖品推送发放", d: "佣金直发账户随时提现" }
      ]
    }
  ];

  slides.push({
    page: 14,
    chapter: 3,
    layout: "flow-dual-lane",
    title: "扫码抽奖营销流程",
    kicker: "消费者 5 步 · 促销员 7 步，两条链路依次演示",
    html:
      '<div class="p14">' +
      P14_LANES.map(function (lane, li) {
        var isP = li === 1;
        return (
          '<section class="p14-lane ' + lane.cls + '" data-flow>' +
            '<div class="p14-pillar" data-fhold>' +
              '<div class="p14-pillar-top"><span class="p14-no">' + lane.no + '</span><span class="p14-role">' + lane.role + '</span></div>' +
              '<h3 class="p14-pillar-t">' + lane.title + '</h3>' +
              '<p class="p14-pillar-s">' + lane.sub + '</p>' +
            '</div>' +
            '<div class="p14-track' + (isP ? ' p14-track--7' : ' p14-track--5') + '">' +
              lane.nodes.map(function (nd, ni) {
                var edge = ni === 0 ? " is-first" : (ni === lane.nodes.length - 1 ? " is-last" : "");
                return (
                  (ni > 0 ? '<span class="p14-chev" style="--ci:' + (ni - 1) + '" data-fs="' + (ni + 1) + '" aria-hidden="true"><i></i></span>' : "") +
                  '<article class="p14-card' + edge + (nd.badge ? ' is-gate' : '') + '" data-fs="' + (ni + 1) + '" data-no-advance>' +
                    '<div class="p14-card-head">' +
                      '<span class="p14-step">STEP ' + (li + 1) + '.' + (ni + 1) + '</span>' +
                      (nd.badge ? '<span class="p14-gate-tag">' + nd.badge + '</span>' : '') +
                    '</div>' +
                    '<div class="p14-ic-box">' + P14_ICONS[nd.ic] + '</div>' +
                    '<h4>' + nd.t + '</h4>' +
                    '<p>' + nd.d + '</p>' +
                  '</article>'
                );
              }).join("") +
            '</div>' +
          '</section>'
        );
      }).join("") +
      '<div class="p14-foot" data-anim="fade">' +
        '<div class="p14-sum">' +
          '<span class="p14-sum-badge">双端共用引擎</span>' +
          '<p class="p14-hint"><b>消费者 5 步直达</b> 降低领奖门槛<i>·</i><b>促销员前置身份核验</b> 防冒领套利<i>·</i><b>共用区域与规则中台</b> 实时控费防窜</p>' +
        '</div>' +
        '<button type="button" class="flow-replay" data-action="replay">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">' +
        '<path d="M4 12a8 8 0 1 0 2.6-5.9"/><path d="M4 4v5h5"/></svg>重播流程</button>' +
      '</div></div>',
    css:
      "#s14 .p14{position:absolute;inset:0;display:flex;flex-direction:column;gap:20px}" +
      "#s14 .p14-lane{flex:1;min-height:0;display:flex;align-items:stretch;gap:14px;position:relative}" +
      "#s14 .p14-lane:hover{z-index:20}" +
      /* 左侧角色锚点柱 */
      "#s14 .p14-pillar{flex:0 0 186px;border-radius:10px;padding:22px 18px;display:flex;flex-direction:column;justify-content:center;color:#FFFFFF;position:relative;overflow:hidden;box-shadow:0 12px 26px rgba(1,36,92,.14)}" +
      "#s14 .lane--c .p14-pillar{background:linear-gradient(155deg,#0B4BB2 0%,#013080 100%)}" +
      "#s14 .lane--p .p14-pillar{background:linear-gradient(155deg,#13426B 0%,#0A2542 100%)}" +
      "#s14 .p14-pillar::after{content:'';position:absolute;left:0;right:0;bottom:0;height:4px;background:linear-gradient(90deg,#F2D086,#BE9748)}" +
      "#s14 .p14-pillar-top{display:flex;align-items:center;justify-content:space-between;margin-bottom:14px}" +
      "#s14 .p14-no{font-family:var(--latin);font-size:28px;font-weight:700;line-height:1;color:#F0CE86}" +
      "#s14 .p14-role{font-size:12px;font-weight:700;letter-spacing:.08em;padding:3px 9px;border-radius:99px;background:rgba(255,255,255,.15);border:1px solid rgba(255,255,255,.22);color:#FFFFFF}" +
      "#s14 .p14-pillar-t{margin:0;font-size:20px;font-weight:700;line-height:1.3;letter-spacing:.02em;color:#FFFFFF}" +
      "#s14 .p14-pillar-s{margin:10px 0 0;font-size:13px;line-height:1.5;color:rgba(226,238,255,.82)}" +
      /* 节点卡片轨 */
      "#s14 .p14-track{flex:1;min-width:0;display:flex;align-items:stretch;gap:6px}" +
      "#s14 .p14-card{position:relative;flex:1;min-width:0;display:flex;flex-direction:column;align-items:center;text-align:center;padding:16px 14px 16px;background:#FFFFFF;border:1px solid rgba(205,216,228,.92);border-top:3px solid rgba(1,56,149,.22);border-radius:10px;box-shadow:0 6px 18px rgba(19,43,71,.05);cursor:pointer;transform-origin:center center;transition:transform .28s cubic-bezier(.22,1,.36,1),box-shadow .28s ease,border-color .24s ease,opacity .22s ease}" +
      "#s14 .lane--p .p14-card{padding:14px 9px 14px;border-top-color:rgba(190,151,72,.52)}" +
      "#s14 .p14-card.is-gate{background:linear-gradient(180deg,#FFFDF7 0%,#FFFFFF 100%);border-top-color:#BE9748}" +
      "#s14 .p14-card.is-first{transform-origin:left center}" +
      "#s14 .p14-card.is-last{transform-origin:right center}" +
      "#s14 .p14:has(.p14-card:hover) .p14-card:not(:hover){opacity:.55}" +
      "#s14 .lane--c .p14-card:hover{z-index:40;transform:scale(1.2);border-color:var(--gold);border-top-color:var(--navy);box-shadow:0 24px 52px rgba(1,36,92,.22)}" +
      "#s14 .lane--p .p14-card:hover{z-index:40;transform:scale(1.26);border-color:var(--gold);border-top-color:var(--gold);box-shadow:0 24px 52px rgba(1,36,92,.24)}" +
      "#s14 .p14-card-head{width:100%;display:flex;align-items:center;justify-content:space-between;gap:4px;margin-bottom:8px}" +
      "#s14 .p14-step{font-family:var(--latin);font-size:11.5px;font-weight:700;letter-spacing:.1em;color:var(--gold)}" +
      "#s14 .p14-gate-tag{font-size:10.5px;font-weight:700;padding:2px 6px;border-radius:4px;background:rgba(190,151,72,.16);color:#8A631B;border:1px solid rgba(190,151,72,.45);white-space:nowrap}" +
      "#s14 .p14-ic-box{width:76px;height:76px;border-radius:16px;display:grid;place-items:center;background:radial-gradient(120% 120% at 25% 15%,#FFFFFF 0%,#F4F8FD 72%,#E7F0FA 100%);border:1px solid rgba(1,56,149,.12);box-shadow:0 6px 14px rgba(1,36,92,.06);margin:4px 0 12px}" +
      "#s14 .lane--p .p14-ic-box{width:66px;height:66px;border-radius:14px;margin:2px 0 10px}" +
      "#s14 .p14-svg{width:80%;height:80%;display:block;overflow:visible}" +
      "#s14 .p14-card h4{margin:0;font-size:19.5px;font-weight:700;color:var(--ink);line-height:1.28;letter-spacing:.01em}" +
      "#s14 .lane--p .p14-card h4{font-size:17px}" +
      "#s14 .p14-card p{margin:7px 0 0;font-size:14.5px;line-height:1.5;color:#51647A}" +
      "#s14 .lane--p .p14-card p{font-size:13.2px;line-height:1.45}" +
      /* 节点间动态金箭头 */
      "#s14 .p14-chev{flex:0 0 14px;display:grid;place-items:center;pointer-events:none}" +
      "#s14 .p14-chev i{width:8px;height:8px;border-top:2px solid var(--gold);border-right:2px solid var(--gold);transform:rotate(45deg);opacity:.85;animation:p14Chev 2.2s ease-in-out calc(var(--ci,0) * .22s) infinite}" +
      /* 底部总结条与重播按钮 */
      "#s14 .p14-foot{flex:0 0 48px;display:flex;align-items:center;justify-content:space-between;gap:16px;padding:0 18px;background:#FFFFFF;border:1px solid var(--line);border-left:4px solid var(--gold);border-radius:6px;box-shadow:0 4px 14px rgba(19,43,71,.04)}" +
      "#s14 .p14-sum{display:flex;align-items:center;gap:14px;min-width:0}" +
      "#s14 .p14-sum-badge{flex:0 0 auto;font-size:12.5px;font-weight:700;letter-spacing:.06em;color:#FFFFFF;background:var(--navy);padding:4px 12px;border-radius:99px}" +
      "#s14 .p14-hint{margin:0;font-size:14.5px;color:#394C62;letter-spacing:.01em;white-space:nowrap}" +
      "#s14 .p14-hint b{color:var(--ink);font-weight:700}" +
      "#s14 .p14-hint i{font-style:normal;color:var(--gold);font-weight:700;margin:0 10px}" +
      /* 图标专属微动效 */
      "@keyframes p14Scan{0%,100%{transform:translateY(-5px);opacity:.45}50%{transform:translateY(5px);opacity:1}}" +
      "@keyframes p14Spin{0%{transform:rotate(0deg)}100%{transform:rotate(360deg)}}" +
      "@keyframes p14Float{0%,100%{transform:translateY(0)}50%{transform:translateY(-3.5px)}}" +
      "@keyframes p14Radar{0%{transform:scale(.7);opacity:.85}100%{transform:scale(1.22);opacity:0}}" +
      "@keyframes p14Slide{0%,100%{transform:translateX(0)}50%{transform:translateX(5px)}}" +
      "@keyframes p14Slide2{0%,100%{transform:translateX(0)}50%{transform:translateX(-5px)}}" +
      "@keyframes p14Pulse{0%,100%{transform:scale(.95);opacity:.82}50%{transform:scale(1.06);opacity:1}}" +
      "@keyframes p14Bar{0%,100%{transform:scaleY(.84)}50%{transform:scaleY(1)}}" +
      "@keyframes p14Chev{0%,100%{opacity:.45;transform:rotate(45deg) translate(0,0)}50%{opacity:1;transform:rotate(45deg) translate(1.5px,-1.5px)}}" +
      "#s14 .p14-anim-scan{animation:p14Scan 2.0s ease-in-out infinite}" +
      "#s14 .p14-anim-spin{animation:p14Spin 8s linear infinite}" +
      "#s14 .p14-anim-float{animation:p14Float 2.4s ease-in-out infinite}" +
      "#s14 .p14-anim-radar{animation:p14Radar 2.2s ease-out infinite}" +
      "#s14 .p14-anim-slide{animation:p14Slide 2.6s ease-in-out infinite}" +
      "#s14 .p14-anim-slide2{animation:p14Slide2 2.6s ease-in-out infinite}" +
      "#s14 .p14-anim-pulse{animation:p14Pulse 2.2s ease-in-out infinite}" +
      "#s14 .p14-anim-bar1{transform-box:fill-box;transform-origin:bottom;animation:p14Bar 2.1s ease-in-out infinite}" +
      "#s14 .p14-anim-bar2{transform-box:fill-box;transform-origin:bottom;animation:p14Bar 2.1s .3s ease-in-out infinite}" +
      "#s14 .p14-anim-bar3{transform-box:fill-box;transform-origin:bottom;animation:p14Bar 2.1s .6s ease-in-out infinite}" +
      "body.no-motion #s14 .p14-svg *,body.no-motion #s14 .p14-chev i{animation:none!important}" +
      "@media (prefers-reduced-motion:reduce){#s14 .p14-svg *,#s14 .p14-chev i{animation:none!important}}",
    motion: function (el, api) {
      if (api && api.reduced && api.reduced()) { settle(el); return null; }
      return window.Flow.run(el, { step: 360, flowGap: 900, tokenDuration: 700 });
    }
  });

  /* ============================================================
     P15 消费者扫码营销（4 张手机界面 + 流向引导）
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
      '<span class="shot-flow" aria-hidden="true"><i></i></span>' +
      '<button class="shot" type="button" data-action="app" data-kind="consumer" data-state="prize" data-anim="rise" data-anim-i="1" aria-label="打开消费者小程序原型：中奖">' +
      '<span class="shot-img"><img src="assets/media/image65.png" alt="中奖界面"></span>' +
      '<span class="shot-cap"><span class="cap-a"><b>02</b>中奖</span><span class="cap-b">进入原型&nbsp;→</span></span></button>' +
      '<span class="shot-flow" aria-hidden="true"><i></i></span>' +
      '<button class="shot" type="button" data-action="app" data-kind="consumer" data-state="trace" data-anim="rise" data-anim-i="2" aria-label="打开消费者小程序原型：防伪溯源">' +
      '<span class="shot-img"><img src="assets/media/image66.png" alt="防伪溯源界面"></span>' +
      '<span class="shot-cap"><span class="cap-a"><b>03</b>防伪溯源</span><span class="cap-b">进入原型&nbsp;→</span></span></button>' +
      '<span class="shot-flow" aria-hidden="true"><i></i></span>' +
      '<button class="shot" type="button" data-action="app" data-kind="consumer" data-state="cashout" data-anim="rise" data-anim-i="3" aria-label="打开消费者小程序原型：提现">' +
      '<span class="shot-img"><img src="assets/media/image67.png" alt="提现界面"></span>' +
      '<span class="shot-cap"><span class="cap-a"><b>04</b>提现</span><span class="cap-b">进入原型&nbsp;→</span></span></button>' +
      "</div></div>",
    css:
      "#s15 .p15{position:absolute;inset:0}" +
      "#s15 .p15-lead{position:absolute;left:0;top:4px;margin:0;padding-left:18px;border-left:3px solid var(--gold);font-size:18px;line-height:1.5;letter-spacing:.02em;color:var(--ink)}" +
      "#s15 .p15-row{position:absolute;left:0;top:56px;width:1732px;display:flex;justify-content:center;align-items:flex-start;gap:24px}" +
      "#s15 .shot-flow{flex:0 0 38px;height:552px;display:grid;place-items:center;pointer-events:none}" +
      "#s15 .shot-flow i{width:13px;height:13px;border-top:2px solid var(--gold);border-right:2px solid var(--gold);transform:rotate(45deg);opacity:.72;animation:p15Flow 2.4s ease-in-out infinite}" +
      "#s15 .shot-flow:nth-of-type(2) i{animation-delay:.35s}#s15 .shot-flow:nth-of-type(3) i{animation-delay:.7s}" +
      "@keyframes p15Flow{0%,100%{opacity:.4;transform:rotate(45deg) translate(0,0)}50%{opacity:1;transform:rotate(45deg) translate(2px,-2px)}}" +
      "@keyframes tipBreath{0%,100%{box-shadow:0 0 0 0 rgba(190,151,72,.32)}55%{box-shadow:0 0 0 8px rgba(190,151,72,0)}}" +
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
      "#s15 .shot-tip{display:inline-flex;align-items:center;gap:8px;height:30px;padding:0 14px;border:1px solid rgba(190,151,72,.5);border-radius:999px;color:#8A6A2C;font-size:13px;letter-spacing:.04em;background:rgba(190,151,72,.08);animation:tipBreath 2.8s ease-out infinite}" +
      "[data-motion='off'] #s15 .shot-tip,[data-motion='off'] #s15 .shot-flow i{animation:none!important}" +
      "#s15 .shot-tip svg{width:13px;height:13px;flex:none}" +
      "#s15 .p15-tip{position:absolute;right:0;top:2px}"
  });

  /* ============================================================
     P16 数字化营销-促销员扫码促销（5 张手机界面 + 流向引导）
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
      '<span class="shot-flow" aria-hidden="true"><i></i></span>' +
      '<button class="shot" type="button" data-action="app" data-kind="promoter" data-state="home" data-anim="rise" data-anim-i="1" aria-label="打开促销员小程序原型：工作台">' +
      '<span class="shot-img"><img src="assets/media/image69.png" alt="工作台界面"></span>' +
      '<span class="shot-cap"><span class="cap-a"><b>02</b>工作台</span><span class="cap-b">进入原型&nbsp;→</span></span></button>' +
      '<span class="shot-flow" aria-hidden="true"><i></i></span>' +
      '<button class="shot" type="button" data-action="app" data-kind="promoter" data-state="prize" data-anim="rise" data-anim-i="2" aria-label="打开促销员小程序原型：中奖">' +
      '<span class="shot-img"><img src="assets/media/image70.png" alt="中奖界面"></span>' +
      '<span class="shot-cap"><span class="cap-a"><b>03</b>中奖</span><span class="cap-b">进入原型&nbsp;→</span></span></button>' +
      '<span class="shot-flow" aria-hidden="true"><i></i></span>' +
      '<button class="shot" type="button" data-action="app" data-kind="promoter" data-state="rank" data-anim="rise" data-anim-i="3" aria-label="打开促销员小程序原型：佣金排行">' +
      '<span class="shot-img"><img src="assets/media/image71.png" alt="佣金排行榜界面"></span>' +
      '<span class="shot-cap"><span class="cap-a"><b>04</b>佣金排行</span><span class="cap-b">进入原型&nbsp;→</span></span></button>' +
      '<span class="shot-flow" aria-hidden="true"><i></i></span>' +
      '<button class="shot" type="button" data-action="app" data-kind="promoter" data-state="verify" data-anim="rise" data-anim-i="4" aria-label="打开促销员小程序原型：终端核销">' +
      '<span class="shot-img"><img src="assets/media/image72.png" alt="终端核销界面"></span>' +
      '<span class="shot-cap"><span class="cap-a"><b>05</b>终端核销</span><span class="cap-b">进入原型&nbsp;→</span></span></button>' +
      "</div></div>",
    css:
      "#s16 .p16{position:absolute;inset:0}" +
      "#s16 .p16-eyebrow{position:absolute;left:0;top:44px;font-family:var(--latin);font-size:13px;letter-spacing:.26em;color:var(--gold)}" +
      "#s16 .p16-row{position:absolute;left:0;top:88px;width:1732px;display:flex;justify-content:center;align-items:flex-start;gap:18px}" +
      "#s16 .shot-flow{flex:0 0 28px;height:472px;display:grid;place-items:center;pointer-events:none}" +
      "#s16 .shot-flow i{width:11px;height:11px;border-top:2px solid var(--gold);border-right:2px solid var(--gold);transform:rotate(45deg);opacity:.72;animation:p15Flow 2.4s ease-in-out infinite}" +
      "#s16 .shot-flow:nth-of-type(2) i{animation-delay:.28s}#s16 .shot-flow:nth-of-type(3) i{animation-delay:.56s}#s16 .shot-flow:nth-of-type(4) i{animation-delay:.84s}" +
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
      "#s16 .shot-tip{display:inline-flex;align-items:center;gap:8px;height:30px;padding:0 14px;border:1px solid rgba(190,151,72,.5);border-radius:999px;color:#8A6A2C;font-size:13px;letter-spacing:.04em;background:rgba(190,151,72,.08);animation:tipBreath 2.8s ease-out infinite}" +
      "[data-motion='off'] #s16 .shot-tip,[data-motion='off'] #s16 .shot-flow i{animation:none!important}" +
      "#s16 .shot-tip svg{width:13px;height:13px;flex:none}" +
      "#s16 .p16-tip{position:absolute;right:0;top:33px}"
  });

  /* ============================================================
     P17 消费者和促销员每一次扫码都在帮我们进行窜货预警判断
     瓷白暖纸 3D 浮雕全国省份态势图 + 跨省飞线 + 雷达预警 + 悬停交互 HUD
     ============================================================ */

  var P17_PROVS = [{"n":"北京","f":"北京市","x":709.5,"y":281.5,"lx":709.5,"ly":271.5,"l":"mid","s":274,"st":"二级中度预警","nt":"京津冀边界流通交叉 · 自动比对归属","d":"M718.5,270.4L719.9,268.8L714.1,269.0L710.1,264.3L707.1,266.6L708.6,268.8L701.4,273.0L704.2,276.8L699.0,280.8L700.3,287.1L707.8,286.4L710.6,288.2L711.3,285.8L714.2,285.5L715.6,282.6L713.3,279.1L719.6,276.1L717.1,271.7L718.5,270.4Z"},{"n":"天津","f":"天津市","x":719.4,"y":291.9,"lx":733.4,"ly":297.9,"l":"norm","s":4,"st":"区域流通正常","nt":"扫码落点与授权经销商区域一致","d":"M725.2,287.0L726.7,284.3L723.6,284.7L721.5,280.1L724.1,277.4L719.8,275.1L717.7,278.1L718.3,284.3L714.4,285.2L716.4,292.4L715.2,297.9L721.1,300.1L726.1,297.6L725.0,295.6L727.1,294.9L728.8,289.1L722.8,288.3L725.2,287.0Z"},{"n":"河北","f":"河北省","x":691.4,"y":310.9,"lx":701.4,"ly":324.9,"l":"low","s":68,"st":"低频关注","nt":"偶发跨区带货扫码 · 处于安全阈值内","d":"M719.6,269.2L717.5,273.6L724.1,277.4L721.4,279.4L723.6,284.7L726.7,284.3L725.8,287.7L734.1,293.2L734.6,289.8L738.4,289.4L741.7,285.3L743.5,277.3L746.9,275.7L742.3,267.6L739.0,268.2L734.1,264.7L737.2,257.0L727.7,257.9L724.7,252.5L726.6,250.6L725.8,247.5L723.9,248.1L719.3,240.1L710.7,244.3L710.1,250.7L705.0,251.0L703.1,254.5L700.0,252.4L693.9,258.5L690.2,258.5L689.5,251.2L686.3,251.0L683.0,256.4L683.7,260.4L680.0,261.9L681.8,264.7L679.8,266.9L686.1,277.0L688.5,277.2L682.2,282.6L687.7,284.3L690.0,288.5L688.3,296.0L683.4,296.6L683.1,301.2L680.3,304.4L680.5,308.6L683.8,309.8L687.9,316.8L684.5,324.8L684.9,329.2L681.6,331.7L685.0,336.5L699.0,339.8L701.1,337.2L705.3,337.7L702.4,332.8L706.6,327.7L709.0,319.6L711.9,318.9L712.6,315.6L713.9,317.1L717.4,311.1L724.5,310.1L727.6,305.5L729.2,301.7L727.3,302.0L725.3,298.5L721.1,300.1L715.2,297.9L716.4,292.4L714.4,285.2L711.3,285.8L710.6,288.2L707.8,286.4L703.0,288.0L699.2,284.9L700.5,283.8L699.0,280.8L704.2,276.8L701.4,273.0L708.6,268.8L707.1,266.6L709.8,264.4L714.1,269.0L719.6,269.2ZM717.9,277.8L713.3,279.1L716.0,284.6L718.3,284.3L717.9,277.8ZM725.4,287.4L722.6,288.0L725.4,287.4Z"},{"n":"山西","f":"山西省","x":669.9,"y":315.6,"lx":661.9,"ly":325.6,"l":"norm","s":4,"st":"区域流通正常","nt":"扫码落点与授权经销商区域一致","d":"M648.2,365.1L661.8,360.7L664.4,357.3L667.3,357.2L667.1,353.9L675.4,354.4L684.7,347.3L685.0,336.5L681.6,331.7L684.9,329.2L684.5,324.8L687.9,316.8L683.8,309.8L680.5,308.6L680.2,305.3L683.1,301.2L682.1,297.9L689.2,294.4L690.0,288.5L687.7,284.3L682.2,282.6L688.5,277.2L686.1,277.0L683.7,271.8L683.2,275.0L678.0,278.1L672.3,278.3L669.4,281.5L664.6,280.5L661.2,290.1L656.3,289.9L655.0,293.3L652.7,293.9L653.9,295.3L650.6,308.1L646.7,312.2L650.5,321.3L646.3,329.5L650.0,349.8L646.2,361.1L648.2,365.1Z"},{"n":"内蒙古","f":"内蒙古自治区","x":657.1,"y":272.8,"lx":643.1,"ly":290.8,"l":"origin","s":0,"st":"兰格格产源基地","nt":"乌兰察布核心生产基地 · 赋码发往全国","d":"M503.2,242.9L509.0,260.1L506.5,263.1L513.5,271.3L513.2,276.4L516.9,273.7L518.2,276.2L520.3,273.7L521.5,275.4L522.4,272.7L532.0,272.5L533.8,275.4L532.7,281.9L524.5,287.2L533.2,290.6L535.7,294.9L539.5,295.0L540.6,301.8L543.5,300.9L544.5,304.5L549.4,306.4L552.8,303.1L550.2,300.1L557.2,297.8L563.2,300.3L567.0,296.9L575.2,295.7L576.3,302.1L567.6,310.6L568.8,314.3L566.9,316.0L567.3,318.6L576.0,325.4L593.8,319.6L596.0,303.2L602.8,296.3L604.8,296.3L607.0,301.4L602.6,312.7L609.7,314.2L619.2,321.4L627.7,320.6L627.7,315.2L629.3,317.0L630.8,315.4L629.2,312.8L630.4,309.4L639.5,299.0L639.2,296.6L642.6,296.3L641.8,293.8L647.1,296.3L652.5,291.2L652.1,294.4L654.8,293.5L656.3,289.9L661.2,290.1L664.6,280.5L669.4,281.5L672.3,278.3L677.4,278.4L683.2,275.0L680.0,262.2L683.7,260.4L683.0,256.4L686.3,251.0L689.5,251.2L690.2,258.5L693.9,258.5L700.0,252.4L703.1,254.5L705.0,251.0L710.1,250.7L710.7,244.3L719.3,240.1L723.9,248.1L725.8,247.5L726.6,250.6L724.7,252.5L728.1,258.3L736.8,257.5L738.6,253.0L735.3,244.1L737.7,241.0L741.6,242.9L745.4,250.1L748.4,243.5L757.1,236.6L760.5,236.6L762.4,232.6L767.1,231.8L767.1,229.4L771.7,230.5L775.3,228.1L775.2,225.7L778.4,225.0L778.7,219.4L774.4,218.4L776.3,216.0L773.4,208.7L769.8,204.2L761.8,209.4L757.9,200.3L758.9,194.7L755.2,189.2L751.8,188.9L753.1,184.7L757.8,187.2L759.4,185.2L762.8,187.7L762.4,182.4L765.7,179.2L763.1,174.8L768.7,172.1L768.2,169.2L764.9,168.2L766.1,170.4L762.7,172.6L760.4,168.0L755.5,164.8L769.9,144.7L772.7,150.7L773.6,149.7L773.5,135.5L777.1,133.7L774.8,120.8L778.8,113.3L777.6,110.9L779.4,106.2L769.2,99.4L767.6,103.8L763.7,106.1L757.1,105.6L750.9,108.0L745.6,98.1L746.6,95.2L740.4,92.6L738.9,95.9L736.8,96.0L731.3,92.9L735.7,86.2L734.3,83.3L726.6,84.2L720.7,92.1L721.5,94.7L727.5,94.4L728.8,99.6L728.1,103.0L723.5,107.3L717.3,126.7L719.6,126.8L719.9,129.6L706.7,140.7L695.8,137.3L689.3,157.3L689.9,160.9L687.2,162.7L691.9,169.1L694.8,165.9L699.8,165.0L706.0,168.0L709.5,162.1L716.8,161.5L729.6,171.3L732.6,178.5L727.5,180.3L722.6,178.4L711.6,183.6L708.3,183.2L708.2,186.4L700.6,188.3L698.4,196.2L693.1,201.4L681.6,203.6L673.2,213.8L665.1,213.1L660.7,210.0L655.3,210.7L651.0,221.1L657.2,230.5L647.9,236.4L638.9,247.0L625.8,251.2L611.2,250.7L585.3,263.9L580.1,262.8L580.2,259.6L568.4,259.4L554.2,253.9L551.5,249.9L541.7,247.0L527.5,247.9L503.2,242.9Z"},{"n":"辽宁","f":"辽宁省","x":780.2,"y":242.6,"lx":784.2,"ly":246.6,"l":"norm","s":4,"st":"区域流通正常","nt":"扫码落点与授权经销商区域一致","d":"M786.8,271.5L793.5,270.8L798.0,260.5L806.8,252.7L805.3,250.6L806.7,246.8L799.6,238.4L800.7,233.5L798.7,233.8L792.4,225.4L791.5,220.5L788.0,225.4L785.0,220.3L779.4,217.5L778.4,225.0L775.2,225.7L775.3,228.1L771.7,230.5L767.1,229.4L767.1,231.8L762.4,232.6L760.5,236.6L757.1,236.6L748.4,243.5L745.4,250.1L741.6,242.9L737.7,241.0L735.7,243.1L738.6,254.4L734.1,264.7L739.0,268.2L742.3,267.6L746.6,275.3L753.0,271.2L758.3,260.3L765.5,258.7L771.0,263.4L769.3,269.5L762.5,279.3L763.4,281.8L768.3,281.1L768.0,285.5L762.5,288.7L763.5,291.5L769.4,288.3L768.6,286.4L771.4,286.5L778.0,277.2L786.8,271.5Z"},{"n":"吉林","f":"吉林省","x":793.7,"y":208.7,"lx":797.7,"ly":210.7,"l":"norm","s":4,"st":"区域流通正常","nt":"扫码落点与授权经销商区域一致","d":"M842.1,219.7L843.0,210.6L847.2,211.2L847.7,213.8L852.7,216.8L849.1,213.1L855.9,208.2L855.4,199.8L851.1,201.9L845.8,200.1L843.9,194.6L841.8,198.3L839.8,195.9L833.6,200.7L834.1,203.9L830.8,205.6L822.3,192.9L819.7,196.0L820.8,199.0L817.9,200.6L813.8,196.5L814.0,194.0L809.0,195.3L806.3,187.4L802.0,186.6L796.6,189.1L792.5,184.7L789.6,187.1L784.8,186.0L780.0,188.4L775.1,184.4L773.3,177.1L766.3,178.7L762.4,182.4L762.8,187.7L759.4,185.2L757.8,187.2L752.4,185.2L751.8,188.9L755.2,189.2L758.9,194.7L757.9,200.3L761.8,209.4L769.8,204.2L775.9,214.9L774.2,217.6L775.7,219.4L780.1,217.9L785.0,220.3L788.0,225.4L791.5,220.5L792.4,225.4L798.7,233.8L800.7,233.5L800.2,240.5L806.7,246.8L805.4,251.2L810.1,249.6L814.0,242.2L813.7,237.7L816.6,234.9L821.0,238.8L830.4,238.5L831.8,235.0L827.4,229.6L836.8,226.9L839.5,219.7L842.1,219.7Z"},{"n":"黑龙江","f":"黑龙江省","x":801.2,"y":179.2,"lx":807.2,"ly":191.2,"l":"norm","s":4,"st":"区域流通正常","nt":"扫码落点与授权经销商区域一致","d":"M769.6,178.8L773.3,177.1L775.1,184.4L780.0,188.4L784.8,186.0L789.6,187.1L792.5,184.7L796.6,189.1L802.0,186.6L806.3,187.4L809.0,195.3L814.0,194.0L813.8,196.5L817.9,200.6L820.8,199.0L819.7,196.0L822.3,192.9L830.8,205.6L834.1,203.9L833.6,200.7L839.8,195.9L841.8,198.3L843.9,194.6L845.8,200.1L854.0,201.3L855.3,199.8L853.3,192.1L846.8,181.7L851.6,178.5L853.9,172.3L865.6,173.8L867.0,171.8L865.8,167.6L869.8,153.9L867.9,138.3L871.9,131.2L868.6,128.1L868.6,124.0L871.7,120.3L854.7,130.0L851.1,133.9L851.0,137.3L836.2,141.5L831.8,136.8L832.8,133.7L828.7,130.1L829.1,126.0L825.0,127.2L816.4,121.2L812.6,123.1L808.6,120.6L800.0,122.7L796.7,120.1L796.0,114.2L793.2,113.3L791.5,107.7L787.2,104.2L786.9,100.5L785.6,101.3L786.0,99.4L780.3,92.8L780.6,90.1L773.9,84.4L774.8,82.3L770.7,81.8L769.4,78.9L764.9,78.1L762.9,80.0L749.7,76.1L734.1,81.2L732.5,82.3L735.9,85.6L731.3,92.9L738.0,96.3L740.4,92.6L746.6,95.2L745.6,98.1L750.9,108.0L757.1,105.6L763.7,106.1L767.6,103.8L769.2,99.4L779.4,106.2L777.6,110.9L778.8,113.3L774.8,120.8L777.1,133.7L773.5,135.5L773.6,149.7L772.7,150.7L769.9,144.7L755.5,164.8L760.4,168.0L763.0,172.7L766.1,170.4L764.9,168.2L768.2,169.2L768.7,172.1L763.1,174.8L765.7,179.2L769.6,178.8Z"},{"n":"上海","f":"上海市","x":785.4,"y":399.8,"lx":803.4,"ly":401.8,"l":"low","s":84,"st":"低频关注","nt":"商超零星异地扫码 · 持续监测中","d":"M779.0,404.0L784.3,408.2L792.6,404.1L788.2,398.2L783.2,396.0L779.0,404.0ZM790.5,393.2L782.1,390.9L779.9,392.8L789.0,396.1L790.9,395.4L790.5,393.2ZM789.0,397.7L785.2,396.1L789.0,397.7ZM789.0,397.3L793.0,397.4L789.0,397.3Z"},{"n":"江苏","f":"江苏省","x":751.1,"y":393.0,"lx":757.1,"ly":393.0,"l":"high","s":862,"st":"一级高发预警","nt":"异地扫码集中于苏南商超 · 已推送稽查","d":"M729.1,358.5L727.6,360.6L722.3,353.2L718.4,354.8L718.0,358.6L725.4,361.5L728.6,365.9L733.7,365.8L735.8,370.3L740.5,369.3L738.9,377.1L742.3,377.1L744.0,383.0L749.0,383.2L750.2,379.5L754.4,380.9L754.0,386.5L747.6,385.4L749.7,388.9L746.6,393.1L748.2,397.3L753.0,398.9L753.1,404.8L759.6,402.8L763.1,405.1L766.8,403.7L774.8,408.5L783.4,395.3L779.9,392.8L780.7,391.6L790.5,393.2L788.2,388.5L782.9,386.1L781.9,382.5L776.0,380.8L772.9,371.4L764.4,357.3L750.9,352.0L750.8,347.3L746.1,349.3L745.8,353.9L742.2,355.4L741.8,359.0L739.5,359.8L736.3,355.8L732.5,359.5L729.1,358.5Z"},{"n":"浙江","f":"浙江省","x":771.6,"y":416.0,"lx":775.6,"ly":422.0,"l":"mid","s":318,"st":"二级中度预警","nt":"杭甬现饮渠道扫码异常 · 待业务复核","d":"M754.5,448.1L759.2,448.1L758.9,452.2L762.1,459.2L766.8,459.1L770.5,454.8L773.3,459.8L779.3,457.1L783.5,460.5L785.0,451.1L786.8,449.0L790.1,449.6L787.3,448.2L787.8,445.9L790.5,446.4L792.7,442.1L794.5,442.5L792.5,436.9L794.9,433.4L792.1,429.3L796.8,430.2L795.9,422.5L793.6,421.9L796.8,417.6L791.4,417.2L782.5,410.9L784.2,407.5L780.5,406.5L780.1,403.9L776.7,405.1L774.8,408.5L773.6,406.3L763.9,404.1L762.2,412.1L759.7,413.0L762.2,416.1L756.0,417.9L755.5,426.5L747.8,435.4L753.7,442.4L754.5,448.1ZM796.8,416.3L798.9,416.7L798.1,414.4L793.8,413.9L796.8,416.3Z"},{"n":"安徽","f":"安徽省","x":733.6,"y":398.0,"lx":731.6,"ly":404.0,"l":"low","s":52,"st":"低频关注","nt":"省界邻近区域流通 · 自动记录留痕","d":"M721.7,367.5L722.3,369.3L717.0,372.6L714.2,368.5L710.6,368.1L711.1,375.1L707.8,376.6L707.7,382.1L703.1,382.6L703.1,384.7L707.0,386.3L707.5,390.1L712.8,392.3L716.0,389.6L717.2,400.6L712.4,403.2L711.4,408.1L720.3,412.1L717.2,417.3L723.2,429.4L728.2,427.5L729.3,424.9L732.4,426.4L730.8,432.3L735.4,429.5L736.3,426.3L741.0,430.7L750.8,431.8L756.9,423.4L756.0,417.9L762.2,416.1L759.7,413.0L762.2,412.1L763.7,406.4L759.6,402.8L753.1,404.8L753.0,398.9L746.5,395.3L749.7,388.9L747.6,385.4L754.0,386.5L754.4,380.9L750.2,379.5L749.6,382.9L745.1,383.8L742.3,377.1L738.9,377.1L740.5,369.3L735.8,370.3L733.7,365.8L728.6,365.9L725.4,361.5L718.7,358.4L715.9,361.6L721.1,363.8L721.7,367.5Z"},{"n":"福建","f":"福建省","x":770.1,"y":478.4,"lx":770.1,"ly":478.4,"l":"norm","s":4,"st":"区域流通正常","nt":"扫码落点与授权经销商区域一致","d":"M768.5,494.9L766.7,490.9L769.9,494.0L769.6,491.0L772.8,490.1L769.4,488.6L770.2,487.3L773.2,486.5L775.4,488.5L778.6,486.3L777.1,483.4L776.1,486.4L773.2,484.5L775.6,478.6L773.7,476.5L777.8,473.2L772.4,470.1L773.3,468.4L776.1,469.2L776.7,467.0L778.2,467.0L775.8,471.0L779.5,468.8L777.9,465.7L782.5,460.9L779.3,457.1L773.3,459.8L770.5,454.8L766.8,459.1L762.1,459.2L758.9,452.2L759.2,448.1L754.4,448.0L753.9,451.0L746.7,456.3L743.6,454.0L737.8,460.0L740.5,464.6L733.3,472.0L734.8,478.7L732.5,480.1L732.5,485.0L729.6,486.8L727.6,500.2L732.8,502.0L734.6,500.6L736.8,504.3L740.5,503.1L744.1,514.3L748.8,518.2L758.8,506.4L757.7,502.2L764.3,502.0L766.0,498.0L764.1,497.3L768.5,494.9Z"},{"n":"江西","f":"江西省","x":722.0,"y":446.4,"lx":722.0,"ly":446.4,"l":"norm","s":4,"st":"区域流通正常","nt":"扫码落点与授权经销商区域一致","d":"M749.4,432.4L746.7,430.1L741.0,430.7L736.3,426.3L735.4,429.5L730.8,432.3L729.8,430.5L732.4,426.4L729.3,424.9L725.0,429.6L715.5,429.9L713.0,433.5L710.8,432.7L711.5,435.2L701.2,438.4L697.2,442.7L702.0,453.6L696.2,459.8L694.5,465.7L695.2,468.5L698.4,467.7L699.2,478.1L702.5,479.2L701.2,485.4L704.7,485.1L702.3,486.4L701.2,491.4L703.0,498.0L709.6,495.4L712.5,497.1L712.6,499.4L705.8,506.3L709.1,508.8L721.9,503.2L727.9,505.9L727.1,496.6L729.6,486.8L732.5,485.0L732.5,480.1L735.1,477.1L733.3,472.0L740.5,464.6L737.8,460.0L743.6,454.0L746.7,456.3L753.9,451.0L755.0,447.4L752.6,440.6L748.0,436.9L749.4,432.4Z"},{"n":"山东","f":"山东省","x":721.7,"y":328.0,"lx":721.7,"ly":328.0,"l":"high","s":648,"st":"一级高发预警","nt":"跨区流通预警 · 关联华北/华东批次","d":"M718.0,358.6L718.4,354.8L722.3,353.2L727.6,360.6L729.7,358.1L734.8,358.4L736.3,355.8L739.5,359.8L741.8,359.0L742.2,355.4L745.8,353.9L746.1,349.3L751.9,347.7L754.1,339.8L760.6,333.1L758.7,329.9L760.7,329.7L760.2,332.0L764.9,330.1L764.0,326.3L766.9,324.7L765.2,322.7L767.4,323.0L772.8,318.3L774.0,319.7L777.4,315.5L779.6,316.9L783.5,315.4L784.0,307.5L778.0,308.3L777.5,306.6L771.4,309.4L761.1,305.2L755.8,308.1L751.6,317.1L747.0,318.1L741.8,312.7L745.2,310.2L745.1,307.1L743.7,308.1L740.2,303.8L736.5,305.5L728.7,302.9L724.5,310.1L717.4,311.1L713.9,317.1L712.6,315.6L711.9,318.9L709.0,319.6L706.6,327.7L702.4,332.8L705.3,337.7L704.2,343.0L711.9,337.6L712.1,339.6L701.9,348.9L699.3,354.5L704.1,355.4L708.6,360.8L718.0,358.6Z"},{"n":"河南","f":"河南省","x":686.3,"y":360.1,"lx":686.3,"ly":360.1,"l":"low","s":46,"st":"低频关注","nt":"区域偶发跨区扫码 · 无批量窜货迹象","d":"M678.0,396.3L683.9,394.7L686.7,396.8L690.2,394.5L692.4,402.7L701.3,403.0L701.3,406.0L704.7,407.2L708.5,404.6L710.5,407.7L712.4,403.2L717.0,401.2L716.0,389.6L712.8,392.3L707.5,390.1L707.0,386.3L703.1,384.7L703.1,382.6L707.8,381.8L707.8,376.6L711.1,375.1L710.1,368.6L714.2,368.5L718.3,372.1L722.4,369.2L721.1,363.8L718.6,364.1L714.9,359.5L708.1,360.6L704.1,355.4L699.3,354.5L701.4,349.5L712.4,337.4L704.5,343.2L705.1,337.4L703.5,338.8L701.1,337.2L699.0,339.8L685.0,336.5L684.7,347.3L679.4,352.2L675.4,354.4L667.1,353.9L667.3,357.2L664.4,357.3L661.8,360.7L648.2,365.1L649.2,370.4L651.6,371.4L651.2,375.5L656.4,379.7L656.4,384.5L660.0,389.8L671.3,396.5L678.0,396.3Z"},{"n":"湖北","f":"湖北省","x":699.4,"y":420.6,"lx":699.4,"ly":420.6,"l":"norm","s":4,"st":"区域流通正常","nt":"扫码落点与授权经销商区域一致","d":"M657.2,385.7L656.1,384.6L653.2,387.0L651.6,384.9L647.4,386.4L640.2,385.1L638.1,387.0L647.0,392.2L647.7,394.2L645.5,395.6L640.8,395.0L639.4,399.5L640.8,407.9L647.5,412.2L648.7,415.8L647.5,421.2L645.2,419.8L638.8,426.2L638.1,424.1L636.2,425.8L634.9,423.9L632.1,426.4L630.6,425.0L627.4,426.5L629.4,429.9L628.8,435.4L627.0,436.1L628.8,438.0L630.6,435.8L637.0,445.6L638.7,446.2L640.4,440.1L644.6,436.6L654.3,436.8L653.2,431.8L657.5,430.5L669.6,433.1L676.0,438.2L683.3,433.6L683.9,435.2L684.8,433.8L684.2,438.2L686.7,438.4L691.5,432.1L694.3,437.8L692.7,440.8L696.6,443.7L701.2,438.4L711.5,435.2L710.8,432.7L713.0,433.5L715.5,429.9L720.5,431.1L723.2,429.4L717.2,417.3L720.5,412.9L717.7,410.4L714.3,410.8L708.5,404.6L704.7,407.2L701.3,406.0L701.3,403.0L696.4,402.2L694.1,403.9L691.0,400.6L690.2,394.5L686.7,396.8L683.9,394.7L673.4,397.1L664.1,393.8L657.2,385.7Z"},{"n":"湖南","f":"湖南省","x":686.1,"y":456.9,"lx":686.1,"ly":456.9,"l":"norm","s":4,"st":"区域流通正常","nt":"扫码落点与授权经销商区域一致","d":"M677.6,507.9L679.3,501.3L685.5,501.6L688.5,504.8L690.3,500.2L687.8,498.4L692.7,495.5L697.3,498.1L701.9,495.7L701.9,487.3L704.7,485.1L701.2,485.4L702.5,479.2L699.2,478.1L698.4,467.7L695.2,468.5L694.5,465.7L696.2,459.8L699.5,458.1L701.9,452.5L699.6,450.4L700.0,446.3L692.7,440.8L694.3,437.8L691.5,432.1L685.9,438.6L683.6,436.3L684.8,433.8L676.0,438.2L669.6,433.1L656.3,430.8L653.2,431.8L654.3,436.8L652.0,438.1L645.7,436.3L640.4,440.1L638.0,453.3L639.6,454.1L642.1,468.8L633.8,476.2L642.5,475.1L643.7,477.8L642.2,478.6L644.3,480.5L640.3,481.5L642.0,483.9L640.4,486.9L643.0,487.0L642.9,490.8L646.6,491.6L646.1,493.2L649.5,488.4L653.4,491.6L657.7,486.0L666.4,486.4L665.5,491.0L669.5,492.2L663.5,505.4L667.4,502.6L670.0,504.3L670.1,509.4L677.6,507.9Z"},{"n":"广东","f":"广东省","x":696.0,"y":529.8,"lx":696.0,"ly":533.8,"l":"mid","s":426,"st":"二级中度预警","nt":"珠三角终端异地扫码 · 触发区域核验","d":"M700.8,542.6L702.9,537.8L701.8,535.1L705.1,538.9L711.4,536.0L713.3,538.2L714.8,536.9L713.1,535.1L715.5,532.9L718.3,536.2L721.9,531.8L727.3,533.7L728.1,530.5L730.6,532.1L739.3,528.3L739.8,525.3L742.9,524.0L743.4,519.5L747.4,518.2L743.6,513.4L740.5,503.1L736.8,504.3L734.6,500.6L732.8,502.0L728.0,500.4L726.5,503.3L727.9,505.9L721.9,503.2L709.5,508.9L705.8,506.3L712.6,499.4L709.6,495.4L703.3,498.4L702.6,495.6L697.3,498.1L692.4,495.5L687.8,498.4L690.3,500.2L688.5,504.8L685.5,501.6L679.3,501.3L679.3,506.0L676.5,508.7L678.5,513.6L676.2,515.4L677.2,518.8L670.6,526.7L670.5,535.1L662.7,540.4L662.0,545.9L657.5,545.9L658.4,550.1L653.1,550.6L649.8,554.6L652.1,557.1L649.0,564.4L653.0,574.1L659.0,573.5L661.6,571.1L659.2,565.5L656.3,564.6L659.3,560.2L680.1,553.0L682.1,550.1L685.1,551.1L690.8,547.6L692.8,548.6L694.6,544.3L697.3,547.8L700.8,542.6ZM691.9,550.1L689.9,551.1L691.0,552.7L691.9,550.1ZM660.7,561.7L656.5,563.9L661.1,563.9L660.7,561.7ZM746.5,558.6L748.1,561.1L748.7,559.0L746.5,558.6Z"},{"n":"广西","f":"广西壮族自治区","x":629.8,"y":538.0,"lx":629.8,"ly":538.0,"l":"norm","s":4,"st":"区域流通正常","nt":"扫码落点与授权经销商区域一致","d":"M643.3,491.1L641.7,495.5L635.9,496.0L638.3,495.8L637.7,498.9L633.3,497.4L632.6,502.0L628.9,498.9L626.0,503.7L621.4,505.1L620.0,502.3L617.6,503.9L613.9,498.2L610.9,500.8L611.1,503.7L600.2,507.9L598.7,512.6L588.0,507.4L581.6,512.9L578.5,512.4L581.4,517.2L582.1,515.2L586.6,515.8L588.7,520.9L599.1,520.5L601.1,523.5L600.4,528.0L593.7,530.4L592.9,535.3L609.9,538.8L606.3,543.9L608.2,551.0L612.3,551.1L617.4,555.9L624.2,555.0L627.6,557.0L629.3,555.6L629.2,557.2L634.5,554.3L641.6,555.6L640.3,557.3L641.7,558.2L648.0,555.5L650.4,556.8L649.8,554.6L652.3,551.2L658.4,550.1L657.5,545.9L662.0,545.9L662.7,540.4L670.5,535.1L670.6,526.7L677.2,518.8L677.6,507.9L670.1,509.4L670.0,504.3L667.4,502.6L663.5,505.4L669.5,492.2L665.5,491.0L666.4,486.4L657.7,486.0L653.4,491.6L649.5,488.4L647.3,493.3L643.3,491.1Z"},{"n":"海南","f":"海南省","x":659.0,"y":576.7,"lx":659.0,"ly":576.7,"l":"norm","s":4,"st":"区域流通正常","nt":"扫码落点与授权经销商区域一致","d":"M655.9,577.0L644.8,579.1L636.0,587.5L636.4,599.7L649.9,604.0L662.4,596.2L664.3,587.1L669.4,582.1L669.0,580.0L667.8,576.4L663.8,574.6L655.9,577.0Z"},{"n":"重庆","f":"重庆市","x":604.0,"y":441.2,"lx":602.0,"ly":445.2,"l":"mid","s":196,"st":"二级中度预警","nt":"西南异地扫码聚集 · 已生成稽查工单","d":"M602.5,456.0L604.2,455.7L603.7,451.4L606.0,454.1L604.9,456.5L606.8,457.0L610.5,450.6L613.4,452.3L615.1,451.0L615.2,446.1L619.6,445.7L621.2,449.2L626.6,447.3L627.1,453.1L631.0,453.8L630.4,457.9L632.0,455.6L632.5,459.5L636.9,460.0L639.6,454.1L638.0,453.3L639.3,447.3L635.9,442.2L634.1,443.4L633.8,439.3L630.6,435.8L628.8,438.0L627.0,436.1L628.8,435.4L629.4,429.9L627.4,426.5L630.6,425.0L632.1,426.4L634.9,423.9L636.2,425.8L638.1,424.1L638.8,426.2L645.2,419.8L647.5,421.2L647.5,412.2L642.7,410.4L642.6,408.2L637.2,408.2L626.2,401.6L624.6,405.0L628.3,409.3L624.0,412.0L620.2,422.4L615.7,421.8L616.1,424.6L610.7,433.6L606.7,433.9L604.5,429.7L600.4,431.7L595.0,428.2L591.8,432.2L594.4,436.1L589.0,441.3L590.5,444.6L593.9,444.9L595.2,450.0L600.4,450.4L602.5,456.0Z"},{"n":"四川","f":"四川省","x":573.7,"y":424.8,"lx":573.7,"ly":424.8,"l":"low","s":39,"st":"低频关注","nt":"川渝流通交叉监测 · 状态正常","d":"M536.2,474.5L535.7,477.0L538.7,481.5L540.4,480.9L538.8,483.4L541.6,488.9L544.2,491.5L547.7,491.3L553.8,487.2L555.6,489.5L559.3,487.2L558.1,473.7L566.0,466.6L567.2,460.2L571.0,459.1L570.7,453.9L578.0,454.6L575.9,455.9L578.4,460.2L576.4,463.0L579.8,466.1L586.0,462.3L588.6,463.8L589.1,468.0L601.8,466.4L600.5,461.7L596.5,462.0L595.6,459.2L593.3,459.0L593.1,456.2L597.4,452.6L602.6,456.6L600.4,450.4L595.2,450.0L593.9,444.9L589.4,442.7L588.9,440.8L594.4,436.1L591.8,432.2L595.4,428.1L600.4,431.7L604.5,429.7L606.7,433.9L610.7,433.6L616.1,424.6L615.7,421.8L620.2,422.4L624.0,412.0L628.3,409.3L624.6,405.0L627.5,400.8L621.2,402.4L614.5,397.0L611.8,398.5L610.0,394.4L602.3,395.9L597.7,392.3L592.4,394.8L590.8,391.4L590.6,394.3L587.4,396.0L580.9,395.4L576.8,392.8L578.3,385.6L575.4,381.6L563.5,378.4L563.7,374.3L560.7,370.8L557.5,374.2L551.4,375.7L555.3,382.0L551.9,386.7L547.3,388.1L547.8,381.0L545.0,388.3L539.0,386.3L539.1,394.5L533.5,394.0L532.9,396.2L530.1,392.7L526.5,394.3L526.9,391.4L524.1,388.2L521.9,392.7L516.7,390.2L511.0,384.0L507.5,371.9L501.7,369.6L498.9,370.6L498.2,373.6L495.1,374.9L495.4,378.1L499.2,381.2L493.8,388.4L495.1,392.1L503.6,397.3L505.5,405.0L510.8,412.0L509.3,413.8L507.8,412.4L507.1,414.5L511.1,421.0L511.6,455.4L514.0,459.1L514.7,453.8L518.9,449.6L524.3,457.5L522.2,460.0L525.6,466.4L530.4,463.7L536.2,474.5Z"},{"n":"贵州","f":"贵州省","x":607.3,"y":484.3,"lx":607.3,"ly":484.3,"l":"norm","s":4,"st":"区域流通正常","nt":"扫码落点与授权经销商区域一致","d":"M639.1,455.4L636.9,460.0L632.9,459.7L632.0,455.6L630.4,457.9L631.0,453.8L627.1,453.1L626.6,447.3L621.2,449.2L619.6,445.7L615.7,445.8L615.1,451.0L613.4,452.3L610.5,450.6L606.8,457.0L604.9,456.5L606.0,454.1L603.7,451.4L602.6,456.6L597.4,452.6L593.1,456.2L596.5,462.0L601.3,462.7L601.0,467.0L589.7,467.4L587.5,473.0L583.6,474.1L577.1,471.5L574.6,474.5L571.6,471.8L567.3,477.3L569.5,478.9L569.3,484.3L573.2,485.3L577.8,482.5L581.1,487.4L576.2,498.0L582.9,504.0L579.0,511.2L581.6,512.9L588.0,507.4L598.7,512.6L600.2,507.9L611.1,503.7L610.9,500.8L613.9,498.2L617.6,503.9L620.0,502.3L622.4,505.2L626.0,503.7L628.4,499.0L632.6,502.0L633.3,497.4L637.7,498.9L638.3,495.8L635.9,496.0L641.7,495.5L643.7,489.7L643.0,487.0L640.4,486.9L642.0,483.9L640.3,481.5L642.9,480.5L643.1,476.2L633.8,476.2L642.1,468.8L639.1,455.4Z"},{"n":"云南","f":"云南省","x":555.2,"y":506.4,"lx":555.2,"ly":506.4,"l":"norm","s":4,"st":"区域流通正常","nt":"扫码落点与授权经销商区域一致","d":"M589.1,468.0L588.6,463.8L586.0,462.3L583.8,465.0L579.0,465.5L576.4,463.0L578.2,459.8L575.8,457.8L578.0,454.6L570.7,453.9L571.0,459.1L567.2,460.2L566.0,466.6L558.1,473.7L559.0,487.7L555.6,489.5L553.8,487.2L544.2,491.5L539.1,484.3L540.4,480.9L538.7,481.5L535.7,477.0L536.2,474.5L530.4,463.7L525.8,466.4L523.9,463.6L522.2,460.0L524.3,457.5L518.9,449.6L513.2,458.4L511.6,443.7L510.0,443.9L509.5,449.3L505.3,447.2L505.7,457.9L501.5,459.3L500.7,455.3L498.4,458.7L500.0,467.9L501.8,465.9L505.0,467.7L505.1,481.3L503.9,488.5L502.0,488.5L503.4,492.4L501.1,492.4L498.1,496.6L496.3,495.3L495.6,498.7L489.8,502.7L490.6,506.2L487.2,507.5L486.7,511.7L488.5,511.7L489.3,516.0L486.1,519.2L487.6,520.5L493.7,517.4L504.1,517.1L501.1,522.0L503.7,524.8L503.5,530.7L511.9,533.3L512.3,535.3L508.8,537.8L509.5,541.4L506.1,546.0L517.1,548.1L517.1,553.1L520.3,556.7L524.9,557.1L532.5,552.9L533.6,560.6L540.9,562.1L542.0,555.4L538.5,546.4L540.3,543.0L548.4,544.1L551.7,539.1L558.6,544.0L562.7,538.8L565.4,541.9L566.9,539.1L571.2,543.3L573.3,538.9L576.8,540.7L581.7,538.7L583.6,533.9L589.6,530.6L592.5,533.6L593.7,530.4L600.4,528.0L601.1,523.5L598.4,520.0L588.7,520.9L586.6,515.8L582.1,515.2L581.4,517.2L579.6,515.7L578.5,512.4L582.9,504.0L576.2,498.0L580.9,486.6L577.8,482.5L570.0,485.1L569.5,478.9L567.3,477.3L571.6,471.8L574.6,474.5L577.1,471.5L580.2,473.8L587.5,473.0L589.1,468.0Z"},{"n":"西藏","f":"西藏自治区","x":413.2,"y":427.4,"lx":413.2,"ly":427.4,"l":"norm","s":4,"st":"区域流通正常","nt":"扫码落点与授权经销商区域一致","d":"M410.3,331.3L395.9,323.3L373.0,323.2L362.7,329.6L356.6,326.8L345.3,330.4L333.7,327.3L332.8,323.0L327.4,321.0L321.1,325.5L316.9,325.8L303.5,319.3L292.9,331.3L284.0,329.9L281.7,333.3L278.4,333.5L277.0,339.7L280.6,347.8L280.6,354.8L275.3,359.4L274.0,353.4L269.3,354.8L268.6,360.7L271.4,364.2L269.0,372.6L270.8,377.8L278.4,380.8L281.4,387.3L292.0,395.3L292.4,398.9L296.2,397.1L297.2,394.0L305.2,397.0L305.1,401.2L316.7,411.3L319.5,417.8L326.2,417.6L326.4,423.6L329.0,426.4L333.1,429.8L337.5,429.9L335.6,433.6L341.4,436.2L343.2,434.8L345.4,442.1L348.5,438.8L350.6,443.1L354.7,441.0L360.5,446.3L371.7,447.5L380.3,446.0L381.4,449.4L379.2,454.7L381.1,458.8L384.0,456.8L385.7,450.8L393.6,445.5L404.6,449.6L408.2,453.4L412.2,451.0L414.1,452.0L415.7,453.9L414.7,458.9L420.4,461.9L420.0,469.7L442.1,469.9L448.8,462.5L456.8,461.0L469.5,454.1L476.8,456.7L484.3,463.5L488.6,461.8L488.5,456.6L491.6,452.3L498.4,458.7L500.7,455.3L501.5,459.3L504.6,458.7L506.2,456.6L505.3,447.2L509.5,449.3L509.7,444.4L511.6,443.7L511.7,433.3L511.1,421.0L507.1,414.5L507.8,412.4L509.3,413.8L510.8,412.0L505.5,405.0L503.6,397.3L493.5,393.3L492.4,400.4L485.2,400.8L485.5,405.8L478.7,401.8L477.9,406.2L476.1,402.9L474.0,404.7L470.3,403.3L468.8,400.1L470.0,397.3L465.8,395.1L467.7,393.5L464.0,392.9L460.9,388.7L454.8,391.6L450.1,388.9L447.4,390.2L442.0,385.6L432.8,384.7L432.5,382.5L429.5,382.8L425.1,378.1L415.3,376.2L409.0,370.4L404.8,361.0L408.1,357.4L407.2,352.2L409.2,350.3L406.0,348.6L405.3,343.5L409.5,340.3L410.8,335.1L406.6,331.9L410.3,331.3Z"},{"n":"陕西","f":"陕西省","x":631.6,"y":370.9,"lx":631.6,"ly":380.9,"l":"norm","s":4,"st":"区域流通正常","nt":"扫码落点与授权经销商区域一致","d":"M648.2,365.1L646.2,361.1L650.0,349.8L646.3,329.5L650.5,321.3L646.7,312.2L650.9,307.1L653.9,295.3L651.8,294.0L652.5,291.2L648.0,296.1L641.8,293.8L642.6,296.3L639.2,296.6L639.5,299.0L630.4,309.4L629.2,312.8L630.8,315.4L629.3,317.0L627.7,315.2L627.7,320.6L620.5,321.7L615.3,317.9L611.2,322.2L611.5,332.4L627.0,339.8L627.6,345.1L625.5,347.4L627.1,355.3L617.1,355.9L618.6,360.5L614.6,361.9L603.1,359.6L603.6,364.2L600.6,367.1L605.4,370.1L603.1,371.2L601.9,376.9L604.0,381.8L596.7,381.3L593.6,384.8L596.7,387.4L596.2,390.5L591.1,392.3L592.4,394.8L597.7,392.3L602.3,395.9L610.0,394.4L612.4,398.9L614.5,397.0L621.2,402.4L627.0,400.4L637.2,408.2L640.8,407.9L639.4,399.5L640.8,395.0L647.7,394.2L646.3,391.3L642.5,390.8L642.4,388.1L638.1,387.0L639.0,385.7L648.8,386.4L651.2,384.8L653.2,387.0L656.9,383.4L656.4,379.7L651.2,375.5L651.6,371.4L649.2,370.4L648.2,365.1Z"},{"n":"甘肃","f":"甘肃省","x":571.7,"y":345.3,"lx":587.7,"ly":361.3,"l":"norm","s":4,"st":"区域流通正常","nt":"扫码落点与授权经销商区域一致","d":"M602.6,349.9L601.0,357.3L598.8,354.4L595.6,354.8L597.3,353.5L595.0,353.7L594.0,350.2L589.6,349.3L589.2,345.7L591.1,344.0L587.1,331.5L581.1,328.5L581.6,325.4L576.0,325.4L567.3,318.6L566.9,315.2L568.8,314.3L567.6,310.6L576.3,302.1L575.2,295.7L567.0,296.9L563.2,300.3L557.2,297.8L550.2,300.1L552.8,303.1L549.4,306.4L544.5,304.5L543.5,300.9L540.6,301.8L539.5,295.0L535.7,294.9L533.2,290.6L524.5,287.2L532.7,281.9L533.8,275.4L532.0,272.5L522.4,272.7L521.5,275.4L520.3,273.7L518.2,276.2L516.9,273.7L513.2,276.4L513.5,271.3L506.5,263.1L509.0,260.1L503.2,242.9L491.7,244.7L490.2,247.1L492.0,250.5L491.1,253.8L481.8,259.1L480.4,255.9L473.6,259.2L467.4,264.3L464.0,270.6L454.9,270.9L449.9,285.9L446.1,289.6L446.5,292.6L454.4,291.5L454.7,295.3L460.7,296.0L462.1,299.2L467.5,299.2L469.0,305.4L473.7,304.7L478.8,307.3L481.8,306.0L487.6,310.3L489.1,308.4L492.2,309.4L494.1,304.0L497.0,304.4L496.7,295.5L500.9,296.2L508.7,302.4L511.0,299.0L514.3,300.7L517.0,298.6L530.8,312.0L530.3,307.7L539.5,313.1L539.2,315.6L542.6,318.1L547.0,318.6L549.4,321.2L551.5,320.3L558.5,329.7L556.3,331.5L563.0,342.8L560.9,344.7L561.5,348.5L558.9,348.6L559.6,352.9L556.3,352.0L553.9,354.3L555.0,357.9L549.2,362.3L549.3,366.5L553.0,370.0L549.3,373.5L537.7,369.1L535.4,372.0L539.8,379.8L544.7,379.8L545.1,382.3L548.3,381.3L547.8,388.3L555.1,383.4L551.4,375.7L557.5,374.2L560.7,370.8L563.7,374.3L563.5,378.4L575.4,381.6L578.3,385.6L576.6,391.8L578.7,394.1L586.5,396.4L590.6,394.3L590.2,391.6L595.5,391.3L596.7,387.4L593.6,384.8L595.9,382.2L604.0,381.8L601.9,376.9L603.1,371.2L605.4,370.1L600.6,367.1L603.6,364.2L603.1,359.6L614.6,361.9L618.6,360.5L617.1,355.9L627.1,355.3L625.5,347.4L627.6,345.1L626.6,339.0L611.5,332.4L609.9,329.1L603.4,329.4L603.9,335.4L600.9,338.0L602.4,342.1L607.7,344.6L607.1,349.5L602.6,349.9Z"},{"n":"青海","f":"青海省","x":548.5,"y":336.4,"lx":548.5,"ly":336.4,"l":"norm","s":4,"st":"区域流通正常","nt":"扫码落点与授权经销商区域一致","d":"M560.4,340.5L557.9,335.4L559.2,334.6L556.3,331.5L558.0,328.5L552.5,323.9L551.5,320.3L549.4,321.2L547.0,318.6L542.6,318.1L539.2,315.6L539.5,313.1L530.3,307.7L530.8,312.0L517.0,298.6L514.3,300.7L511.0,299.0L508.7,302.4L500.9,296.2L496.7,295.5L497.0,304.4L494.1,304.0L492.2,309.4L489.1,308.4L487.6,310.3L481.8,306.0L478.8,307.3L473.7,304.7L469.0,305.4L467.5,299.2L462.1,299.2L460.7,296.0L454.7,295.3L454.4,291.5L448.1,291.7L420.1,297.3L421.4,301.0L424.4,300.2L423.0,308.8L428.6,313.4L430.2,320.6L423.4,322.4L423.0,325.9L426.2,327.2L425.8,333.7L423.1,334.4L414.0,329.1L412.8,332.1L406.8,331.5L406.7,333.4L410.8,335.1L409.5,340.3L405.3,343.5L406.0,348.6L409.2,350.3L407.2,352.2L408.1,357.4L404.8,361.0L409.0,370.4L415.3,376.2L425.1,378.1L429.5,382.8L432.5,382.5L432.8,384.7L442.0,385.6L447.4,390.2L450.1,388.9L454.8,391.6L460.9,388.7L464.0,392.9L467.7,393.5L465.8,395.1L470.0,397.3L468.8,400.1L470.3,403.3L474.0,404.7L476.1,402.9L478.5,406.3L479.5,401.5L485.5,405.8L485.2,400.8L492.4,400.4L493.2,393.6L497.9,394.2L493.8,388.4L499.2,381.2L495.4,378.1L495.1,374.6L498.2,373.6L500.7,369.6L507.5,371.9L511.0,384.0L516.7,390.2L521.9,392.7L524.1,388.2L527.7,394.8L530.1,392.7L532.9,396.2L533.5,394.0L539.1,394.5L539.0,386.3L545.0,388.3L547.0,381.9L545.1,382.3L543.8,379.3L539.8,379.8L535.4,372.0L536.1,370.0L540.5,369.9L546.7,373.9L553.0,370.0L549.3,366.5L549.2,362.3L555.0,357.9L553.9,354.3L556.3,352.0L559.9,352.4L558.5,349.3L561.5,348.5L560.9,344.7L563.0,342.8L560.4,340.5Z"},{"n":"宁夏","f":"宁夏回族自治区","x":599.4,"y":309.7,"lx":599.4,"ly":311.7,"l":"norm","s":4,"st":"区域流通正常","nt":"扫码落点与授权经销商区域一致","d":"M610.9,329.7L611.2,322.2L615.1,318.6L609.7,314.2L601.7,311.9L607.0,301.4L604.8,296.3L602.8,296.3L596.0,303.2L593.8,319.6L577.2,325.1L581.6,325.4L581.1,328.5L583.6,328.3L589.0,334.4L587.7,336.9L591.1,344.0L589.2,345.7L589.6,349.3L594.0,350.2L595.0,353.7L597.7,353.4L601.0,357.3L602.6,355.5L601.8,350.7L607.4,348.8L607.4,343.9L602.4,342.1L600.8,337.6L603.9,335.4L603.4,329.4L610.9,329.7Z"},{"n":"新疆","f":"新疆维吾尔自治区","x":406.3,"y":215.8,"lx":406.3,"ly":215.8,"l":"norm","s":4,"st":"区域流通正常","nt":"扫码落点与授权经销商区域一致","d":"M494.8,243.2L487.6,223.7L485.6,223.2L486.9,219.4L479.9,218.1L468.6,207.6L442.5,200.9L441.3,195.0L445.7,189.2L445.0,184.8L447.4,179.2L442.8,165.0L440.2,161.1L437.2,161.4L435.7,158.2L430.9,158.2L427.2,154.7L426.6,151.4L421.8,148.0L423.2,146.2L420.3,143.3L421.8,139.3L412.9,138.3L408.4,146.2L400.6,146.4L398.1,149.3L396.6,162.3L394.5,165.2L388.2,166.9L386.6,164.4L378.6,163.3L370.7,157.9L358.1,178.7L359.7,185.3L353.4,183.4L352.6,181.0L332.2,183.1L336.3,188.3L334.4,195.4L335.2,209.9L330.3,210.9L332.1,213.4L328.4,213.5L324.3,224.5L301.5,228.3L296.1,232.3L286.9,229.6L278.3,237.6L278.1,236.0L271.5,236.5L272.0,230.8L267.4,232.6L263.6,230.3L263.5,233.1L252.0,234.5L250.3,240.3L244.6,241.8L246.4,248.2L244.2,249.9L244.1,253.7L246.0,255.6L248.1,253.9L250.9,255.3L254.8,259.0L251.6,270.6L253.3,275.1L249.9,276.8L245.6,275.4L244.7,277.7L254.1,282.4L253.6,285.9L257.8,288.0L258.0,294.9L256.1,296.7L257.4,300.9L262.2,300.8L263.5,305.3L267.6,308.5L278.1,311.9L275.6,315.3L276.2,324.7L283.7,331.1L292.9,331.3L303.5,319.3L316.9,325.8L321.1,325.5L327.4,321.0L332.8,323.0L333.7,327.3L345.3,330.4L356.6,326.8L362.7,329.6L373.0,323.2L397.2,323.4L410.9,331.7L412.8,332.1L414.0,329.1L423.9,334.3L426.4,333.4L426.2,327.2L423.0,325.9L423.4,322.4L430.2,320.6L430.3,318.3L428.6,313.4L423.0,308.8L424.4,300.2L421.4,301.0L420.1,297.3L446.5,293.0L446.1,289.6L449.9,285.9L454.9,270.9L464.0,270.6L467.4,264.3L473.6,259.2L480.4,255.9L481.8,259.1L490.3,254.5L492.0,250.5L490.2,247.1L494.8,243.2Z"},{"n":"台湾","f":"台湾省","x":800.8,"y":488.8,"lx":818.8,"ly":492.8,"l":"norm","s":4,"st":"区域流通正常","nt":"扫码落点与授权经销商区域一致","d":"M792.8,528.1L799.5,535.1L800.2,523.9L804.3,516.1L806.9,495.3L805.6,491.0L807.4,488.3L801.1,484.8L794.5,489.9L785.5,510.9L785.7,520.0L792.8,528.1Z"},{"n":"香港","f":"香港特别行政区","x":709.0,"y":540.3,"lx":727.0,"ly":550.3,"l":"norm","s":4,"st":"区域流通正常","nt":"扫码落点与授权经销商区域一致","d":"M706.8,537.8L704.8,542.5L707.6,540.3L710.4,541.9L712.0,538.4L706.8,537.8Z"},{"n":"澳门","f":"澳门特别行政区","x":700.7,"y":542.8,"lx":686.7,"ly":556.8,"l":"norm","s":4,"st":"区域流通正常","nt":"扫码落点与授权经销商区域一致","d":"M700.9,544.1L700.8,542.6L700.9,544.1Z"}];
  var P17_NANHAI = {"dashes":["M1071.1,481.7L1072.7,474.6L1071.1,481.7","M1063.0,498.5L1067.4,492.8L1063.0,498.5","M1052.8,516.1L1056.1,509.6L1052.8,516.1","M1050.4,534.9L1050.4,528.5L1050.4,534.9","M1048.1,559.2L1049.9,554.1L1048.1,559.2","M1029.3,584.7L1033.5,579.3L1029.3,584.7","M1009.8,607.5L1013.1,606.1L1009.8,607.5","M985.6,591.3L985.4,585.1L985.6,591.3","M996.8,558.0L998.0,552.5L996.8,558.0","M995.0,533.7L991.8,527.5L995.0,533.7"],"islands":["M996.6,503.4L991.8,504.1L987.9,507.7L988.1,513.4L993.5,515.3L999.0,512.1L1002.3,505.0L1000.1,502.5L996.6,503.4Z","M1058.7,488.1L1061.1,491.7L1064.6,483.8L1068.1,472.0L1065.5,470.0L1062.1,471.7L1056.6,480.2L1056.1,484.2L1058.7,488.1Z"]};
  var P17_ORIGIN = { x: 668, y: 266, name: "内蒙古 · 兰格格" };
  var P17_ARCS = [
    { to: "江苏", x: 768.9, y: 387.4, tier: "high", delay: "0s" },
    { to: "山东", x: 739.8, y: 323.1, tier: "high", delay: "0.5s" },
    { to: "广东", x: 714.4, y: 522.7, tier: "mid",  delay: "1.0s" },
    { to: "浙江", x: 789.2, y: 410.2, tier: "mid",  delay: "1.4s" },
    { to: "北京", x: 727.8, y: 277.1, tier: "mid",  delay: "0.8s" },
    { to: "重庆", x: 623.4, y: 435.0, tier: "mid",  delay: "1.8s" }
  ];

  function p17ArcPath(a, b) {
    var mx = (a.x + b.x) * 0.5 + (b.y - a.y) * 0.14;
    var my = Math.min(a.y, b.y) - Math.max(36, Math.hypot(b.x - a.x, b.y - a.y) * 0.24);
    return "M" + a.x + "," + a.y + " Q" + mx.toFixed(1) + "," + my.toFixed(1) + " " + b.x + "," + b.y;
  }

  var p17MapSvg =
    '<svg class="p17-map-svg" viewBox="0 0 1096 640" role="img" aria-label="全国产品异地扫码窜货预警态势图">' +
      '<defs>' +
        '<radialGradient id="p17-bg-rad" cx="55%" cy="46%" r="68%">' +
          '<stop offset="0%" stop-color="#FFFFFF"/>' +
          '<stop offset="56%" stop-color="#FCF9F2"/>' +
          '<stop offset="100%" stop-color="#F1EAE0"/>' +
        '</radialGradient>' +
        '<pattern id="p17-grid" width="44" height="44" patternUnits="userSpaceOnUse">' +
          '<path d="M44 0 H0 V44" fill="none" stroke="rgba(190,151,72,.10)" stroke-width="1"/>' +
        '</pattern>' +
        '<linearGradient id="p17-norm" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#EEF4FB"/><stop offset="100%" stop-color="#DCE7F5"/></linearGradient>' +
        '<linearGradient id="p17-low" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#C8DFF8"/><stop offset="100%" stop-color="#9FC4EE"/></linearGradient>' +
        '<linearGradient id="p17-origin" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#175DC6"/><stop offset="100%" stop-color="#013895"/></linearGradient>' +
        '<linearGradient id="p17-mid" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#F8C152"/><stop offset="100%" stop-color="#D97B16"/></linearGradient>' +
        '<linearGradient id="p17-high" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#F25C6E"/><stop offset="100%" stop-color="#C81E32"/></linearGradient>' +
        '<linearGradient id="p17-arc-hi" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#BE9748"/><stop offset="100%" stop-color="#DC2626"/></linearGradient>' +
        '<linearGradient id="p17-arc-md" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#013895"/><stop offset="100%" stop-color="#D97706"/></linearGradient>' +
        '<filter id="p17-shadow" x="-10%" y="-10%" width="120%" height="125%">' +
          '<feDropShadow dx="0" dy="10" stdDeviation="8" flood-color="#132B47" flood-opacity=".16"/>' +
        '</filter>' +
      '</defs>' +
      /* 瓷白暖纸底板 + 细金坐标网格 + 同心罗盘标尺 */
      '<rect width="1096" height="640" fill="url(#p17-bg-rad)"/>' +
      '<rect width="1096" height="640" fill="url(#p17-grid)"/>' +
      '<g stroke="rgba(1,56,149,.08)" fill="none" stroke-dasharray="4 6">' +
        '<circle cx="628" cy="356" r="145"/><circle cx="628" cy="356" r="252"/><circle cx="628" cy="356" r="360"/>' +
      '</g>' +
      /* 3D 浮雕侧壁厚度 + 柔和投影 */
      '<g transform="translate(0,6)" fill="#B5C9E2" stroke="#9DB6D6" stroke-width=".8" filter="url(#p17-shadow)">' +
        P17_PROVS.map(function (p) { return '<path d="' + p.d + '"/>'; }).join("") +
      '</g>' +
      '<g transform="translate(0,3)" fill="#D0DFF0">' +
        P17_PROVS.map(function (p) { return '<path d="' + p.d + '"/>'; }).join("") +
      '</g>' +
      /* 34 省级行政区主体热力层（悬停即刻点亮） */
      '<g class="p17-provs">' +
        P17_PROVS.map(function (p, i) {
          return '<path class="p17-prov lvl-' + p.l + '" data-pi="' + i + '" d="' + p.d + '"/>';
        }).join("") +
      '</g>' +
      /* 省份文字 */
      '<g class="p17-lbls" pointer-events="none">' +
        P17_PROVS.filter(function (p) { return p.n !== "香港" && p.n !== "澳门" && p.n !== "天津"; }).map(function (p) {
          var cls = (p.l === "high" || p.l === "mid") ? "p17-lbl is-hot" : (p.l === "origin" ? "p17-lbl is-ori" : "p17-lbl");
          return '<text class="' + cls + '" x="' + p.lx + '" y="' + p.ly + '">' + p.n + '</text>';
        }).join("") +
      '</g>' +
      /* 跨省窜货流向动态飞线 */
      '<g class="p17-arcs" fill="none" pointer-events="none">' +
        P17_ARCS.map(function (arc, ai) {
          var d = p17ArcPath(P17_ORIGIN, arc);
          var stroke = arc.tier === "high" ? "url(#p17-arc-hi)" : "url(#p17-arc-md)";
          var orbCol = arc.tier === "high" ? "#E11D48" : "#D97706";
          return (
            '<path id="p17-arc-' + ai + '" d="' + d + '" stroke="' + stroke + '" stroke-width="1.9" stroke-dasharray="5 5" opacity=".78"/>' +
            '<path class="p17-arc-flow" d="' + d + '" stroke="' + orbCol + '" stroke-width="2.8" stroke-linecap="round" pathLength="100" style="animation-delay:' + arc.delay + '"/>'
          );
        }).join("") +
      '</g>' +
      /* 产源基地金星信标（内蒙古·兰格格） */
      '<g transform="translate(' + P17_ORIGIN.x + ',' + P17_ORIGIN.y + ')" pointer-events="none">' +
        '<circle class="p17-ring-gold" r="14" fill="none" stroke="#E8C27A" stroke-width="1.8"/>' +
        '<circle r="6" fill="#E8C27A" stroke="#013895" stroke-width="2"/>' +
        '<circle r="2.2" fill="#FFFFFF"/>' +
      '</g>' +
      /* 重点预警雷达脉冲波点 */
      '<g class="p17-dots" pointer-events="none">' +
        P17_ARCS.map(function (arc) {
          var col = arc.tier === "high" ? "#DC2626" : "#D97706";
          var rMain = arc.tier === "high" ? 5.2 : 4.2;
          return (
            '<g transform="translate(' + arc.x + ',' + arc.y + ')">' +
              '<circle class="p17-radar-ring" r="6" fill="none" stroke="' + col + '" stroke-width="1.8" style="animation-delay:' + arc.delay + '"/>' +
              '<circle class="p17-radar-ring" r="6" fill="none" stroke="' + col + '" stroke-width="1.2" style="animation-delay:' + (parseFloat(arc.delay) + 1.1) + 's"/>' +
              '<circle r="' + rMain + '" fill="' + col + '" stroke="#FFFFFF" stroke-width="1.8"/>' +
            '</g>'
          );
        }).join("") +
      '</g>' +
      /* 标准南海诸岛附图框（瓷白浅色毛玻璃 + 官方十段线） */
      '<g class="p17-inset" pointer-events="none">' +
        '<rect x="962" y="466" width="116" height="156" rx="6" fill="rgba(255,255,255,.88)" stroke="rgba(1,56,149,.26)" stroke-width="1.2"/>' +
        P17_NANHAI.islands.map(function (d) { return '<path d="' + d + '" fill="#DCE7F5" stroke="#013895" stroke-width=".75"/>'; }).join("") +
        P17_NANHAI.dashes.map(function (d) { return '<path d="' + d + '" fill="none" stroke="#013895" stroke-width="1.35" stroke-linecap="round" opacity=".78"/>'; }).join("") +
        '<text x="1020" y="611" text-anchor="middle" fill="#475C75" font-size="11" font-weight="600" letter-spacing="2">南海诸岛</text>' +
      '</g>' +
    '</svg>';

  slides.push({
    page: 17,
    chapter: 3,
    layout: "anti-diversion",
    title: "消费者和促销员每一次扫码都在帮我们进行窜货预警判断",
    kicker: "扫码数据 → 区域比对 → 窜货预警 → 稽查处理 · 悬浮任意省份查看异地扫码详情",
    html:
      '<div class="p17">' +
      '<figure class="p17-map" data-anim="fade">' +
        p17MapSvg +
        /* 左上态势标题 */
        '<div class="p17-hud-tl">' +
          '<div class="p17-hud-title"><span class="p17-live-dot"></span>全国产品异地扫码态势监控</div>' +
          '<div class="p17-hud-sub">ANTI-DIVERSION REAL-TIME RADAR · 全域防窜货热力追踪</div>' +
        '</div>' +
        /* 右上指标胶囊 */
        '<div class="p17-hud-tr">' +
          '<div class="p17-stat"><span>预警省份</span><b class="is-hot" data-count-to="6" data-suffix=" 省" data-duration="900">6 省</b></div>' +
          '<div class="p17-stat"><span>高发焦点</span><b>苏 / 鲁 / 粤</b></div>' +
          '<div class="p17-stat"><span>监测覆盖</span><b class="is-gold" data-count-to="34" data-suffix=" 省区" data-duration="1100">34 省区</b></div>' +
        '</div>' +
        /* 左下瓷白图例卡 */
        '<div class="p17-legend">' +
          '<div class="p17-lg-hd">异地扫码预警层级</div>' +
          '<div class="p17-lg-row"><i style="background:linear-gradient(135deg,#F25C6E,#C81E32)"></i><span>500+ 次 · 高发预警</span></div>' +
          '<div class="p17-lg-row"><i style="background:linear-gradient(135deg,#F8C152,#D97B16)"></i><span>101–500 次 · 中度预警</span></div>' +
          '<div class="p17-lg-row"><i style="background:linear-gradient(135deg,#C8DFF8,#9FC4EE)"></i><span>11–100 次 · 低频关注</span></div>' +
          '<div class="p17-lg-row"><i style="background:linear-gradient(135deg,#175DC6,#013895);border:1px solid #BE9748"></i><span>兰格格产源基地</span></div>' +
        '</div>' +
        /* 交互式省份详情浮窗 */
        '<div class="p17-tip" data-p17-tip aria-hidden="true">' +
          '<div class="p17-tip-hd"><b data-tip-name>江苏省</b><span data-tip-st>一级高发预警</span></div>' +
          '<div class="p17-tip-val">异地扫码 <b data-tip-cnt>862</b> 次</div>' +
          '<div class="p17-tip-nt" data-tip-nt>异地扫码集中于苏南商超 · 已推送稽查</div>' +
        '</div>' +
        '<div class="p17-corner c-tl"></div><div class="p17-corner c-tr"></div><div class="p17-corner c-bl"></div><div class="p17-corner c-br"></div>' +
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
      "#s17 .p17-map{position:absolute;left:0;top:0;width:1096px;height:640px;margin:0;border-radius:12px;background:#FCF9F2;border:1px solid var(--line);overflow:hidden;box-shadow:0 18px 44px rgba(19,43,71,.09)}" +
      "#s17 .p17-map-svg{position:absolute;inset:0;width:100%;height:100%;display:block}" +
      /* 34 省热力色彩与悬停高亮 */
      "#s17 .p17-prov{stroke:#FFFFFF;stroke-width:1.05;stroke-linejoin:round;cursor:pointer;transition:filter .22s,stroke .22s,stroke-width .22s}" +
      "#s17 .p17-prov.lvl-norm{fill:url(#p17-norm)}" +
      "#s17 .p17-prov.lvl-low{fill:url(#p17-low)}" +
      "#s17 .p17-prov.lvl-origin{fill:url(#p17-origin);stroke:#E8C27A;stroke-width:1.5}" +
      "#s17 .p17-prov.lvl-mid{fill:url(#p17-mid);stroke:#FFFFFF;stroke-width:1.3}" +
      "#s17 .p17-prov.lvl-high{fill:url(#p17-high);stroke:#FFFFFF;stroke-width:1.4}" +
      "#s17 .p17-prov:hover{filter:brightness(1.09) drop-shadow(0 4px 10px rgba(1,56,149,.28));stroke:#BE9748;stroke-width:2.2}" +
      /* 省份文字 */
      "#s17 .p17-lbl{fill:#37516E;font-size:10.5px;font-weight:600;text-anchor:middle;dominant-baseline:central;paint-order:stroke;stroke:rgba(255,255,255,.92);stroke-width:2.6px}" +
      "#s17 .p17-lbl.is-hot{fill:#FFFFFF;font-size:12px;font-weight:700;stroke:rgba(120,24,18,.68);stroke-width:2.4px}" +
      "#s17 .p17-lbl.is-ori{fill:#FEF08A;font-size:12px;font-weight:700;stroke:rgba(1,40,104,.85);stroke-width:2.4px}" +
      /* 动态飞线与雷达波 */
      "@keyframes p17Arc{0%{stroke-dasharray:0 100;stroke-dashoffset:0;opacity:0}15%{stroke-dasharray:18 100;opacity:1}85%{stroke-dasharray:18 100;stroke-dashoffset:-82;opacity:1}100%{stroke-dasharray:0 100;stroke-dashoffset:-100;opacity:0}}" +
      "@keyframes p17Radar{0%{r:5;opacity:.92}100%{r:27;opacity:0}}" +
      "@keyframes p17GoldPulse{0%,100%{r:10;opacity:.95}50%{r:18;opacity:.25}}" +
      "@keyframes p17Live{0%,100%{box-shadow:0 0 0 0 rgba(22,163,74,.55)}60%{box-shadow:0 0 0 7px rgba(22,163,74,0)}}" +
      "#s17 .p17-arc-flow{stroke-dasharray:16 100;animation:p17Arc 3.2s linear infinite}" +
      "#s17 .p17-radar-ring{animation:p17Radar 2.4s ease-out infinite}" +
      "#s17 .p17-ring-gold{animation:p17GoldPulse 2.6s ease-in-out infinite}" +
      "body.no-motion #s17 .p17-arc-flow,body.no-motion #s17 .p17-radar-ring,body.no-motion #s17 .p17-ring-gold{animation:none}" +
      /* 精致金色角标 */
      "#s17 .p17-corner{position:absolute;width:16px;height:16px;border-color:rgba(190,151,72,.78);border-style:solid;pointer-events:none;z-index:4}" +
      "#s17 .c-tl{left:10px;top:10px;border-width:2px 0 0 2px}#s17 .c-tr{right:10px;top:10px;border-width:2px 2px 0 0}" +
      "#s17 .c-bl{left:10px;bottom:10px;border-width:0 0 2px 2px}#s17 .c-br{right:10px;bottom:10px;border-width:0 2px 2px 0}" +
      /* 左上标题 HUD */
      "#s17 .p17-hud-tl{position:absolute;left:24px;top:20px;z-index:3;pointer-events:none}" +
      "#s17 .p17-hud-title{display:flex;align-items:center;gap:9px;font-size:20px;font-weight:700;letter-spacing:.05em;color:var(--ink)}" +
      "#s17 .p17-live-dot{width:8px;height:8px;border-radius:50%;background:#16A34A;animation:p17Live 2.2s ease-out infinite}" +
      "#s17 .p17-hud-sub{margin-top:4px;font-family:var(--latin);font-size:11px;letter-spacing:.14em;color:var(--muted)}" +
      /* 右上指标胶囊 */
      "#s17 .p17-hud-tr{position:absolute;right:24px;top:18px;z-index:3;display:flex;gap:10px;pointer-events:none}" +
      "#s17 .p17-stat{display:flex;flex-direction:column;gap:2px;padding:7px 14px;border-radius:8px;background:rgba(255,255,255,.92);border:1px solid var(--line);border-top:2px solid var(--navy);box-shadow:0 6px 16px rgba(19,43,71,.06)}" +
      "#s17 .p17-stat span{font-size:11px;color:var(--muted);letter-spacing:.04em}" +
      "#s17 .p17-stat b{font-family:var(--latin);font-size:16px;font-weight:700;color:var(--navy);letter-spacing:.02em}" +
      "#s17 .p17-stat b.is-hot{color:#DC2626}" +
      "#s17 .p17-stat b.is-gold{color:#A67B28}" +
      /* 左下瓷白图例卡 */
      "#s17 .p17-legend{position:absolute;left:22px;bottom:22px;z-index:3;padding:12px 15px;border-radius:8px;background:rgba(255,255,255,.92);border:1px solid var(--line);border-left:3px solid var(--gold);box-shadow:0 8px 20px rgba(19,43,71,.07);pointer-events:none}" +
      "#s17 .p17-lg-hd{font-size:12px;font-weight:700;letter-spacing:.06em;color:var(--navy);margin-bottom:8px}" +
      "#s17 .p17-lg-row{display:flex;align-items:center;gap:8px;font-size:12px;color:var(--ink);line-height:1.85}" +
      "#s17 .p17-lg-row i{width:13px;height:9px;border-radius:2px;display:inline-block;flex:0 0 auto}" +
      /* 悬停详情浮窗（亮色奢华卡片） */
      "#s17 .p17-tip{position:absolute;left:0;top:0;z-index:10;min-width:224px;max-width:270px;padding:12px 15px;border-radius:8px;background:rgba(255,255,255,.97);border:1px solid rgba(190,151,72,.78);border-top:3px solid var(--navy);box-shadow:0 16px 36px rgba(19,43,71,.18);pointer-events:none;opacity:0;transform:translate(-50%,-115%) scale(.96);transition:opacity .18s,transform .18s var(--ease)}" +
      "#s17 .p17-tip.is-show{opacity:1;transform:translate(-50%,-115%) scale(1)}" +
      "#s17 .p17-tip-hd{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:6px}" +
      "#s17 .p17-tip-hd b{font-size:16px;color:var(--ink);letter-spacing:.03em}" +
      "#s17 .p17-tip-hd span{font-size:11.5px;font-weight:700;color:#FFFFFF;background:var(--navy);padding:2px 8px;border-radius:99px}" +
      "#s17 .p17-tip-val{font-size:13px;color:var(--muted);margin-bottom:5px}" +
      "#s17 .p17-tip-val b{font-family:var(--latin);font-size:19px;color:#DC2626;margin:0 3px}" +
      "#s17 .p17-tip-nt{font-size:12px;line-height:1.5;color:#41546A}" +
      /* 右侧 4 步判断链 */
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
      if (!el.dataset.p17Bound) {
        el.dataset.p17Bound = "1";
        var tip = el.querySelector("[data-p17-tip]");
        var tName = el.querySelector("[data-tip-name]");
        var tSt = el.querySelector("[data-tip-st]");
        var tCnt = el.querySelector("[data-tip-cnt]");
        var tNt = el.querySelector("[data-tip-nt]");
        var paths = el.querySelectorAll(".p17-prov");
        Array.prototype.forEach.call(paths, function (path) {
          path.addEventListener("mouseenter", function () {
            var p = P17_PROVS[Number(path.getAttribute("data-pi"))];
            if (!p || !tip) return;
            if (tName) tName.textContent = p.f;
            if (tSt) tSt.textContent = p.st;
            if (tCnt) tCnt.textContent = p.l === "origin" ? "源头" : p.s;
            if (tNt) tNt.textContent = p.nt;
            var tx = Math.max(150, Math.min(930, p.x));
            var ty = Math.max(140, Math.min(590, p.y));
            tip.style.left = tx + "px";
            tip.style.top = ty + "px";
            tip.classList.add("is-show");
          });
          path.addEventListener("mouseleave", function () {
            if (tip) tip.classList.remove("is-show");
          });
        });
      }
      if (api && api.reduced && api.reduced()) {
        settle(el);
        return null;
      }
      return window.Flow.run(el, { step: 560, flowGap: 0 });
    }
  });

  /* ============================================================
     P18 区域终端覆盖及活跃度分析（瓷白暖金矢量城市作战地图 + 活跃度分层 + 悬停档案）
     ============================================================ */

  var P18_NODES = [
    /* 高活跃（深皇家蓝 #013895，300+ 次/月） */
    { id: 1,  x: 412, y: 248, tier: "high", kind: "精品商超", name: "天河城旗舰商超",   scans: 468, cases: 42, addr: "天河核心商圈 · 天河路208号", advice: "核心标杆网点 · 保持堆头陈列与高频促销", def: true },
    { id: 2,  x: 560, y: 276, tier: "high", kind: "连锁鲜奶吧", name: "珠江新城鲜奶坊", scans: 412, cases: 38, addr: "CBD中轴 · 花城大道85号",     advice: "白领复购极高 · 重点投放消费者红包活动" },
    { id: 3,  x: 294, y: 212, tier: "high", kind: "大型商超", name: "体育西永旺超市",   scans: 386, cases: 35, addr: "体育西路 · 广百商圈B1层",    advice: "客流密集 · 同步开启店长开箱返利激励" },
    { id: 4,  x: 492, y: 368, tier: "high", kind: "现饮餐饮", name: "猎德滨江餐吧",     scans: 354, cases: 31, addr: "珠江北岸 · 猎德大道26号",    advice: "夜间现饮旺盛 · 强化促销员开瓶扫码奖励" },
    { id: 5,  x: 696, y: 232, tier: "high", kind: "大型商超", name: "员村盒马鲜生",     scans: 338, cases: 29, addr: "黄埔大道中 · 员村四横路",    advice: "线上线下双动销 · 优先保障冷链配货" },
    { id: 6,  x: 224, y: 342, tier: "high", kind: "连锁便利", name: "越秀东山口便利总店", scans: 319, cases: 27, addr: "署前路 · 东山口商业街",    advice: "社区高频消费 · 维持冰柜黄金排面" },
    { id: 7,  x: 636, y: 392, tier: "high", kind: "现饮酒廊", name: "琶洲汇精酿餐吧",   scans: 312, cases: 26, addr: "滨江东 · 琶洲西区会展带",    advice: "商务宴请集中 · 建议配置大额扫码抽奖" },
    { id: 8,  x: 346, y: 454, tier: "high", kind: "社区超市", name: "海珠滨江华润万家", scans: 305, cases: 25, addr: "滨江中路 · 江南西片区",      advice: "家庭整箱购买多 · 推满赠促销拉动客单" },

    /* 中活跃（中钴蓝 #2D74DA，100–299 次/月） */
    { id: 9,  x: 358, y: 158, tier: "mid",  kind: "便利店",   name: "林和东全家便利",   scans: 224, cases: 18, addr: "林和东路 · 东站写字楼群",    advice: "通勤客群稳定 · 可叠加早餐组合券" },
    { id: 10, x: 484, y: 182, tier: "mid",  kind: "社区商超", name: "石牌桥百佳超市",   scans: 198, cases: 16, addr: "天河东路 · 石牌桥地铁口",    advice: "动销稳健 · 鼓励店长积极参与箱内码扫码" },
    { id: 11, x: 618, y: 172, tier: "mid",  kind: "现饮茶饮", name: "岗顶轻食饮品站",   scans: 182, cases: 15, addr: "中山大道西 · 岗顶商圈",      advice: "年轻客群多 · 适合扫码抽奖裂变拉新" },
    { id: 12, x: 258, y: 282, tier: "mid",  kind: "社区生鲜", name: "杨箕钱大妈优选",   scans: 164, cases: 14, addr: "中山一路 · 杨箕社区",        advice: "生鲜引流强 · 提升冷柜首层陈列曝光" },
    { id: 13, x: 768, y: 312, tier: "mid",  kind: "大型商超", name: "科韵路沃尔玛",     scans: 156, cases: 13, addr: "科韵中路 · 信息港园区",      advice: "园区下班采购集中 · 加强周末试饮推广" },
    { id: 14, x: 528, y: 486, tier: "mid",  kind: "现饮餐饮", name: "广州塔南轻餐馆",   scans: 142, cases: 12, addr: "艺苑路 · 广州塔商圈",        advice: "文旅人流大 · 强化桌面扫码立牌引导" },
    { id: 15, x: 168, y: 248, tier: "mid",  kind: "社区超市", name: "农林下路美宜佳",   scans: 128, cases: 11, addr: "农林下路 · 社区主街",        advice: "稳步增长中 · 跟进月度进货返利达标" },

    /* 低活跃（浅天蓝 #85B8F2，1–99 次/月） */
    { id: 16, x: 188, y: 164, tier: "low",  kind: "社区小店", name: "先烈中路便利屋",   scans: 62,  cases: 5,  addr: "先烈中路 · 居民区入口",      advice: "动销偏低 · 安排业代巡店检查陈列与冰柜" },
    { id: 17, x: 734, y: 156, tier: "low",  kind: "校园超市", name: "华景新城生活超市", scans: 48,  cases: 4,  addr: "华景路 · 社区东门",          advice: "进货频次低 · 可定向推送店长首单激励" },
    { id: 18, x: 838, y: 242, tier: "low",  kind: "园区便利", name: "棠下软件园7-11",   scans: 54,  cases: 4,  addr: "棠下科新路 · 产业园",        advice: "扫码率待提升 · 增加收银台扫码贴纸" },
    { id: 19, x: 246, y: 472, tier: "low",  kind: "社区商超", name: "前进路惠民超市",   scans: 38,  cases: 3,  addr: "前进路 · 江南大道北",        advice: "临近高活跃区 · 可复制周边标杆活动方案" },
    { id: 20, x: 714, y: 494, tier: "low",  kind: "现饮小馆", name: "赤岗滨江茶餐吧",   scans: 44,  cases: 4,  addr: "新港东路 · 赤岗片区",        advice: "尚未绑定促销员 · 优先引导促销员注册激活" },

    /* 未覆盖·待开拓（纯白虚线金圈，0 次） */
    { id: 21, x: 442, y: 122, tier: "none", kind: "空白商超", name: "燕塘商业广场超市", scans: 0,   cases: 0,  addr: "燕岭路 · 燕塘地铁商圈",      advice: "未覆盖空白点 · 建议纳入本周业代拜访清单" },
    { id: 22, x: 846, y: 374, tier: "none", kind: "空白餐饮", name: "金融城滨江美食汇", scans: 0,   cases: 0,  addr: "黄埔大道东 · 金融城起步区",  advice: "高潜力现饮集群 · 重点推进首单铺货签约" },
    { id: 23, x: 142, y: 416, tier: "none", kind: "空白商超", name: "海印桥南社区生鲜", scans: 0,   cases: 0,  addr: "东晓路 · 海印南片区",        advice: "社区人口密集 · 建议搭配试销政策快速切入" },
    { id: 24, x: 608, y: 534, tier: "none", kind: "空白便利", name: "客村地铁连锁便利", scans: 0,   cases: 0,  addr: "新港中路 · 客村商圈",        advice: "高人流空白终端 · 纳入渠道网格作战目标" },
    { id: 25, x: 874, y: 174, tier: "none", kind: "空白商超", name: "车陂大型购物中心", scans: 0,   cases: 0,  addr: "中山大道中 · 车陂片区",      advice: "东翼区域空白点 · 联动当地经销商联合开拓" },
    { id: 26, x: 374, y: 344, tier: "none", kind: "空白现饮", name: "五羊邨时尚餐吧",   scans: 0,   cases: 0,  addr: "寺右新马路 · 五羊新城",      advice: "周边覆盖率高 · 顺路扫街即可快速转化" }
  ];

  var P18_TIER_META = {
    high: { label: "已覆盖 · 高活跃", badgeCls: "is-high", r: 15 },
    mid:  { label: "已覆盖 · 中活跃", badgeCls: "is-mid",  r: 12.5 },
    low:  { label: "已覆盖 · 低活跃", badgeCls: "is-low",  r: 10.5 },
    none: { label: "未覆盖 · 待开拓", badgeCls: "is-none", r: 10.5 }
  };

  var p18MapSvg =
    '<svg class="p18-map-svg" viewBox="0 0 1000 640" role="img" aria-label="区域终端覆盖及活跃度作战地图">' +
      '<defs>' +
        '<radialGradient id="p18-bg" cx="50%" cy="46%" r="72%">' +
          '<stop offset="0%" stop-color="#FFFFFF"/><stop offset="65%" stop-color="#FAF7F0"/><stop offset="100%" stop-color="#F1ECE1"/>' +
        '</radialGradient>' +
        '<radialGradient id="p18-heat-a" cx="50%" cy="50%" r="50%">' +
          '<stop offset="0%" stop-color="rgba(1,56,149,.22)"/><stop offset="55%" stop-color="rgba(59,130,246,.08)"/><stop offset="100%" stop-color="rgba(59,130,246,0)"/>' +
        '</radialGradient>' +
        '<radialGradient id="p18-heat-b" cx="50%" cy="50%" r="50%">' +
          '<stop offset="0%" stop-color="rgba(190,151,72,.20)"/><stop offset="60%" stop-color="rgba(190,151,72,.06)"/><stop offset="100%" stop-color="rgba(190,151,72,0)"/>' +
        '</radialGradient>' +
        '<linearGradient id="p18-river" x1="0" y1="0" x2="1" y2="0">' +
          '<stop offset="0%" stop-color="#CBE3FA"/><stop offset="50%" stop-color="#DDF0FF"/><stop offset="100%" stop-color="#C2DEFA"/>' +
        '</linearGradient>' +
        '<filter id="p18-pin-sh" x="-40%" y="-40%" width="180%" height="180%">' +
          '<feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="#0A2240" flood-opacity=".22"/>' +
        '</filter>' +
      '</defs>' +
      /* 瓷白底板 */
      '<rect width="1000" height="640" fill="url(#p18-bg)"/>' +
      /* 城市街区建筑肌理底块（低饱和精致暖灰） */
      '<g fill="#EFECE3" stroke="#E6E1D5" stroke-width=".8" opacity=".88">' +
        '<rect x="76" y="114" width="124" height="72" rx="6"/><rect x="218" y="118" width="118" height="66" rx="6"/>' +
        '<rect x="356" y="112" width="136" height="76" rx="6"/><rect x="514" y="116" width="146" height="74" rx="6"/>' +
        '<rect x="684" y="112" width="132" height="78" rx="6"/><rect x="836" y="118" width="112" height="70" rx="6"/>' +
        '<rect x="82" y="206" width="116" height="92" rx="6"/><rect x="218" y="204" width="116" height="96" rx="6"/>' +
        '<rect x="358" y="208" width="134" height="92" rx="6"/><rect x="514" y="210" width="144" height="90" rx="6"/>' +
        '<rect x="684" y="212" width="126" height="88" rx="6"/><rect x="832" y="208" width="116" height="92" rx="6"/>' +
        '<rect x="86" y="320" width="112" height="74" rx="6"/><rect x="218" y="320" width="118" height="68" rx="6"/>' +
        '<rect x="358" y="320" width="128" height="66" rx="6"/><rect x="516" y="322" width="138" height="58" rx="6"/>' +
        '<rect x="684" y="322" width="124" height="66" rx="6"/><rect x="830" y="320" width="118" height="74" rx="6"/>' +
        '<rect x="128" y="458" width="148" height="86" rx="6"/><rect x="298" y="456" width="154" height="88" rx="6"/>' +
        '<rect x="478" y="464" width="152" height="82" rx="6"/><rect x="656" y="468" width="158" height="80" rx="6"/>' +
      '</g>' +
      /* 城市绿地公园块（柔和莫兰迪淡绿） */
      '<g fill="#E2EFE6" stroke="#CDE2D4" stroke-width="1">' +
        '<path d="M538 242 Q568 228 594 248 Q604 274 584 290 Q552 296 534 276 Z"/>' +
        '<path d="M132 296 Q164 286 184 308 Q186 336 162 346 Q130 342 126 318 Z"/>' +
        '<path d="M726 338 Q764 328 784 352 Q782 378 748 384 Q718 374 726 338 Z"/>' +
      '</g>' +
      /* 穿城景观水系（珠江水道） */
      '<path d="M-20 434 C130 416, 236 392, 378 408 C510 422, 616 446, 756 436 C860 428, 938 408, 1020 418 L1020 454 C934 446, 858 466, 752 472 C612 482, 504 456, 372 442 C232 426, 128 452, -20 468 Z" fill="url(#p18-river)" stroke="#AECFEF" stroke-width="1.4"/>' +
      /* 城市多级道路网（细路 + 主干道白线） */
      '<g stroke="#FFFFFF" stroke-linecap="round" fill="none">' +
        /* 东西主干道 */
        '<path d="M0 194 Q320 198 640 192 T1000 198" stroke-width="8"/>' +
        '<path d="M0 308 Q360 314 680 304 T1000 312" stroke-width="9"/>' +
        '<path d="M0 508 Q340 502 680 516 T1000 504" stroke-width="7"/>' +
        /* 南北主干道（含跨江桥梁） */
        '<path d="M206 60 V640" stroke-width="7"/>' +
        '<path d="M346 60 V640" stroke-width="8.5"/>' +
        '<path d="M502 60 V640" stroke-width="9.5"/>' +
        '<path d="M670 60 V640" stroke-width="8"/>' +
        '<path d="M820 60 V640" stroke-width="7"/>' +
      '</g>' +
      /* 道路精细灰边线（赋予地图真实制图层次） */
      '<g stroke="rgba(160,178,198,.42)" stroke-width="1" fill="none">' +
        '<path d="M0 190 Q320 194 640 188 T1000 194"/><path d="M0 198 Q320 202 640 196 T1000 202"/>' +
        '<path d="M0 303.5 Q360 309.5 680 299.5 T1000 307.5"/><path d="M0 312.5 Q360 318.5 680 308.5 T1000 316.5"/>' +
        '<line x1="341.5" y1="60" x2="341.5" y2="640"/><line x1="350.5" y1="60" x2="350.5" y2="640"/>' +
        '<line x1="497" y1="60" x2="497" y2="640"/><line x1="507" y1="60" x2="507" y2="640"/>' +
        '<line x1="666" y1="60" x2="666" y2="640"/><line x1="674" y1="60" x2="674" y2="640"/>' +
      '</g>' +
      /* 活跃商圈热力光晕 + 作战半径标尺环 */
      '<g pointer-events="none">' +
        '<circle cx="430" cy="260" r="148" fill="url(#p18-heat-a)"/>' +
        '<circle cx="628" cy="306" r="132" fill="url(#p18-heat-a)"/>' +
        '<circle cx="332" cy="436" r="96" fill="url(#p18-heat-b)"/>' +
        '<circle cx="460" cy="296" r="120" fill="none" stroke="rgba(1,56,149,.16)" stroke-width="1.1" stroke-dasharray="4 6"/>' +
        '<circle cx="460" cy="296" r="245" fill="none" stroke="rgba(190,151,72,.22)" stroke-width="1.1" stroke-dasharray="5 7"/>' +
        '<text x="460" y="172" text-anchor="middle" fill="rgba(1,56,149,.45)" font-size="10.5" font-weight="600" letter-spacing="1.5">核心 3km 高密度战区</text>' +
        '<text x="690" y="454" text-anchor="middle" fill="#5D8BB8" font-size="11" font-weight="600" letter-spacing="3">珠江滨江现饮带</text>' +
        '<text x="278" y="302" text-anchor="middle" fill="rgba(82,102,126,.55)" font-size="10" letter-spacing="1">核心商业大道</text>' +
      '</g>' +
      /* 26 个智能分层终端节点（高活跃脉冲波 + 数值编码 + 空白开拓标识） */
      '<g class="p18-nodes">' +
        P18_NODES.map(function (nd, idx) {
          var meta = P18_TIER_META[nd.tier];
          var pulse = nd.tier === "high"
            ? '<circle class="p18-nd-pulse" r="' + meta.r + '" fill="none" stroke="#013895" stroke-width="1.6" style="animation-delay:' + ((idx % 4) * 0.55).toFixed(2) + 's"/>'
            : "";
          var inner = nd.tier === "none"
            ? '<path d="M-3.5 0 H3.5 M0 -3.5 V3.5" stroke="#BE9748" stroke-width="1.8" stroke-linecap="round"/>'
            : '<text class="p18-nd-num" y=".5">' + nd.scans + '</text>';
          return (
            '<g class="p18-nd tier-' + nd.tier + (nd.def ? ' is-sel' : '') + '" data-ni="' + idx + '" data-tier="' + nd.tier + '" transform="translate(' + nd.x + ',' + nd.y + ')">' +
              pulse +
              '<circle class="p18-nd-dot" r="' + meta.r + '" filter="url(#p18-pin-sh)"/>' +
              inner +
            '</g>'
          );
        }).join("") +
      '</g>' +
    '</svg>';

  slides.push({
    page: 18,
    chapter: 3,
    layout: "coverage-map",
    title: "区域终端覆盖及活跃度分析",
    kicker: "以终端地图作为终端覆盖作战指引 · 点击筛选活跃层级或悬浮点位查看终端档案",
    html:
      '<div class="p18">' +
      '<figure class="p18-map" data-anim="fade">' +
        p18MapSvg +
        /* 顶部作战控制台（筛选 + 实时覆盖率） */
        '<div class="p18-hud-top">' +
          '<div class="p18-flts" role="tablist" aria-label="终端活跃度筛选">' +
            '<button type="button" class="p18-flt is-on" data-tflt="all">全部终端<i>26</i></button>' +
            '<button type="button" class="p18-flt" data-tflt="high"><em class="dot d-hi"></em>高活跃<i>8</i></button>' +
            '<button type="button" class="p18-flt" data-tflt="mid"><em class="dot d-md"></em>中活跃<i>7</i></button>' +
            '<button type="button" class="p18-flt" data-tflt="low"><em class="dot d-lo"></em>低活跃<i>5</i></button>' +
            '<button type="button" class="p18-flt" data-tflt="none"><em class="dot d-no"></em>未覆盖<i>6</i></button>' +
          '</div>' +
          '<div class="p18-cov-pill">' +
            '<span class="p18-cov-lbl">示范网格覆盖率</span>' +
            '<b class="p18-cov-val" data-count-to="76.9" data-decimals="1" data-suffix="%" data-duration="1150">76.9%</b>' +
            '<span class="p18-cov-bar"><i data-fill="76.9%" style="width:76.9%"></i></span>' +
          '</div>' +
        '</div>' +
        /* 交互式终端作战档案卡（停靠于右下角净空区，绝不遮挡地图内全部 26 个终端点位！） */
        '<div class="p18-pop" data-p18-pop>' +
          '<div class="p18-pop-hd">' +
            '<span class="p18-pop-kind" data-p-kind>精品商超</span>' +
            '<span class="p18-pop-st is-high" data-p-st>已覆盖 · 高活跃</span>' +
          '</div>' +
          '<div class="p18-pop-nm" data-p-name>天河城旗舰商超</div>' +
          '<div class="p18-pop-addr" data-p-addr>天河核心商圈 · 天河路208号</div>' +
          '<div class="p18-pop-kpis">' +
            '<div><span>月扫码量</span><b data-p-scans>468 次</b></div>' +
            '<div><span>月进货量</span><b data-p-cases>42 箱</b></div>' +
          '</div>' +
          '<div class="p18-pop-adv" data-p-adv>核心标杆网点 · 保持堆头陈列与高频促销</div>' +
        '</div>' +
        /* 左下活跃度色阶条 */
        '<div class="p18-bot-bar">' +
          '<span class="p18-ramp-item"><i class="sw-no"></i>未覆盖（空白待开拓）</span>' +
          '<span class="p18-ramp-sep"></span>' +
          '<span class="p18-ramp-item"><b>活跃度色阶：</b><i class="sw-lo"></i>低 <i class="sw-md"></i>中 <i class="sw-hi"></i>高<em>颜色越深越活跃</em></span>' +
        '</div>' +
        '<div class="p18-corner c-tl"></div><div class="p18-corner c-tr"></div><div class="p18-corner c-bl"></div><div class="p18-corner c-br"></div>' +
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
      "#s18 .p18-map{position:absolute;left:0;top:0;width:1000px;height:640px;margin:0;border-radius:12px;background:#FAF7F0;border:1px solid var(--line);overflow:hidden;box-shadow:0 18px 44px rgba(19,43,71,.09)}" +
      "#s18 .p18-map-svg{position:absolute;inset:0;width:100%;height:100%;display:block}" +
      /* 金色角标 */
      "#s18 .p18-corner{position:absolute;width:14px;height:14px;border-color:rgba(190,151,72,.75);border-style:solid;pointer-events:none;z-index:4}" +
      "#s18 .c-tl{left:9px;top:9px;border-width:2px 0 0 2px}#s18 .c-tr{right:9px;top:9px;border-width:2px 2px 0 0}" +
      "#s18 .c-bl{left:9px;bottom:9px;border-width:0 0 2px 2px}#s18 .c-br{right:9px;bottom:9px;border-width:0 2px 2px 0}" +
      /* 顶部悬浮控制台 */
      "#s18 .p18-hud-top{position:absolute;left:18px;right:18px;top:16px;z-index:5;display:flex;align-items:center;justify-content:space-between;gap:12px}" +
      "#s18 .p18-flts{display:flex;align-items:center;gap:6px;padding:5px;border-radius:99px;background:rgba(255,255,255,.94);border:1px solid var(--line);box-shadow:0 8px 22px rgba(19,43,71,.08)}" +
      "#s18 .p18-flt{display:inline-flex;align-items:center;gap:5px;height:30px;padding:0 11px;border:none;border-radius:99px;background:transparent;font-family:inherit;font-size:12.5px;font-weight:600;color:var(--ink);cursor:pointer;transition:all .22s var(--ease)}" +
      "#s18 .p18-flt i{font-style:normal;font-family:var(--latin);font-size:11px;color:var(--muted);background:rgba(19,43,71,.07);padding:1px 6px;border-radius:99px}" +
      "#s18 .p18-flt .dot{width:8px;height:8px;border-radius:50%;display:inline-block}" +
      "#s18 .p18-flt .d-hi{background:#013895}#s18 .p18-flt .d-md{background:#2D74DA}#s18 .p18-flt .d-lo{background:#85B8F2}#s18 .p18-flt .d-no{background:#FFFFFF;border:1.5px dashed #BE9748}" +
      "#s18 .p18-flt:hover{background:#F3F7FC;color:var(--navy)}" +
      "#s18 .p18-flt.is-on{background:#013895;color:#FFFFFF}" +
      "#s18 .p18-flt.is-on i{background:rgba(255,255,255,.22);color:#F0CE86}" +
      "#s18 .p18-cov-pill{display:flex;align-items:center;gap:10px;height:40px;padding:0 16px;border-radius:99px;background:rgba(255,255,255,.94);border:1px solid var(--line);border-right:3px solid var(--gold);box-shadow:0 8px 22px rgba(19,43,71,.08)}" +
      "#s18 .p18-cov-lbl{font-size:12px;color:var(--muted)}" +
      "#s18 .p18-cov-val{font-family:var(--latin);font-size:18px;font-weight:700;color:var(--navy)}" +
      "#s18 .p18-cov-bar{width:64px;height:6px;border-radius:99px;background:#E3ECF6;overflow:hidden}" +
      "#s18 .p18-cov-bar i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,#013895,#BE9748)}" +
      /* 终端节点样式与活跃度深浅编码 */
      "#s18 .p18-nd{cursor:pointer;transition:opacity .24s,transform .24s}" +
      "#s18 .p18-nd.is-dim{opacity:.16}" +
      "#s18 .p18-nd-dot{transition:r .22s,stroke-width .22s,stroke .22s}" +
      "#s18 .tier-high .p18-nd-dot{fill:#013895;stroke:#FFFFFF;stroke-width:2.2}" +
      "#s18 .tier-mid  .p18-nd-dot{fill:#2D74DA;stroke:#FFFFFF;stroke-width:2}" +
      "#s18 .tier-low  .p18-nd-dot{fill:#85B8F2;stroke:#013895;stroke-width:1.4}" +
      "#s18 .tier-none .p18-nd-dot{fill:#FFFFFF;stroke:#BE9748;stroke-width:1.8;stroke-dasharray:3 2}" +
      "#s18 .p18-nd.is-sel .p18-nd-dot,#s18 .p18-nd:hover .p18-nd-dot{stroke:#BE9748;stroke-width:3;stroke-dasharray:none}" +
      "#s18 .p18-nd-num{font-family:var(--latin);font-size:9.5px;font-weight:700;fill:#FFFFFF;text-anchor:middle;dominant-baseline:central;pointer-events:none}" +
      "#s18 .tier-low .p18-nd-num{fill:#013895;font-size:8.5px}" +
      "@keyframes p18Pulse{0%{r:14;opacity:.75}100%{r:30;opacity:0}}" +
      "#s18 .p18-nd-pulse{animation:p18Pulse 2.6s ease-out infinite;pointer-events:none}" +
      "body.no-motion #s18 .p18-nd-pulse{animation:none}" +
      /* 终端作战档案卡（停靠于右下角净空区，实时响应任意点位悬浮/点击） */
      "#s18 .p18-pop{position:absolute;right:18px;bottom:16px;z-index:8;width:274px;padding:13px 15px;border-radius:10px;background:rgba(255,255,255,.96);border:1px solid rgba(190,151,72,.78);border-top:3px solid var(--navy);box-shadow:0 16px 36px rgba(19,43,71,.14);pointer-events:none;transition:transform .22s var(--ease),box-shadow .22s}" +
      "#s18 .p18-pop-hd{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px}" +
      "#s18 .p18-pop-kind{font-size:11px;font-weight:700;color:var(--muted);background:#F2F5F9;padding:2px 8px;border-radius:4px}" +
      "#s18 .p18-pop-st{font-size:11px;font-weight:700;padding:2px 8px;border-radius:99px;color:#FFFFFF;background:#013895}" +
      "#s18 .p18-pop-st.is-mid{background:#2D74DA}#s18 .p18-pop-st.is-low{background:#649EE6}#s18 .p18-pop-st.is-none{background:#BE9748}" +
      "#s18 .p18-pop-nm{font-size:16px;font-weight:700;color:var(--ink);line-height:1.25}" +
      "#s18 .p18-pop-addr{margin-top:3px;font-size:11.5px;color:var(--muted)}" +
      "#s18 .p18-pop-kpis{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:9px 0;padding:8px 10px;border-radius:6px;background:#F8FAFD;border:1px solid rgba(213,221,228,.75)}" +
      "#s18 .p18-pop-kpis span{display:block;font-size:10.5px;color:var(--muted)}" +
      "#s18 .p18-pop-kpis b{font-family:var(--latin);font-size:15px;color:var(--navy)}" +
      "#s18 .p18-pop-adv{font-size:11.5px;line-height:1.45;color:#394E66;padding-left:8px;border-left:2px solid var(--gold)}" +
      /* 左下活跃度色阶条 */
      "#s18 .p18-bot-bar{position:absolute;left:18px;bottom:16px;z-index:5;display:flex;align-items:center;gap:14px;padding:8px 16px;border-radius:8px;background:rgba(255,255,255,.93);border:1px solid var(--line);border-left:3px solid var(--gold);box-shadow:0 8px 20px rgba(19,43,71,.07);font-size:12px;color:var(--ink);pointer-events:none}" +
      "#s18 .p18-ramp-item{display:inline-flex;align-items:center;gap:6px}" +
      "#s18 .p18-ramp-item b{color:var(--navy);font-weight:700}" +
      "#s18 .p18-ramp-item em{font-style:normal;color:var(--muted);margin-left:2px}" +
      "#s18 .p18-ramp-sep{width:1px;height:14px;background:var(--line)}" +
      "#s18 .p18-bot-bar i{width:11px;height:11px;border-radius:50%;display:inline-block}" +
      "#s18 .sw-no{background:#FFFFFF;border:1.5px dashed #BE9748}#s18 .sw-lo{background:#85B8F2}#s18 .sw-md{background:#2D74DA}#s18 .sw-hi{background:#013895}" +
      /* 右侧既有说明栏 */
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
      "#s18 .cov-quote{margin:0;padding:16px 22px;background:rgba(190,151,72,.08);border-left:3px solid var(--gold);font-size:17px;line-height:1.8;letter-spacing:.02em;color:var(--ink)}",
    motion: function (el) {
      if (el.dataset.p18Bound) return null;
      el.dataset.p18Bound = "1";
      var pop = el.querySelector("[data-p18-pop]");
      var pKind = el.querySelector("[data-p-kind]");
      var pSt = el.querySelector("[data-p-st]");
      var pName = el.querySelector("[data-p-name]");
      var pAddr = el.querySelector("[data-p-addr]");
      var pScans = el.querySelector("[data-p-scans]");
      var pCases = el.querySelector("[data-p-cases]");
      var pAdv = el.querySelector("[data-p-adv]");
      var nodes = Array.prototype.slice.call(el.querySelectorAll(".p18-nd"));
      var flts = Array.prototype.slice.call(el.querySelectorAll("[data-tflt]"));

      function showNode(idx) {
        var nd = P18_NODES[idx];
        if (!nd || !pop) return;
        var meta = P18_TIER_META[nd.tier];
        nodes.forEach(function (n, k) { n.classList.toggle("is-sel", k === idx); });
        if (pKind) pKind.textContent = nd.kind;
        if (pSt) {
          pSt.textContent = meta.label;
          pSt.className = "p18-pop-st " + meta.badgeCls;
        }
        if (pName) pName.textContent = nd.name;
        if (pAddr) pAddr.textContent = nd.addr;
        if (pScans) pScans.textContent = nd.scans + " 次";
        if (pCases) pCases.textContent = nd.cases + " 箱";
        if (pAdv) pAdv.textContent = nd.advice;
      }

      nodes.forEach(function (g) {
        var idx = Number(g.getAttribute("data-ni"));
        g.addEventListener("mouseenter", function () { showNode(idx); });
        g.addEventListener("click", function (ev) { ev.stopPropagation(); showNode(idx); });
      });

      flts.forEach(function (btn) {
        btn.addEventListener("click", function (ev) {
          ev.stopPropagation();
          var target = btn.getAttribute("data-tflt");
          flts.forEach(function (b) { b.classList.toggle("is-on", b === btn); });
          var firstMatch = -1;
          nodes.forEach(function (n, k) {
            var ok = target === "all" || n.getAttribute("data-tier") === target;
            n.classList.toggle("is-dim", !ok);
            if (ok && firstMatch < 0) firstMatch = k;
          });
          if (firstMatch >= 0) showNode(firstMatch);
        });
      });
      return null;
    }
  });
})();
