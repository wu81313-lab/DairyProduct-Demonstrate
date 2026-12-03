/* ============================================================
   V2.2 分页：P03 公司简介 / P04 乳品案例 / P07 项目组成 / P08 赋码方案
   ============================================================ */
(function () {
  "use strict";

  var slides = window.DECK_SLIDES = window.DECK_SLIDES || [];

  /* ---------------- P03 弥特智能科技有限公司简介 ---------------- */

  var P03_ROWS = [
    {
      year: "2006",
      month: "JUN",
      title: "弥特软件成立",
      desc: "以标签电眼和喷码软件起步"
    },
    {
      year: "2012",
      month: "NOV",
      title: "乳品追溯系统",
      desc: "自2012年起，弥特便与国内乳业龙头携手，我们以独创的高速智能赋码与数据采集技术，奠定了乳品行业数字化追溯的基石，更助力客户构建了从牧场到舌尖的信任闭环，实现了品效合一的高速增长"
    },
    {
      year: "2013",
      month: "FEB",
      title: "开始集团化发展",
      desc: "为更好为客户提供全链条一体化产品，先后成立了多家子公司：",
      chips: ["盈泰软件", "泰视特视觉", "溯印喷码", "威光物联设备", "比逊弥特包装", "朝露弥特", "成都弥特"]
    },
    {
      year: "2019",
      month: "MAR",
      title: "营销全链路数字化平台发布",
      desc: "推出了基于一物一码的产品数字化，仓储数字化，渠道数字化。营销数字化，用户数字化的全链路数字化平台。",
      hl: true
    }
  ];

  slides.push({
    page: 3,
    chapter: 1,
    layout: "company-timeline",
    title: "弥特智能科技有限公司简介",
    kicker: "从标签电眼起步，到全链路数字化平台",
    html:
      '<div class="p03">' +
      '<div class="p03-collage">' +
      '<figure class="p03-big" data-anim="zoom" data-zoom data-zoom-label="弥特科技总部园区" role="button" tabindex="0"><img src="assets/media/image14.jpg" alt="弥特科技园区"></figure>' +
      '<figure class="p03-a" data-anim data-zoom data-zoom-label="高速视觉与赋码产线" role="button" tabindex="0"><img src="assets/media/image12.png" alt="生产车间"></figure>' +
      '<figure class="p03-b" data-anim data-zoom data-zoom-label="广州总部研发办公区" role="button" tabindex="0"><img src="assets/media/image13.jpg" alt="办公区"></figure>' +
      "</div>" +
      '<div class="p03-addr" data-anim="fade"><img src="assets/media/image10.png" alt="">' +
      "<span>广东省广州市黄埔区西成中街10号联东U谷黄埔科技总部港B1栋6楼&nbsp;&nbsp;·&nbsp;&nbsp;<a href=\"https://www.mtscitech.com/\" target=\"_blank\" rel=\"noopener\" data-no-advance style=\"color:var(--navy);text-decoration:none;border-bottom:1px solid rgba(190,151,72,.55);font-family:var(--latin)\">www.mtscitech.com</a></span></div>" +
      '<div class="p03-tl">' +
      '<div class="p03-axis"></div>' +
      P03_ROWS.map(function (row) {
        var body =
          '<div class="' + (row.hl ? "p03-hl fx-sheen" : "p03-plain") + '">' +
          '<div class="p03-tt">' + row.title + "</div>" +
          '<p class="p03-d">' + row.desc + "</p>" +
          (row.chips
            ? '<div class="p03-chips">' + row.chips.map(function (chip) {
                return '<span class="p03-chip">' + chip + "</span>";
              }).join("") + "</div>"
            : "") +
          "</div>";
        return (
          '<div class="p03-row" data-anim>' +
          '<div class="p03-yr"><div class="p03-year">' + row.year + '</div><div class="p03-month">' + row.month + "</div></div>" +
          '<div class="p03-node"></div>' +
          '<div class="p03-txt">' + body + "</div>" +
          "</div>"
        );
      }).join("") +
      "</div></div>",
    css:
      "#s03 .p03{position:absolute;inset:0}" +
      "#s03 .p03-collage{position:absolute;left:0;top:2px;width:560px;height:536px}" +
      "#s03 .p03-collage figure{margin:0;overflow:hidden;background:#E4EDF5;border-radius:6px;border:1px solid rgba(205,216,228,.85);cursor:zoom-in;transition:border-color .28s ease,box-shadow .28s ease}" +
      "#s03 .p03-collage img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .48s var(--ease-out)}" +
      "#s03 .p03-collage figure:hover{border-color:var(--gold);box-shadow:0 20px 40px rgba(19,43,71,.18)}" +
      "#s03 .p03-collage figure:hover img{transform:scale(1.04)}" +
      "#s03 .p03-collage figure::after{content:'放大';position:absolute;right:10px;bottom:10px;padding:3px 10px;border-radius:999px;background:rgba(9,24,42,.8);color:#FCFAF4;font-size:12px;letter-spacing:.08em;opacity:0;transform:translateY(4px);transition:all .24s ease;pointer-events:none}" +
      "#s03 .p03-collage figure:hover::after{opacity:1;transform:none}" +
      "#s03 .p03-big{position:absolute;left:0;top:0;width:560px;height:352px;box-shadow:0 14px 30px rgba(19,43,71,.10)}" +
      "#s03 .p03-big img{object-position:50% 44%}" +
      "#s03 .p03-a{position:absolute;left:0;top:364px;width:258px;height:172px;box-shadow:0 10px 24px rgba(19,43,71,.09)}" +
      "#s03 .p03-b{position:absolute;left:274px;top:344px;width:286px;height:192px;box-shadow:0 10px 24px rgba(19,43,71,.09)}" +
      "#s03 .p03-addr{position:absolute;left:2px;top:560px;display:flex;align-items:center;gap:9px;max-width:604px}" +
      "#s03 .p03-addr img{width:36px;height:36px;display:block;flex:0 0 auto;opacity:.92}" +
      "#s03 .p03-addr span{font-size:16px;line-height:1.45;color:var(--muted);letter-spacing:.01em}" +
      "#s03 .p03-tl{position:absolute;left:640px;right:0;top:4px;bottom:4px;display:flex;flex-direction:column;justify-content:space-between}" +
      "#s03 .p03-axis{position:absolute;left:197px;top:10px;bottom:10px;width:1px;background:linear-gradient(to bottom,rgba(213,221,228,0),var(--line) 7%,var(--line) 93%,rgba(213,221,228,0));transform-origin:top center}" +
      "@keyframes p03AxisIn{from{transform:scaleY(0);opacity:0}to{transform:scaleY(1);opacity:1}}" +
      "@keyframes p03NodePulse{0%,100%{box-shadow:0 0 0 5px rgba(190,151,72,.16)}50%{box-shadow:0 0 0 9px rgba(190,151,72,.04)}}" +
      "#s03.is-active .p03-axis{animation:p03AxisIn 1.1s var(--ease-out) .15s both}" +
      "#s03 .p03-row{display:flex;align-items:flex-start;transition:transform .24s ease}" +
      "#s03 .p03-row:hover{transform:translateX(4px)}" +
      "#s03 .p03-row:hover .p03-node::after{background:var(--navy);box-shadow:0 0 0 6px rgba(1,56,149,.16)}" +
      "#s03 .p03-yr{flex:0 0 180px;text-align:right;padding-right:16px}" +
      "#s03 .p03-year{font-family:var(--latin);font-size:41px;line-height:1;color:var(--blue);letter-spacing:.02em}" +
      "#s03 .p03-month{margin-top:7px;font-family:var(--latin);font-size:12px;letter-spacing:.3em;color:var(--gold)}" +
      "#s03 .p03-node{flex:0 0 34px;position:relative;align-self:stretch}" +
      "#s03 .p03-node::after{content:'';position:absolute;left:11px;top:8px;width:12px;height:12px;border-radius:50%;background:var(--gold);box-shadow:0 0 0 5px rgba(190,151,72,.16);transition:all .24s ease;animation:p03NodePulse 3.2s ease-in-out infinite}" +
      "#s03 .p03-row:nth-of-type(2) .p03-node::after{animation-delay:.55s}" +
      "#s03 .p03-row:nth-of-type(3) .p03-node::after{animation-delay:1.1s}" +
      "#s03 .p03-row:nth-of-type(4) .p03-node::after{animation-delay:1.65s}" +
      "[data-motion='off'] #s03 .p03-axis,[data-motion='off'] #s03 .p03-node::after{animation:none!important}" +
      "#s03 .p03-txt{flex:1;min-width:0;padding-left:6px}" +
      "#s03 .p03-tt{margin:0 0 7px;font-size:23px;font-weight:700;color:var(--blue);letter-spacing:.02em;line-height:1.3}" +
      "#s03 .p03-d{margin:0;font-size:17.5px;line-height:1.78;color:var(--ink)}" +
      "#s03 .p03-chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:11px}" +
      "#s03 .p03-chip{padding:4px 12px;border-radius:999px;border:1px solid rgba(190,151,72,.48);background:rgba(190,151,72,.10);color:#7C5C1D;font-size:14.5px;font-weight:600;letter-spacing:.02em;transition:all .2s ease}" +
      "#s03 .p03-chip:hover{background:#013895;border-color:#013895;color:#FFFFFF}" +
      "#s03 .p03-hl{padding:16px 24px 18px;background:linear-gradient(135deg,#013895 0%,#01255E 100%);border-radius:6px;border-left:4px solid var(--gold);box-shadow:0 12px 26px rgba(1,38,104,.16)}" +
      "#s03 .p03-hl .p03-tt{color:var(--paper)}" +
      "#s03 .p03-hl .p03-d{color:rgba(252,250,244,.92)}"
  });

  /* ---------------- P04 弥特部分乳品行业项目案例（品牌 Logo + 合作跨度可视化 + 交互筛选） ---------------- */

  var P04_KPIS = [
    { value: "20", suffix: "+", label: "乳品企业客户" },
    { value: "300", suffix: "+", label: "条全自动化产线" },
    { value: "", suffix: "", label: "十多年合作跨度", text: "2014—2026" }
  ];

  var P04_FILTERS = [
    { id: "all", label: "全部客户", count: 10 },
    { id: "group", label: "头部乳企与厂级追溯", count: 4 },
    { id: "dairy", label: "液态奶与冻品营销", count: 3 },
    { id: "global", label: "婴配奶粉与海外工厂", count: 3 }
  ];

  var P04_CLIENTS = [
    { name: "伊利", full: "内蒙古伊利实业集团", logo: "assets/img/logos/yili.png", cat: "group", tag: "12年长伴", accent: "#0072C6", start: 2014, end: 2026, active: true, points: ["与 TTS 平台数据对接", "礼盒—箱—垛全链关联"], year: "2014—2026" },
    { name: "蒙牛", full: "内蒙古蒙牛乳业（集团）股份有限公司", logo: "assets/img/logos/mengniu.png", cat: "group", tag: "厂级平台", accent: "#00A651", start: 2023, end: 2026, active: true, points: ["与 SAP / WMS / MID 对接", "厂级追溯平台建设"], year: "2023—2026" },
    { name: "风行", full: "广州风行乳制品有限公司", logo: "assets/img/logos/fengxing.png", cat: "dairy", tag: "液态奶营销", accent: "#E86C1F", start: 2021, end: 2026, active: true, points: ["液态奶防窜货", "扫码营销"], year: "2021—2026" },
    { name: "天润", full: "新疆天润生物科技股份有限公司", logo: "assets/img/logos/tianrun.png", cat: "dairy", tag: "新疆标杆", accent: "#0052A8", start: 2022, end: 2023, active: false, points: ["人工包装产线追溯", "礼盒—箱—垛关联"], year: "2022—2023" },
    { name: "纽奶乐", full: "新西兰纽奶乐乳业有限公司", logo: "assets/img/logos/newmilk.png", cat: "global", tag: "进口婴配", accent: "#1284D4", start: 2021, end: 2026, active: true, points: ["婴幼儿奶粉防窜货", "扫码营销"], year: "2021—2026" },
    { name: "越秀", full: "广州越秀乳业集团（辉山乳业）", logo: "assets/img/logos/yuexiu.png", cat: "group", tag: "越秀辉山", accent: "#E88412", start: 2019, end: 2026, active: true, points: ["覆盖越秀辉山乳业", "防窜货与质量追溯"], year: "2019—2026" },
    { name: "NZ PURE", full: "New Zealand Pure Dairy Products Ltd", logo: "assets/img/logos/nzpure.png", cat: "global", tag: "海外现场", accent: "#233245", start: 2023, end: 2026, active: true, points: ["海外工厂现场实施", "SAP 对接与出库扫码"], year: "2023—2026" },
    { name: "荷仕兰", full: "荷仕兰（中国）乳业有限公司", logo: "assets/img/logos/hoeslandt.png", cat: "global", tag: "重塑成功", accent: "#2A3E99", start: 2022, end: 2024, active: false, points: ["前序系统实施失败", "由弥特重新实施成功"], year: "2022—2024" },
    { name: "新希望", full: "四川新希望乳业有限公司", logo: "assets/img/logos/newhope.png", cat: "group", tag: "5条全自动线", accent: "#0098C8", start: 2019, end: 2024, active: false, points: ["5 条全自动化产线", "礼盒—箱—垛关联"], year: "2019—2024" },
    { name: "五羊", full: "广东五羊冷冻食品有限公司", logo: "assets/img/logos/wuyang.png", cat: "dairy", tag: "10年合作", accent: "#D3242B", start: 2016, end: 2026, active: true, points: ["2 厂 5 线全链追溯", "冷冻食品防窜货"], year: "2016—2026" }
  ];

  slides.push({
    page: 4,
    chapter: 1,
    layout: "case-grid",
    title: "弥特部分乳品行业项目案例",
    kicker: "选取十家代表性乳品客户 · 覆盖产线赋码、防窜营销到海外厂级追溯",
    html:
      '<div class="p04">' +
      '<div class="p04-bar">' +
        '<div class="p04-kpis">' +
        P04_KPIS.map(function (kpi) {
          var head = kpi.value
            ? '<span class="p04-kv" data-count-to="' + kpi.value + '" data-suffix="' + kpi.suffix + '">' + kpi.value + kpi.suffix + "</span>"
            : '<span class="p04-kv p04-kv-range">' + kpi.text + "</span>";
          return '<div class="p04-kpi" data-anim>' + head + '<span class="p04-kl">' + kpi.label + "</span></div>";
        }).join("") +
        "</div>" +
        '<div class="p04-filters" role="tablist" aria-label="客户分类筛选">' +
        P04_FILTERS.map(function (f, fi) {
          return '<button type="button" class="p04-flt' + (fi === 0 ? " is-on" : "") + '" data-flt="' + f.id + '">' + f.label + '<i>' + f.count + "</i></button>";
        }).join("") +
        "</div>" +
      "</div>" +
      '<div class="p04-grid">' +
      P04_CLIENTS.map(function (c, idx) {
        var leftPct = ((c.start - 2014) / 12 * 100).toFixed(1);
        var widthPct = Math.max(12, ((c.end - c.start) / 12 * 100)).toFixed(1);
        return (
          '<article class="p04-card" data-anim data-cat="' + c.cat + '" style="--accent:' + c.accent + ';--ci:' + idx + '">' +
            '<div class="p04-logo-box">' +
              '<img class="p04-logo" src="' + c.logo + '" alt="' + c.name + ' Logo">' +
            "</div>" +
            '<div class="p04-head">' +
              '<div class="p04-nm-row"><div class="p04-nm">' + c.name + '</div><span class="p04-tag">' + c.tag + "</span></div>" +
              '<div class="p04-full" title="' + c.full + '">' + c.full + "</div>" +
            "</div>" +
            '<ul class="p04-pts">' + c.points.map(function (p) {
              return "<li>" + p + "</li>";
            }).join("") + "</ul>" +
            '<div class="p04-foot">' +
              '<div class="p04-span-track" aria-hidden="true"><span class="p04-span-fill" style="left:' + leftPct + '%;width:' + widthPct + '%"></span></div>' +
              '<div class="p04-yr-row">' +
                '<span class="p04-yr">' + c.year + "</span>" +
                (c.active ? '<span class="p04-live"><i></i>持续合作</span>' : '<span class="p04-done">验收交付</span>') +
              "</div>" +
            "</div>" +
          "</article>"
        );
      }).join("") +
      "</div></div>",
    css:
      "#s04 .p04{position:absolute;inset:0;display:flex;flex-direction:column;gap:18px}" +
      /* 顶部指标与交互筛选栏 */
      "#s04 .p04-bar{flex:0 0 80px;display:flex;align-items:center;justify-content:space-between;gap:24px;padding:0 24px;background:#FFFFFF;border:1px solid var(--line);border-left:4px solid var(--gold);box-shadow:0 6px 20px rgba(19,43,71,.04)}" +
      "#s04 .p04-kpis{display:flex;align-items:center;gap:28px}" +
      "#s04 .p04-kpi{display:flex;align-items:baseline;gap:10px}" +
      "#s04 .p04-kpi+.p04-kpi{padding-left:28px;border-left:1px solid var(--line)}" +
      "#s04 .p04-kv{font-family:var(--latin);font-size:38px;font-weight:700;line-height:1;color:var(--navy);letter-spacing:.01em;white-space:nowrap}" +
      "#s04 .p04-kv-range{font-size:32px;letter-spacing:.02em}" +
      "#s04 .p04-kl{font-size:15px;color:var(--muted);letter-spacing:.02em;white-space:nowrap}" +
      "#s04 .p04-filters{display:flex;align-items:center;gap:8px}" +
      "#s04 .p04-flt{display:inline-flex;align-items:center;gap:6px;height:36px;padding:0 13px;font-family:inherit;font-size:13.5px;font-weight:600;color:var(--ink);background:#F8F6F0;border:1px solid var(--line);border-radius:99px;cursor:pointer;transition:all .24s var(--ease)}" +
      "#s04 .p04-flt i{font-style:normal;font-family:var(--latin);font-size:12px;color:var(--muted);background:rgba(19,43,71,.07);padding:1px 6px;border-radius:99px}" +
      "#s04 .p04-flt:hover{border-color:var(--navy);color:var(--navy);background:#FFFFFF}" +
      "#s04 .p04-flt.is-on{background:#013895;border-color:#013895;color:#FFFFFF;box-shadow:0 6px 16px rgba(1,56,149,.20)}" +
      "#s04 .p04-flt.is-on i{background:rgba(255,255,255,.20);color:#F0CE86}" +
      /* 5×2 品牌案例卡片墙 */
      "#s04 .p04-grid{flex:1;min-height:0;display:grid;grid-template-columns:repeat(5,1fr);grid-template-rows:1fr 1fr;gap:16px}" +
      "#s04 .p04-card{position:relative;display:flex;flex-direction:column;background:#FFFFFF;border:1px solid var(--line);border-radius:10px;overflow:hidden;box-shadow:0 8px 22px rgba(19,43,71,.05);transition:transform .32s var(--ease),box-shadow .32s var(--ease),border-color .32s var(--ease),opacity .32s var(--ease)}" +
      "#s04 .p04-card::before{content:'';position:absolute;left:0;top:0;right:0;height:3.5px;background:linear-gradient(90deg,var(--accent,var(--navy)),#BE9748);opacity:.92;z-index:2}" +
      "#s04 .p04-card:hover{transform:translateY(-6px);border-color:rgba(190,151,72,.82);box-shadow:0 18px 36px rgba(1,40,104,.13)}" +
      "#s04 .p04-card.is-dim{opacity:.24;transform:scale(.97);filter:grayscale(.65)}" +
      "#s04 .p04-card.is-hit{border-color:var(--gold);box-shadow:0 14px 32px rgba(1,56,149,.12)}" +
      /* Logo 展示台（纯净无遮挡） */
      "#s04 .p04-logo-box{position:relative;height:80px;display:flex;align-items:center;justify-content:center;padding:14px 20px 10px;background:radial-gradient(85% 95% at 50% 45%,#FFFFFF 0%,#F7FAFD 78%,#EEF3F9 100%);border-bottom:1px solid rgba(213,221,228,.7)}" +
      "#s04 .p04-logo{max-height:54px;max-width:86%;width:auto;height:auto;object-fit:contain;display:block;transition:transform .34s var(--ease)}" +
      "#s04 .p04-card:hover .p04-logo{transform:scale(1.07)}" +
      /* 品牌名与亮点 */
      "#s04 .p04-head{padding:11px 16px 6px}" +
      "#s04 .p04-nm-row{display:flex;align-items:center;justify-content:space-between;gap:8px}" +
      "#s04 .p04-nm{font-size:18.5px;font-weight:700;line-height:1.2;color:var(--ink);letter-spacing:.02em}" +
      "#s04 .p04-tag{flex:0 0 auto;font-size:11.5px;font-weight:700;letter-spacing:.03em;color:var(--navy);background:rgba(1,56,149,.07);border:1px solid rgba(1,56,149,.16);padding:2px 8px;border-radius:99px}" +
      "#s04 .p04-full{margin-top:3px;font-size:12.5px;line-height:1.35;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}" +
      "#s04 .p04-pts{list-style:none;margin:4px 0 0;padding:0 16px;display:flex;flex-direction:column;gap:4px}" +
      "#s04 .p04-pts li{position:relative;padding-left:13px;font-size:14.5px;line-height:1.48;color:#273B52}" +
      "#s04 .p04-pts li::before{content:'';position:absolute;left:0;top:8px;width:5px;height:5px;border-radius:1px;transform:rotate(45deg);background:var(--gold)}" +
      /* 底部合作周期可视化时间轴 */
      "#s04 .p04-foot{margin-top:auto;padding:10px 16px 12px;background:#FCFBF8;border-top:1px solid rgba(213,221,228,.55)}" +
      "#s04 .p04-span-track{position:relative;height:4px;border-radius:99px;background:#E5ECF4;overflow:hidden;margin-bottom:7px}" +
      "@keyframes p04SpanGrow{from{transform:scaleX(0)}to{transform:scaleX(1)}}" +
      "#s04 .p04-span-fill{position:absolute;top:0;bottom:0;border-radius:99px;background:linear-gradient(90deg,var(--navy),#BE9748);transform-origin:left center}" +
      "#s04.is-active .p04-span-fill{animation:p04SpanGrow .95s var(--ease-out) calc(.32s + var(--ci,0) * .065s) both}" +
      "[data-motion='off'] #s04 .p04-span-fill{animation:none!important}" +
      "#s04 .p04-yr-row{display:flex;align-items:center;justify-content:space-between;gap:8px}" +
      "#s04 .p04-yr{font-family:var(--latin);font-size:14.5px;font-weight:700;letter-spacing:.03em;color:var(--navy)}" +
      "#s04 .p04-live{display:inline-flex;align-items:center;gap:5px;font-size:11.5px;font-weight:600;color:#15803D}" +
      "@keyframes p04Live{0%,100%{box-shadow:0 0 0 0 rgba(22,163,74,.45)}60%{box-shadow:0 0 0 5px rgba(22,163,74,0)}}" +
      "#s04 .p04-live i{width:6px;height:6px;border-radius:50%;background:#16A34A;animation:p04Live 2.2s ease-out infinite}" +
      "#s04 .p04-done{font-size:11.5px;color:var(--muted)}" +
      "body.no-motion #s04 .p04-live i{animation:none}",
    motion: function (el) {
      if (el.dataset.p04Bound) return null;
      el.dataset.p04Bound = "1";
      var flts = Array.prototype.slice.call(el.querySelectorAll("[data-flt]"));
      var cards = Array.prototype.slice.call(el.querySelectorAll(".p04-card"));
      flts.forEach(function (btn) {
        btn.addEventListener("click", function (ev) {
          ev.stopPropagation();
          var target = btn.getAttribute("data-flt");
          flts.forEach(function (b) { b.classList.toggle("is-on", b === btn); });
          cards.forEach(function (card) {
            var match = target === "all" || card.getAttribute("data-cat") === target;
            card.classList.toggle("is-dim", !match);
            card.classList.toggle("is-hit", target !== "all" && match);
          });
        });
      });
      return null;
    }
  });

  /* ---------------- P07 整体项目的组成（Flow 动态构建 + 2.5D 生动微动效图标） ---------------- */

  var P07_ICONS = {
    factory:
      '<svg class="p07-ico-svg p07-ico-factory" viewBox="0 0 112 112" fill="none">' +
        '<defs>' +
          '<linearGradient id="pf-wall" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FFFFFF"/><stop offset="100%" stop-color="#E3ECF6"/></linearGradient>' +
          '<linearGradient id="pf-navy" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#1458BF"/><stop offset="100%" stop-color="#013080"/></linearGradient>' +
          '<linearGradient id="pf-silo" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#CBD8E8"/><stop offset="45%" stop-color="#FFFFFF"/><stop offset="100%" stop-color="#9EB4CD"/></linearGradient>' +
          '<linearGradient id="pf-gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#F2D086"/><stop offset="100%" stop-color="#BE9748"/></linearGradient>' +
        '</defs>' +
        /* 地面柔影 */
        '<ellipse cx="56" cy="96" rx="44" ry="9" fill="#013895" opacity=".10"/>' +
        /* 柔和蒸汽微动效 */
        '<g class="p07-steam">' +
          '<circle cx="29" cy="22" r="4.5" fill="#DCE8F8" opacity=".85"/>' +
          '<circle cx="34" cy="14" r="3.2" fill="#E8F1FC" opacity=".65"/>' +
        '</g>' +
        /* 左侧不锈钢储奶罐 */
        '<rect x="19" y="34" width="18" height="48" rx="4" fill="url(#pf-silo)" stroke="#7F99B8" stroke-width="1.4"/>' +
        '<path d="M19 37 C19 30 37 30 37 37 Z" fill="#E9F1FA" stroke="#7F99B8" stroke-width="1.3"/>' +
        '<rect x="19" y="48" width="18" height="4" fill="#0A4BA8" opacity=".85"/>' +
        '<path d="M37 44 H44" stroke="#7F99B8" stroke-width="2.6" stroke-linecap="round"/>' +
        /* 主智能厂房（锯齿天窗+深蓝檐口） */
        '<path d="M40 46 L54 34 V46 L68 34 V46 L82 34 V46 L94 46 V86 H40 Z" fill="url(#pf-wall)" stroke="#013895" stroke-width="1.6" stroke-linejoin="round"/>' +
        '<path d="M40 46 L54 34 V46 L68 34 V46 L82 34 V46 H94 V51 H40 Z" fill="url(#pf-navy)"/>' +
        '<rect x="40" y="51" width="54" height="2.6" fill="url(#pf-gold)"/>' +
        /* 玻璃幕墙 */
        '<rect x="46" y="58" width="17" height="12" rx="2" fill="#B8D6F8" stroke="#013895" stroke-width="1.2"/>' +
        '<path d="M54.5 58 V70 M46 64 H63" stroke="#FFFFFF" stroke-width="1" opacity=".8"/>' +
        /* 敞开产线月台与动态扫码光束 */
        '<rect x="68" y="59" width="21" height="27" rx="2" fill="#0B2D66"/>' +
        '<rect x="70" y="61" width="17" height="6" fill="#D5E3F4" opacity=".85"/>' +
        '<rect x="73" y="75" width="11" height="9" rx="1.5" fill="url(#pf-gold)" stroke="#8A6520" stroke-width="1"/>' +
        '<line class="p07-scanbar" x1="70" y1="73" x2="87" y2="73" stroke="#4EE8B2" stroke-width="2.2" stroke-linecap="round"/>' +
        /* 基座 */
        '<rect x="15" y="84" width="82" height="6" rx="3" fill="#013895"/>' +
      '</svg>',

    ipc:
      '<svg class="p07-ico-svg p07-ico-ipc" viewBox="0 0 112 112" fill="none">' +
        '<defs>' +
          '<linearGradient id="pi-scr" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0E4DB0"/><stop offset="100%" stop-color="#041F52"/></linearGradient>' +
          '<linearGradient id="pi-body" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#FFFFFF"/><stop offset="100%" stop-color="#DCE6F2"/></linearGradient>' +
          '<linearGradient id="pi-gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#F5D78E"/><stop offset="100%" stop-color="#BE9748"/></linearGradient>' +
        '</defs>' +
        '<ellipse cx="56" cy="97" rx="40" ry="8" fill="#013895" opacity=".10"/>' +
        /* 工控机机身 */
        '<rect x="18" y="18" width="56" height="44" rx="6" fill="url(#pi-body)" stroke="#013895" stroke-width="1.8"/>' +
        '<rect x="23" y="23" width="46" height="31" rx="3" fill="url(#pi-scr)"/>' +
        /* 屏内微二维码与动态激光扫描线 */
        '<g fill="#FFFFFF" opacity=".92">' +
          '<rect x="29" y="28" width="8" height="8" rx="1"/><rect x="31" y="30" width="4" height="4" fill="#0E4DB0"/>' +
          '<rect x="41" y="28" width="8" height="8" rx="1"/><rect x="43" y="30" width="4" height="4" fill="#0E4DB0"/>' +
          '<rect x="29" y="40" width="8" height="8" rx="1"/><rect x="31" y="42" width="4" height="4" fill="#0E4DB0"/>' +
          '<rect x="41" y="40" width="3.5" height="3.5"/><rect x="46" y="40" width="3.5" height="3.5"/>' +
          '<rect x="41" y="45" width="3.5" height="3.5"/><rect x="46" y="45" width="3.5" height="3.5"/>' +
        '</g>' +
        '<rect x="54" y="29" width="11" height="3" rx="1.5" fill="#F0CE86"/>' +
        '<rect x="54" y="35" width="8" height="2.5" rx="1.2" fill="#8CC4FF" opacity=".8"/>' +
        '<rect x="54" y="41" width="10" height="2.5" rx="1.2" fill="#8CC4FF" opacity=".6"/>' +
        '<line class="p07-scanbar" x1="25" y1="38" x2="67" y2="38" stroke="#4EE8B2" stroke-width="2" stroke-linecap="round"/>' +
        /* 工控底座 */
        '<path d="M36 62 H56 L60 72 H32 Z" fill="#C7D6E8" stroke="#013895" stroke-width="1.5"/>' +
        '<rect x="24" y="72" width="44" height="6" rx="3" fill="#013895"/>' +
        /* 右侧 UV 激光打码喷头 + 动态金光束 + 蓝瓶盖 */
        '<path d="M74 34 H87 V50 H80 V39 H74 Z" fill="#013895"/>' +
        '<rect x="78" y="49" width="11" height="9" rx="2" fill="url(#pi-gold)" stroke="#8A6520" stroke-width="1.2"/>' +
        '<polygon class="p07-laser" points="83.5,58 76,77 91,77" fill="#F0CE86" opacity=".55"/>' +
        '<ellipse cx="83.5" cy="83" rx="13" ry="5" fill="#0B4BB2" stroke="#012E78" stroke-width="1.4"/>' +
        '<path d="M70.5 76 V83 C70.5 86 96.5 86 96.5 83 V76 Z" fill="#0E56C0" stroke="#012E78" stroke-width="1.4"/>' +
        '<ellipse cx="83.5" cy="76" rx="13" ry="4.5" fill="#2A75E3" stroke="#012E78" stroke-width="1.2"/>' +
        '<rect x="79.5" y="74.2" width="8" height="3.6" rx=".8" fill="#FFFFFF"/>' +
      '</svg>',

    consumer:
      '<svg class="p07-ico-svg p07-ico-person" viewBox="0 0 96 96" fill="none">' +
        '<defs>' +
          '<linearGradient id="pc-coat" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#E58454"/><stop offset="100%" stop-color="#C2592B"/></linearGradient>' +
          '<linearGradient id="pc-gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#F6D88E"/><stop offset="100%" stop-color="#C4963D"/></linearGradient>' +
        '</defs>' +
        '<ellipse cx="46" cy="84" rx="28" ry="6" fill="#013895" opacity=".10"/>' +
        /* 头部与发型 */
        '<circle cx="42" cy="28" r="12" fill="#FAD7BE" stroke="#C79270" stroke-width="1.4"/>' +
        '<path d="M30 27 C30 16 54 16 54 27 C50 21 34 21 30 27 Z" fill="#2B211B"/>' +
        '<circle cx="38.5" cy="29" r="1.4" fill="#2B211B"/><circle cx="45.5" cy="29" r="1.4" fill="#2B211B"/>' +
        '<path d="M39.5 33.5 Q42 36 44.5 33.5" stroke="#B86B4B" stroke-width="1.5" stroke-linecap="round"/>' +
        /* 身体与服饰 */
        '<path d="M23 76 C23 53 31 44 42 44 C53 44 61 53 61 76 Z" fill="url(#pc-coat)"/>' +
        '<path d="M36 44 L42 54 L48 44 Z" fill="#FFF8EE"/>' +
        /* 举起的扫码手机 */
        '<rect x="57" y="42" width="16" height="27" rx="3.5" fill="#0D2447" stroke="#013895" stroke-width="1.4"/>' +
        '<rect x="59.5" y="45.5" width="11" height="20" rx="1.5" fill="#EBF4FF"/>' +
        '<rect x="61.5" y="49" width="7" height="7" rx="1" fill="#0A4BA8"/>' +
        '<rect x="62" y="59" width="6" height="2.5" rx="1" fill="#BE9748"/>' +
        /* 漂浮红包奖励气泡（生动微浮动） */
        '<g class="p07-float">' +
          '<rect x="62" y="14" width="22" height="22" rx="6" fill="url(#pc-gold)" stroke="#FFFFFF" stroke-width="1.6"/>' +
          '<text x="73" y="29" text-anchor="middle" fill="#FFFFFF" font-size="13" font-weight="700" font-family="sans-serif">¥</text>' +
        '</g>' +
      '</svg>',

    store:
      '<svg class="p07-ico-svg p07-ico-store" viewBox="0 0 96 96" fill="none">' +
        '<defs>' +
          '<linearGradient id="ps-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#FFFFFF"/><stop offset="100%" stop-color="#E8F0F9"/></linearGradient>' +
          '<linearGradient id="ps-win" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#FFF5D9"/><stop offset="100%" stop-color="#F7DC9E"/></linearGradient>' +
        '</defs>' +
        '<ellipse cx="48" cy="84" rx="34" ry="6.5" fill="#013895" opacity=".11"/>' +
        /* 门店主体 */
        '<rect x="19" y="34" width="58" height="46" rx="4" fill="url(#ps-wall)" stroke="#013895" stroke-width="1.7"/>' +
        /* 暖光橱窗与陈列小奶瓶 */
        '<rect class="p07-glow" x="42" y="46" width="29" height="24" rx="2.5" fill="url(#ps-win)" stroke="#013895" stroke-width="1.4"/>' +
        '<rect x="46" y="57" width="5" height="10" rx="2" fill="#FFFFFF" stroke="#0A4BA8" stroke-width="1"/>' +
        '<rect x="54" y="57" width="5" height="10" rx="2" fill="#FFFFFF" stroke="#0A4BA8" stroke-width="1"/>' +
        '<rect x="62" y="57" width="5" height="10" rx="2" fill="#FFFFFF" stroke="#0A4BA8" stroke-width="1"/>' +
        /* 蓝门与金把手 */
        '<rect x="24" y="48" width="14" height="32" rx="2" fill="#0A4BA8"/>' +
        '<rect x="27" y="52" width="8" height="11" rx="1" fill="#DCEBFF"/>' +
        '<circle cx="35.5" cy="65" r="1.5" fill="#F0CE86"/>' +
        /* 立体蓝白条纹遮阳篷 */
        '<path d="M14 34 L20 20 H76 L82 34 Z" fill="#013895"/>' +
        '<path d="M26 20 L22 34 H33 L35 20 Z M47 20 L46 34 H56 L55 20 Z M67 20 L69 34 H79 L74 20 Z" fill="#FFFFFF" opacity=".92"/>' +
        '<path d="M14 34 Q19 41 25 34 Q31 41 37 34 Q42 41 48 34 Q54 41 60 34 Q66 41 71 34 Q77 41 82 34" fill="#013895" stroke="#013895" stroke-width="1.2"/>' +
        /* 顶部金色招牌标 */
        '<rect x="33" y="13" width="30" height="7" rx="3.5" fill="#BE9748"/>' +
        '<rect x="15" y="79" width="66" height="5" rx="2.5" fill="#013895"/>' +
      '</svg>',

    promoter:
      '<svg class="p07-ico-svg p07-ico-person" viewBox="0 0 96 96" fill="none">' +
        '<defs>' +
          '<linearGradient id="pp-vest" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#1762D4"/><stop offset="100%" stop-color="#01358C"/></linearGradient>' +
        '</defs>' +
        '<ellipse cx="46" cy="84" rx="28" ry="6" fill="#013895" opacity=".10"/>' +
        /* 头部 */
        '<circle cx="44" cy="28" r="12" fill="#FAD7BE" stroke="#C79270" stroke-width="1.4"/>' +
        '<path d="M31 28 C31 15 57 15 57 28 C53 20 35 20 31 28 Z" fill="#231D1A"/>' +
        '<circle cx="40.5" cy="29" r="1.4" fill="#231D1A"/><circle cx="47.5" cy="29" r="1.4" fill="#231D1A"/>' +
        '<path d="M41.5 33.5 Q44 36 46.5 33.5" stroke="#B86B4B" stroke-width="1.5" stroke-linecap="round"/>' +
        /* 蓝马甲 + 白衬衫 + 金工牌 */
        '<path d="M25 76 C25 53 33 44 44 44 C55 44 63 53 63 76 Z" fill="url(#pp-vest)"/>' +
        '<path d="M38 44 L44 58 L50 44 Z" fill="#FFFFFF"/>' +
        '<rect x="48" y="57" width="9" height="11" rx="2" fill="#F0CE86" stroke="#FFFFFF" stroke-width="1.2"/>' +
        /* 手持奶瓶 */
        '<rect x="19" y="51" width="11" height="20" rx="4" fill="#FFFFFF" stroke="#013895" stroke-width="1.5"/>' +
        '<rect x="21" y="47" width="7" height="4.5" rx="1.5" fill="#0A4BA8"/>' +
        '<rect x="21" y="57" width="7" height="7" rx="1" fill="#0A4BA8" opacity=".85"/>' +
        /* 审核生效绿勾微脉冲徽章 */
        '<g class="p07-float">' +
          '<circle cx="71" cy="25" r="11" fill="#16A34A" stroke="#FFFFFF" stroke-width="2"/>' +
          '<path d="M66 25 L69.5 28.5 L76.5 21.5" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>' +
        '</g>' +
      '</svg>',

    dealer:
      '<svg class="p07-ico-svg p07-ico-person" viewBox="0 0 96 96" fill="none">' +
        '<defs>' +
          '<linearGradient id="pd-suit" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#224578"/><stop offset="100%" stop-color="#0E264A"/></linearGradient>' +
        '</defs>' +
        '<ellipse cx="48" cy="84" rx="28" ry="6" fill="#013895" opacity=".10"/>' +
        /* 头部 */
        '<circle cx="44" cy="28" r="12" fill="#F6D1B6" stroke="#C5916E" stroke-width="1.4"/>' +
        '<path d="M32 26 C32 15 56 15 56 26 C51 21 37 21 32 26 Z" fill="#1B1E24"/>' +
        '<circle cx="40.5" cy="29" r="1.4" fill="#1B1E24"/><circle cx="47.5" cy="29" r="1.4" fill="#1B1E24"/>' +
        '<path d="M41.5 34 Q44 35.8 46.5 34" stroke="#B86B4B" stroke-width="1.4" stroke-linecap="round"/>' +
        /* 西装 + 白衬衫 + 金领带 */
        '<path d="M24 76 C24 53 33 44 44 44 C55 44 64 53 64 76 Z" fill="url(#pd-suit)"/>' +
        '<path d="M38 44 L44 59 L50 44 Z" fill="#FFFFFF"/>' +
        '<path d="M44 47 L41.5 55 L44 62 L46.5 55 Z" fill="#D8AF5A"/>' +
        /* 右下小货箱与无线同步波 */
        '<rect x="57" y="54" width="21" height="19" rx="3" fill="#D6AD7E" stroke="#8C6233" stroke-width="1.4"/>' +
        '<rect x="62" y="60" width="11" height="9" rx="1.2" fill="#FFFFFF"/>' +
        '<rect x="64.5" y="62.2" width="6" height="4.8" fill="#013895"/>' +
        '<g class="p07-pulse" stroke="#BE9748" stroke-width="2" stroke-linecap="round">' +
          '<path d="M63 45 Q68 40 73 45" fill="none"/>' +
          '<path d="M60 40 Q68 33 76 40" fill="none" opacity=".6"/>' +
        '</g>' +
      '</svg>',

    truck:
      '<svg class="p07-ico-svg p07-ico-truck" viewBox="0 0 124 96" fill="none">' +
        '<defs>' +
          '<linearGradient id="pt-box" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FFFFFF"/><stop offset="100%" stop-color="#E4EDF7"/></linearGradient>' +
          '<linearGradient id="pt-cab" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#1760CE"/><stop offset="100%" stop-color="#013388"/></linearGradient>' +
          '<linearGradient id="pt-gold" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#F2CE82"/><stop offset="100%" stop-color="#BE9748"/></linearGradient>' +
        '</defs>' +
        '<ellipse cx="64" cy="83" rx="46" ry="6.5" fill="#013895" opacity=".11"/>' +
        /* 速度流光线条 */
        '<g class="p07-speed" stroke="#BE9748" stroke-width="2.2" stroke-linecap="round">' +
          '<line x1="6" y1="36" x2="18" y2="36"/>' +
          '<line x1="2" y1="47" x2="15" y2="47" opacity=".7"/>' +
          '<line x1="9" y1="58" x2="19" y2="58" opacity=".45"/>' +
        '</g>' +
        /* 车身整体微弹跳 */
        '<g class="p07-truck-body">' +
          /* 冷藏货箱 */
          '<rect x="22" y="22" width="56" height="44" rx="5" fill="url(#pt-box)" stroke="#013895" stroke-width="1.8"/>' +
          '<rect x="22" y="32" width="56" height="12" fill="#013895"/>' +
          '<rect x="22" y="44" width="56" height="3.2" fill="url(#pt-gold)"/>' +
          /* 货箱二维码标 */
          '<rect x="58" y="27" width="15" height="15" rx="2" fill="#FFFFFF"/>' +
          '<rect x="61" y="30" width="9" height="9" fill="#013895"/>' +
          '<rect x="28" y="36" width="24" height="3.5" rx="1.7" fill="#FFFFFF" opacity=".9"/>' +
          /* 驾驶室 */
          '<path d="M78 33 H96 C100 33 103 36 105 40 L110 51 C111 53 112 55 112 58 V66 H78 Z" fill="url(#pt-cab)" stroke="#012B70" stroke-width="1.6" stroke-linejoin="round"/>' +
          '<path d="M84 38 H96 C99 38 101 40 102.5 43 L105.5 49 H84 Z" fill="#C9E2FF"/>' +
          '<rect x="107" y="57" width="4.5" height="4" rx="1" fill="#FDE68A"/>' +
          /* 顶部无线扫码信号波 */
          '<g class="p07-pulse" stroke="#BE9748" stroke-width="2" stroke-linecap="round">' +
            '<path d="M44 16 Q50 11 56 16" fill="none"/>' +
            '<path d="M40 11 Q50 4 60 11" fill="none" opacity=".55"/>' +
          '</g>' +
        '</g>' +
        /* 双合金车轮 */
        '<g><circle cx="40" cy="69" r="10.5" fill="#1C2838"/><circle cx="40" cy="69" r="5" fill="#DCE5EF"/><circle cx="40" cy="69" r="2" fill="#013895"/></g>' +
        '<g><circle cx="94" cy="69" r="10.5" fill="#1C2838"/><circle cx="94" cy="69" r="5" fill="#DCE5EF"/><circle cx="94" cy="69" r="2" fill="#013895"/></g>' +
      '</svg>',

    warehouse:
      '<svg class="p07-ico-svg p07-ico-wh" viewBox="0 0 112 104" fill="none">' +
        '<defs>' +
          '<linearGradient id="pw-roof" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#1458BF"/><stop offset="100%" stop-color="#012E7A"/></linearGradient>' +
          '<linearGradient id="pw-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#FFFFFF"/><stop offset="100%" stop-color="#E4EDF6"/></linearGradient>' +
          '<linearGradient id="pw-box" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#E4BF8E"/><stop offset="100%" stop-color="#C2915B"/></linearGradient>' +
        '</defs>' +
        '<ellipse cx="56" cy="90" rx="44" ry="8" fill="#013895" opacity=".10"/>' +
        /* 建筑墙体与人字屋顶 */
        '<path d="M18 42 L56 18 L94 42 V84 H18 Z" fill="url(#pw-wall)" stroke="#013895" stroke-width="1.8" stroke-linejoin="round"/>' +
        '<path d="M11 44 L56 14 L101 44 L95 49 L56 24 L17 49 Z" fill="url(#pw-roof)"/>' +
        '<path d="M17 49 L56 24 L95 49" stroke="#E8C27A" stroke-width="2.6" fill="none"/>' +
        /* 敞开卷帘仓门 + 内部整齐堆码纸箱 */
        '<rect x="30" y="45" width="52" height="39" rx="3" fill="#0B2959"/>' +
        '<rect x="32" y="47" width="48" height="6" fill="#D5E2F2" opacity=".88"/>' +
        /* 托盘 + 3 个立体纸箱 */
        '<rect x="34" y="79" width="44" height="4" rx="1" fill="#A67640"/>' +
        '<rect x="36" y="65" width="18" height="14" rx="2" fill="url(#pw-box)" stroke="#8B5F2E" stroke-width="1.2"/>' +
        '<rect x="57" y="65" width="18" height="14" rx="2" fill="url(#pw-box)" stroke="#8B5F2E" stroke-width="1.2"/>' +
        '<rect x="46" y="53" width="18" height="13" rx="2" fill="url(#pw-box)" stroke="#8B5F2E" stroke-width="1.2"/>' +
        '<rect x="41" y="69" width="8" height="6" rx=".8" fill="#FFFFFF"/>' +
        '<rect x="62" y="69" width="8" height="6" rx=".8" fill="#FFFFFF"/>' +
        '<rect x="51" y="56.5" width="8" height="5.5" rx=".8" fill="#FFFFFF"/>' +
        /* 仓顶柔和状态灯 */
        '<circle class="p07-pulse" cx="56" cy="34" r="4" fill="#F0CE86"/>' +
        '<rect x="14" y="83" width="84" height="5.5" rx="2.7" fill="#013895"/>' +
      '</svg>'
  };

  slides.push({
    page: 7,
    chapter: 2,
    layout: "architecture-flow",
    title: "整体项目的组成",
    kicker: "上游生产赋码 · 平台三层 · 下游小程序与仓库",
    html:
      '<div class="flow-panel p07-arch" data-flow>' +
      '<svg class="p07-svg" viewBox="0 0 1732 665" aria-hidden="true">' +
      '<defs><marker id="p07arw" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">' +
      '<path d="M0 0 L10 5 L0 10 Z" fill="#BE9748"></path></marker></defs>' +
      '<path data-fp="1" d="M210 100 H340"></path>' +
      '<path data-fp="2" d="M210 441 H340"></path>' +
      '<path data-fp="2" d="M340 100 V441"></path>' +
      '<path data-fp="3" marker-end="url(#p07arw)" d="M340 320 H374"></path>' +
      '<path data-fp="7" marker-end="url(#p07arw)" d="M815 256 V296"></path>' +
      '<path data-fp="8" marker-end="url(#p07arw)" d="M815 48 V88"></path>' +
      '<path data-fp="9" d="M1252 320 H1282"></path>' +
      '<path data-fp="9" d="M1282 146 V422"></path>' +
      '<path data-fp="9" marker-end="url(#p07arw)" d="M1282 146 H1436"></path>' +
      '<path data-fp="10" marker-end="url(#p07arw)" d="M1282 422 H1436"></path>' +
      '<path data-ftrack="10" d="M210 100 H340 V320 H1282 V146 H1436"></path>' +
      /* 持续低饱和流光脉冲轨（随对应分支节点落位后启动流转，不提前悬空） */
      '<path class="p07-live-stream" data-fs="3" d="M210 100 H340 V320 H374"></path>' +
      '<path class="p07-live-stream p07-ls2" data-fs="3" d="M210 441 H340 V320 H374"></path>' +
      '<path class="p07-live-stream p07-ls3" data-fs="9" d="M1252 320 H1282 V146 H1436"></path>' +
      '<path class="p07-live-stream p07-ls4" data-fs="10" d="M1252 320 H1282 V422 H1436"></path>' +
      "</svg>" +
      '<div class="p07-token" data-ftoken></div>' +
      '<div class="p07-plat fx-sheen" data-fhold><span class="p07-plat-brand">弥特</span></div>' +
      '<div class="p07-up p07-up1" data-fs="1"><div class="p07-ico-card p07-ico-lg">' + P07_ICONS.factory + '</div>' +
      '<div class="t">生产工厂</div><div class="s">包装采集关联系统</div></div>' +
      '<div class="p07-up p07-up2" data-fs="2"><div class="p07-ico-card p07-ico-lg">' + P07_ICONS.ipc + '</div>' +
      '<div class="t">包材商</div><div class="s">包材赋码系统</div></div>' +
      '<div class="p07-sys p07-sys1" data-fs="3"><b>产品追溯系统</b><span>PTS</span></div>' +
      '<div class="p07-sys p07-sys2" data-fs="4"><b>数字促销系统</b><span>DPS</span></div>' +
      '<div class="p07-sys p07-sys3" data-fs="5"><b>渠道物流系统</b><span>DWMS</span></div>' +
      '<div class="p07-plat-name" data-fs="6">一物一码数字化追溯营销平台</div>' +
      '<div class="p07-ends" data-fs="7">' +
      '<div class="p07-end"><div class="t">消费者</div><div class="p07-ico-card p07-ico-sm">' + P07_ICONS.consumer + '</div></div>' +
      '<div class="p07-end"><div class="t">终端</div><div class="p07-ico-card p07-ico-sm">' + P07_ICONS.store + '</div></div>' +
      '<div class="p07-end"><div class="t">促销员</div><div class="p07-ico-card p07-ico-sm">' + P07_ICONS.promoter + '</div></div>' +
      '<div class="p07-end"><div class="t">经销商</div><div class="p07-ico-card p07-ico-sm">' + P07_ICONS.dealer + '</div></div>' +
      "</div>" +
      '<div class="p07-apps" data-fs="8"><span class="p07-app">稽查小程序</span><span class="p07-app">数字化营销小程序</span></div>' +
      '<div class="p07-down p07-down1" data-fs="9"><span class="p07-app p07-app2">渠道发货小程序</span>' +
      '<div class="t">经销商-终端</div><div class="p07-ico-card p07-ico-wide">' + P07_ICONS.truck + '</div>' +
      '<div class="d">经销商小程序扫码收货</div></div>' +
      '<div class="p07-down p07-down2" data-fs="10"><div class="t">工厂仓库</div>' +
      '<div class="p07-ico-card p07-ico-lg">' + P07_ICONS.warehouse + '</div>' +
      '<div class="p07-note">仓库不扫码发货，采用一级经销商扫码收货的方式</div></div>' +
      "</div>",
    css:
      "#s07 .p07-arch{position:absolute;inset:0}" +
      "#s07 .p07-svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none;z-index:1}" +
      "#s07 .p07-svg [data-ftrack]{fill:none;stroke:none}" +
      "@keyframes p07Stream{from{stroke-dashoffset:240}to{stroke-dashoffset:0}}" +
      "@keyframes p07SysBreath{0%,100%{transform:translateY(0);box-shadow:0 10px 22px rgba(1,22,52,.16)}50%{transform:translateY(-3px);box-shadow:0 16px 30px rgba(1,22,52,.22)}}" +
      "#s07 .p07-live-stream{fill:none;stroke:#EBC97C;stroke-width:3;stroke-linecap:round;stroke-dasharray:26 214;opacity:0;animation:p07Stream 3.6s linear infinite}" +
      "#s07 .p07-live-stream.is-on{opacity:.88}" +
      "#s07 .p07-ls2{animation-delay:.9s}#s07 .p07-ls3{animation-delay:1.8s}#s07 .p07-ls4{animation-delay:2.7s}" +
      "#s07 .p07-plat{position:absolute;left:380px;top:300px;width:870px;height:340px;border-radius:16px;background:radial-gradient(120% 150% at 14% 0%,rgba(72,126,196,.52),transparent 62%),linear-gradient(150deg,#013895,#01255E 80%);box-shadow:0 18px 44px rgba(1,22,52,.16);z-index:2}" +
      "#s07 .p07-plat-brand{position:absolute;right:24px;top:13px;font-family:var(--latin);font-size:11px;letter-spacing:.24em;color:rgba(252,250,244,.48)}" +
      "#s07 .p07-sys{position:absolute;top:332px;width:250px;height:150px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;border-radius:10px;background:var(--white);box-shadow:0 10px 22px rgba(1,22,52,.16);z-index:3;animation:p07SysBreath 4.2s ease-in-out infinite}" +
      "#s07 .p07-sys1{left:418px;animation-delay:0s}" +
      "#s07 .p07-sys2{left:690px;animation-delay:.85s}" +
      "#s07 .p07-sys3{left:962px;animation-delay:1.7s}" +
      "[data-motion='off'] #s07 .p07-live-stream,[data-motion='off'] #s07 .p07-sys{animation:none!important}" +
      "[data-motion='off'] #s07 .p07-live-stream{opacity:0}" +
      "#s07 .p07-sys b{font-size:22px;font-weight:700;color:var(--blue);letter-spacing:.02em}" +
      "#s07 .p07-sys span{font-family:var(--latin);font-size:19px;letter-spacing:.2em;color:var(--gold)}" +
      "#s07 .p07-plat-name{position:absolute;left:380px;top:536px;width:870px;text-align:center;font-size:37px;font-weight:700;letter-spacing:.07em;color:var(--paper);z-index:3}" +
      /* 生动 2.5D 图标底座卡片 */
      "#s07 .p07-ico-card{position:relative;display:grid;place-items:center;border-radius:18px;background:radial-gradient(120% 120% at 25% 15%,#FFFFFF 0%,#F6F9FD 70%,#EBF2FA 100%);border:1px solid rgba(1,56,149,.14);box-shadow:0 10px 26px rgba(1,36,92,.09),0 1px 0 rgba(255,255,255,.95) inset;transition:transform .32s var(--ease),box-shadow .32s var(--ease),border-color .32s var(--ease)}" +
      "#s07 .p07-ico-card::after{content:'';position:absolute;inset:0;border-radius:18px;border-top:2px solid rgba(190,151,72,.55);pointer-events:none;opacity:.8}" +
      "#s07 .p07-ico-card:hover{transform:translateY(-5px) scale(1.03);border-color:rgba(190,151,72,.75);box-shadow:0 16px 34px rgba(1,56,149,.15)}" +
      "#s07 .p07-ico-lg{width:112px;height:106px}" +
      "#s07 .p07-ico-sm{width:102px;height:98px;border-radius:16px}" +
      "#s07 .p07-ico-wide{width:136px;height:104px}" +
      "#s07 .p07-ico-svg{width:88%;height:88%;display:block;overflow:visible}" +
      "#s07 .p07-ico-wide .p07-ico-svg{width:92%;height:92%}" +
      /* 生动微动效 */
      "@keyframes p07Scan{0%,100%{transform:translateY(-6px);opacity:.45}50%{transform:translateY(8px);opacity:1}}" +
      "@keyframes p07Float{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}" +
      "@keyframes p07Laser{0%,100%{opacity:.22}50%{opacity:.72}}" +
      "@keyframes p07Steam{0%{transform:translateY(3px) scale(.85);opacity:0}40%{opacity:.85}100%{transform:translateY(-7px) scale(1.15);opacity:0}}" +
      "@keyframes p07Truck{0%,100%{transform:translateY(0)}50%{transform:translateY(-2px)}}" +
      "@keyframes p07Speed{0%,100%{transform:translateX(0);opacity:.9}50%{transform:translateX(-4px);opacity:.35}}" +
      "@keyframes p07Pulse{0%,100%{opacity:.35;transform:scale(.95)}50%{opacity:1;transform:scale(1.04)}}" +
      "@keyframes p07Glow{0%,100%{filter:brightness(1)}50%{filter:brightness(1.08)}}" +
      "#s07 .p07-scanbar{animation:p07Scan 2.2s ease-in-out infinite}" +
      "#s07 .p07-float{animation:p07Float 2.6s ease-in-out infinite}" +
      "#s07 .p07-laser{animation:p07Laser 1.8s ease-in-out infinite}" +
      "#s07 .p07-steam{animation:p07Steam 3.2s ease-out infinite}" +
      "#s07 .p07-truck-body{animation:p07Truck 1.6s ease-in-out infinite}" +
      "#s07 .p07-speed{animation:p07Speed 1.4s ease-in-out infinite}" +
      "#s07 .p07-pulse{transform-box:fill-box;transform-origin:center;animation:p07Pulse 2.2s ease-in-out infinite}" +
      "#s07 .p07-glow{animation:p07Glow 2.8s ease-in-out infinite}" +
      "body.no-motion #s07 .p07-ico-svg *{animation:none!important}" +
      "@media (prefers-reduced-motion:reduce){#s07 .p07-ico-svg *{animation:none!important}}" +
      /* 节点定位 */
      "#s07 .p07-up{position:absolute;left:0;width:300px;height:200px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;z-index:3}" +
      "#s07 .p07-up1{top:34px}" +
      "#s07 .p07-up2{top:376px}" +
      "#s07 .p07-up .t{margin-top:12px;font-size:22px;font-weight:700;color:var(--ink);letter-spacing:.04em}" +
      "#s07 .p07-up .s{margin-top:5px;font-size:16.5px;font-weight:700;color:var(--blue);letter-spacing:.02em}" +
      "#s07 .p07-ends{position:absolute;left:380px;top:92px;width:870px;height:158px;display:flex;align-items:flex-start;z-index:3}" +
      "#s07 .p07-end{flex:1;display:flex;flex-direction:column;align-items:center;gap:10px}" +
      "#s07 .p07-end .t{font-size:18px;font-weight:700;color:var(--ink);letter-spacing:.05em}" +
      "#s07 .p07-apps{position:absolute;left:560px;top:0;width:510px;height:44px;display:flex;align-items:center;justify-content:center;gap:16px;z-index:3}" +
      "#s07 .p07-app{padding:5px 15px;border:1px solid rgba(0,71,157,.34);background:rgba(0,71,157,.05);border-radius:2px;color:var(--blue);font-size:17px;font-weight:700;letter-spacing:.04em}" +
      "#s07 .p07-down{position:absolute;left:1290px;width:442px;display:flex;flex-direction:column;align-items:center;text-align:center;z-index:3}" +
      "#s07 .p07-down1{top:0;height:290px}" +
      "#s07 .p07-down2{top:314px;height:310px}" +
      "#s07 .p07-app2{display:inline-block}" +
      "#s07 .p07-down .t{margin-top:10px;margin-bottom:10px;font-size:22px;font-weight:700;color:var(--ink);letter-spacing:.04em}" +
      "#s07 .p07-down .d{margin-top:10px;font-size:16px;color:var(--muted);letter-spacing:.02em}" +
      "#s07 .p07-note{margin:14px 0 0 0;padding-left:12px;max-width:400px;border-left:2px solid rgba(190,151,72,.62);text-align:left;font-size:14.5px;line-height:1.72;color:var(--ink)}",
    motion: function (el, api) {
      if (api.reduced()) {
        Array.prototype.forEach.call(el.querySelectorAll("[data-fs], [data-fhold]"), function (node) {
          node.classList.add("is-on");
        });
        Array.prototype.forEach.call(el.querySelectorAll("[data-fp]"), function (path) {
          path.style.transition = "none";
          path.style.strokeDashoffset = "0";
          path.style.opacity = "1";
        });
        var token = el.querySelector("[data-ftoken]");
        if (token) token.style.display = "none";
        return null;
      }
      return window.Flow.run(el, { step: 520, flowGap: 700, path: 720, tokenDuration: 1700 });
    }
  });

  /* ---------------- P08 各级包装赋码方案（乳业通用三级包装赋码体系） ---------------- */

  slides.push({
    page: 8,
    chapter: 2,
    layout: "coding-table",
    title: "各级包装赋码方案",
    kicker: "乳业通用多级包装赋码体系 · 单品（PET瓶/利乐盒）→ 二级（纸箱/裹包）→ 三级（托盘）",
    html:
      '<div class="p08">' +
        '<div class="p08-top-strip" data-anim="fade">' +
          '<span class="p08-top-badge">乳业通用多级赋码架构</span>' +
          '<span class="p08-top-txt">适配液态奶、低温酸奶、常温利乐盒等全品类产线，实现<b>单品码 → 箱/包码 → 托盘码</b>逐级采集关联</span>' +
          '<span class="p08-top-hint">点击任意包装样图可放大查看细节</span>' +
        '</div>' +
        '<div class="p08-cols">' +

          /* ===== LEVEL 01：一级单品（PET 瓶 / 利乐盒） ===== */
          '<article class="p08-col p08-col--1" data-anim="rise">' +
            '<header class="p08-hd">' +
              '<div class="p08-hd-top"><span class="p08-lvl">LEVEL 01 · 一级单品包装</span><span class="p08-role">消费者互动 / 防伪入口</span></div>' +
              '<h3 class="p08-pk">PET 瓶&nbsp;&nbsp;/&nbsp;&nbsp;利乐盒</h3>' +
              '<div class="p08-forms"><span>PET 瓶盖内外双码</span><span>利乐盒 / 砖包 / 屋顶盒</span></div>' +
            '</header>' +
            '<figure class="p08-ph" data-anim="zoom" data-zoom data-zoom-label="一级单品赋码样图：PET 瓶盖内外双码 & 利乐盒单品码" role="button" tabindex="0">' +
              '<img src="assets/media/p08-lvl1-primary.png" alt="PET 瓶与利乐盒一级赋码实拍">' +
              '<span class="p08-ph-cap">点击放大 · PET瓶 + 利乐盒</span>' +
            '</figure>' +
            '<div class="p08-body">' +
              '<div class="p08-sec-lbl">可选赋码方式（通用三种工艺）</div>' +
              '<div class="p08-methods">' +
                '<div class="p08-m"><b>预印</b><span>包材厂盖内外双码 / 盒身预印</span></div>' +
                '<div class="p08-m is-hl"><b>激光打码</b><span>UV紫外激光 · 食品级零墨接触</span></div>' +
                '<div class="p08-m"><b>喷码</b><span>产线高速高解析小字符 / UV喷码</span></div>' +
              '</div>' +
            '</div>' +
          '</article>' +

          '<div class="p08-link" aria-hidden="true"><i></i><span>1:N</span></div>' +

          /* ===== LEVEL 02：二级包装（纸箱 / 裹包） ===== */
          '<article class="p08-col p08-col--2" data-anim="rise" data-anim-i="2">' +
            '<header class="p08-hd">' +
              '<div class="p08-hd-top"><span class="p08-lvl">LEVEL 02 · 二级中包 / 外箱</span><span class="p08-role">渠道签收 / 防窜依据</span></div>' +
              '<h3 class="p08-pk">纸箱&nbsp;&nbsp;/&nbsp;&nbsp;裹包</h3>' +
              '<div class="p08-forms"><span>标准外箱（外码 / 箱内码）</span><span>热缩透明 / 彩印裹包</span></div>' +
            '</header>' +
            '<figure class="p08-ph" data-anim="zoom" data-zoom data-zoom-label="二级包装赋码样图：乳品纸箱码 & 热缩裹包箱码" role="button" tabindex="0">' +
              '<img src="assets/media/p08-lvl2-secondary.png" alt="纸箱与热缩裹包二级赋码实拍">' +
              '<span class="p08-ph-cap">点击放大 · 纸箱 + 热缩裹包</span>' +
            '</figure>' +
            '<div class="p08-body">' +
              '<div class="p08-sec-lbl">可选赋码方式（通用三种工艺）</div>' +
              '<div class="p08-methods">' +
                '<div class="p08-m"><b>预印</b><span>箱体 / 裹膜包材厂提前预印</span></div>' +
                '<div class="p08-m"><b>激光打码</b><span>纸箱在线高速激光 · 无耗材</span></div>' +
                '<div class="p08-m is-hl"><b>喷码 / 贴标</b><span>在线小字符喷码或即时打印贴标</span></div>' +
              '</div>' +
            '</div>' +
          '</article>' +

          '<div class="p08-link" aria-hidden="true"><i></i><span>1:M</span></div>' +

          /* ===== LEVEL 03：三级物流单元（托盘） ===== */
          '<article class="p08-col p08-col--3" data-anim="rise" data-anim-i="4">' +
            '<header class="p08-hd">' +
              '<div class="p08-hd-top"><span class="p08-lvl">LEVEL 03 · 三级物流单元</span><span class="p08-role">整托流转 / 高效仓储</span></div>' +
              '<h3 class="p08-pk">标准托盘</h3>' +
              '<div class="p08-forms"><span>整托码垛数据关联</span><span>无缝对接 WMS / ERP</span></div>' +
            '</header>' +
            '<figure class="p08-ph" data-anim="zoom" data-zoom data-zoom-label="三级托盘赋码样图：SSCC 实物托盘码 & 云端虚拟托盘码" role="button" tabindex="0">' +
              '<img src="assets/media/p08-lvl3-pallet.png" alt="标准托盘实物码与虚拟托盘码示意">' +
              '<span class="p08-ph-cap">点击放大 · 实物码 + 虚拟码</span>' +
            '</figure>' +
            '<div class="p08-body">' +
              '<div class="p08-sec-lbl">两种托盘码形态（按仓储场景灵活选配）</div>' +
              '<div class="p08-pallet-modes">' +
                '<div class="p08-pm">' +
                  '<span class="p08-pm-tag is-phy">实物托盘码</span>' +
                  '<p>码垛完成后在线打印并粘贴 <b>SSCC 实体托盘标签</b>，叉车与 PDA 扫一码完成整托出入库与签收。</p>' +
                '</div>' +
                '<div class="p08-pm">' +
                  '<span class="p08-pm-tag is-vir">虚拟托盘码</span>' +
                  '<p>系统自动生成<b>逻辑托盘码</b>绑定整托箱码，零标签耗材；扫托盘内任意箱码即可带出整托数据。</p>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</article>' +

        '</div>' +
      '</div>',
    css:
      "#s08 .p08{position:absolute;inset:0;display:flex;flex-direction:column;gap:14px}" +
      /* 顶部导览条 */
      "#s08 .p08-top-strip{flex:0 0 42px;display:flex;align-items:center;gap:14px;padding:0 18px;background:#FFFFFF;border:1px solid var(--line);border-left:4px solid var(--gold);border-radius:8px;box-shadow:0 4px 14px rgba(19,43,71,.04)}" +
      "#s08 .p08-top-badge{flex:0 0 auto;padding:3px 11px;border-radius:999px;background:#013895;color:#FFFFFF;font-size:12px;font-weight:700;letter-spacing:.06em}" +
      "#s08 .p08-top-txt{font-size:14.5px;color:#394E66;letter-spacing:.01em}" +
      "#s08 .p08-top-txt b{color:#013895;font-weight:700}" +
      "#s08 .p08-top-hint{margin-left:auto;font-size:12.5px;color:#8A6A2C;background:rgba(190,151,72,.10);border:1px solid rgba(190,151,72,.35);padding:3px 11px;border-radius:999px}" +
      /* 三栏主网格 */
      "#s08 .p08-cols{flex:1;min-height:0;display:grid;grid-template-columns:1fr 24px 1fr 24px 1fr;align-items:stretch}" +
      "#s08 .p08-link{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;pointer-events:none}" +
      "#s08 .p08-link i{width:12px;height:12px;border-top:2.2px solid var(--gold);border-right:2.2px solid var(--gold);transform:rotate(45deg);opacity:.85}" +
      "#s08 .p08-link span{font-family:var(--latin);font-size:11px;font-weight:700;color:#9A7630;letter-spacing:.04em}" +
      /* 单张层级卡片 */
      "#s08 .p08-col{display:flex;flex-direction:column;background:#FFFFFF;border:1px solid rgba(205,216,228,.95);border-radius:12px;overflow:hidden;box-shadow:0 12px 30px rgba(19,43,71,.06);transition:transform .28s var(--ease),box-shadow .28s ease,border-color .28s ease}" +
      "#s08 .p08-col:hover{transform:translateY(-4px);border-color:rgba(190,151,72,.78);box-shadow:0 20px 42px rgba(1,40,104,.13)}" +
      /* 顶部渐变锚点头 */
      "#s08 .p08-hd{position:relative;padding:12px 18px 12px;color:#FFFFFF;background:linear-gradient(145deg,#0B4BB2 0%,#012E78 100%)}" +
      "#s08 .p08-col--2 .p08-hd{background:linear-gradient(145deg,#13426B 0%,#0A2542 100%)}" +
      "#s08 .p08-col--3 .p08-hd{background:linear-gradient(145deg,#1E3552 0%,#0D1C30 100%)}" +
      "#s08 .p08-hd::before{content:'';position:absolute;left:0;top:0;right:0;height:3.5px;background:linear-gradient(90deg,#F2D086,#BE9748)}" +
      "#s08 .p08-hd-top{display:flex;align-items:center;justify-content:space-between;gap:8px}" +
      "#s08 .p08-lvl{font-family:var(--latin);font-size:11.5px;font-weight:700;letter-spacing:.14em;color:#F0CE86}" +
      "#s08 .p08-role{font-size:11px;font-weight:600;padding:2px 9px;border-radius:999px;background:rgba(255,255,255,.14);color:rgba(255,255,255,.92);border:1px solid rgba(255,255,255,.18)}" +
      "#s08 .p08-pk{margin:5px 0 0;font-family:var(--serif);font-size:28px;font-weight:700;line-height:1.15;letter-spacing:.05em;color:#FFFFFF}" +
      "#s08 .p08-forms{margin-top:7px;display:flex;flex-wrap:wrap;gap:7px}" +
      "#s08 .p08-forms span{font-size:12px;padding:2px 9px;border-radius:4px;background:rgba(255,255,255,.12);color:rgba(235,244,255,.92)}" +
      /* 中部定制实拍视窗（宽幅饱满呈现 3:2 实拍，零裁切二维码与虚拟托盘光卡） */
      "#s08 .p08-ph{position:relative;margin:14px 16px 0;height:308px;padding:6px;border-radius:10px;overflow:hidden;background:radial-gradient(90% 90% at 50% 50%,#FFFFFF 0%,#EEF3FA 100%);border:1px solid rgba(205,216,228,.88);display:flex;align-items:center;justify-content:center;cursor:zoom-in;transition:border-color .26s ease,box-shadow .26s ease}" +
      "#s08 .p08-ph img{max-width:100%;max-height:100%;width:auto;height:100%;object-fit:contain;border-radius:6px;box-shadow:0 8px 22px rgba(19,43,71,.11);display:block;transition:transform .42s var(--ease-out)}" +
      "#s08 .p08-ph:hover{border-color:var(--gold);box-shadow:0 12px 26px rgba(1,40,104,.15)}" +
      "#s08 .p08-ph:hover img{transform:scale(1.04)}" +
      "#s08 .p08-ph-cap{position:absolute;right:12px;bottom:10px;padding:4px 11px;border-radius:999px;background:rgba(9,24,42,.80);color:#FCFAF4;font-size:11.5px;letter-spacing:.05em;pointer-events:none;transition:background .22s ease}" +
      "#s08 .p08-ph:hover .p08-ph-cap{background:var(--navy)}" +
      /* 下部赋码工艺区 */
      "#s08 .p08-body{flex:1;padding:16px 16px 18px;display:flex;flex-direction:column;gap:11px}" +
      "#s08 .p08-sec-lbl{font-size:12.5px;font-weight:700;letter-spacing:.1em;color:var(--gold)}" +
      "#s08 .p08-methods{flex:1;display:grid;grid-template-columns:repeat(3,1fr);gap:10px}" +
      "#s08 .p08-m{display:flex;flex-direction:column;justify-content:center;gap:7px;padding:14px 12px;border-radius:8px;background:#F7FAFD;border:1px solid rgba(1,56,149,.14);border-top:3px solid rgba(1,56,149,.45);transition:border-color .22s ease,transform .22s ease}" +
      "#s08 .p08-m.is-hl{background:linear-gradient(180deg,#F5F9FF 0%,#FFFFFF 100%);border-top-color:#013895}" +
      "#s08 .p08-m:hover{transform:translateY(-2px);border-color:var(--gold)}" +
      "#s08 .p08-m b{font-size:17.5px;font-weight:700;color:#0A2244;line-height:1.2}" +
      "#s08 .p08-m span{font-size:13px;line-height:1.55;color:#4E6278}" +
      /* 托盘双模式卡片 */
      "#s08 .p08-pallet-modes{flex:1;display:grid;grid-template-columns:1fr 1fr;gap:10px}" +
      "#s08 .p08-pm{padding:14px 13px;border-radius:8px;background:#F7FAFD;border:1px solid rgba(1,56,149,.15);display:flex;flex-direction:column;justify-content:center;gap:8px}" +
      "#s08 .p08-pm-tag{align-self:flex-start;font-size:13px;font-weight:700;padding:3px 10px;border-radius:5px;letter-spacing:.04em}" +
      "#s08 .p08-pm-tag.is-phy{background:#013895;color:#FFFFFF}" +
      "#s08 .p08-pm-tag.is-vir{background:linear-gradient(135deg,#C89F4E,#A77F30);color:#FFFFFF}" +
      "#s08 .p08-pm p{margin:0;font-size:13px;line-height:1.58;color:#394E66}" +
      "#s08 .p08-pm b{color:#0A2244}"
  });
})();
