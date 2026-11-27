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
      '<figure class="p03-big" data-anim="zoom"><img src="assets/media/image14.jpg" alt="弥特科技园区"></figure>' +
      '<figure class="p03-a" data-anim><img src="assets/media/image12.png" alt="生产车间"></figure>' +
      '<figure class="p03-b" data-anim><img src="assets/media/image13.jpg" alt="办公区"></figure>' +
      "</div>" +
      '<div class="p03-addr" data-anim="fade"><img src="assets/media/image10.png" alt="">' +
      "<span>广东省广州市黄埔区西成中街10号联东U谷黄埔科技总部港B1栋6楼</span></div>" +
      '<div class="p03-tl">' +
      '<div class="p03-axis"></div>' +
      P03_ROWS.map(function (row) {
        var body =
          '<div class="' + (row.hl ? "p03-hl" : "p03-plain") + '">' +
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
      "#s03 .p03-collage figure{margin:0;overflow:hidden;background:#E4EDF5}" +
      "#s03 .p03-collage img{width:100%;height:100%;object-fit:cover;display:block}" +
      "#s03 .p03-big{position:absolute;left:0;top:0;width:560px;height:352px;box-shadow:0 14px 30px rgba(19,43,71,.10)}" +
      "#s03 .p03-big img{object-position:50% 44%}" +
      "#s03 .p03-a{position:absolute;left:0;top:364px;width:258px;height:172px;box-shadow:0 10px 24px rgba(19,43,71,.09)}" +
      "#s03 .p03-b{position:absolute;left:274px;top:344px;width:286px;height:192px;box-shadow:0 10px 24px rgba(19,43,71,.09)}" +
      "#s03 .p03-addr{position:absolute;left:2px;top:560px;display:flex;align-items:center;gap:9px;max-width:604px}" +
      "#s03 .p03-addr img{width:36px;height:36px;display:block;flex:0 0 auto;opacity:.92}" +
      "#s03 .p03-addr span{font-size:16px;line-height:1.45;color:var(--muted);letter-spacing:.01em}" +
      "#s03 .p03-tl{position:absolute;left:640px;right:0;top:4px;bottom:4px;display:flex;flex-direction:column;justify-content:space-between}" +
      "#s03 .p03-axis{position:absolute;left:197px;top:10px;bottom:10px;width:1px;background:linear-gradient(to bottom,rgba(213,221,228,0),var(--line) 7%,var(--line) 93%,rgba(213,221,228,0))}" +
      "#s03 .p03-row{display:flex;align-items:flex-start}" +
      "#s03 .p03-yr{flex:0 0 180px;text-align:right;padding-right:16px}" +
      "#s03 .p03-year{font-family:var(--latin);font-size:41px;line-height:1;color:var(--blue);letter-spacing:.02em}" +
      "#s03 .p03-month{margin-top:7px;font-family:var(--latin);font-size:12px;letter-spacing:.3em;color:var(--gold)}" +
      "#s03 .p03-node{flex:0 0 34px;position:relative;align-self:stretch}" +
      "#s03 .p03-node::after{content:'';position:absolute;left:11px;top:8px;width:12px;height:12px;border-radius:50%;background:var(--gold);box-shadow:0 0 0 5px rgba(190,151,72,.16)}" +
      "#s03 .p03-txt{flex:1;min-width:0;padding-left:6px}" +
      "#s03 .p03-tt{margin:0 0 7px;font-size:23px;font-weight:700;color:var(--blue);letter-spacing:.02em;line-height:1.3}" +
      "#s03 .p03-d{margin:0;font-size:17.5px;line-height:1.78;color:var(--ink)}" +
      "#s03 .p03-chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:11px}" +
      "#s03 .p03-chip{padding:4px 11px;border:1px solid rgba(190,151,72,.45);background:rgba(190,151,72,.09);color:#8A6A22;font-size:15px;letter-spacing:.02em}" +
      "#s03 .p03-hl{padding:15px 22px 17px;background:var(--navy);border-radius:2px}" +
      "#s03 .p03-hl .p03-tt{color:var(--paper)}" +
      "#s03 .p03-hl .p03-d{color:rgba(252,250,244,.92)}"
  });

  /* ---------------- P04 弥特部分乳品行业项目案例 ---------------- */

  var P04_KPIS = [
    { value: "20", suffix: "+", label: "乳品企业客户" },
    { value: "300", suffix: "+", label: "条全自动化产线" },
    { value: "", suffix: "", label: "十多年合作跨度", text: "2014—2026" }
  ];

  var P04_CLIENTS = [
    { name: "伊利", full: "内蒙古伊利实业集团", points: ["与 TTS 平台数据对接", "礼盒—箱—垛全链关联"], year: "2014—2026" },
    { name: "蒙牛", full: "内蒙古蒙牛乳业（集团）股份有限公司", points: ["与 SAP / WMS / MID 对接", "厂级追溯平台建设"], year: "2023—2026" },
    { name: "风行", full: "广州风行乳制品有限公司", points: ["液态奶防窜货", "扫码营销"], year: "2021—2026" },
    { name: "天润", full: "新疆天润生物科技股份有限公司", points: ["人工包装产线追溯", "礼盒—箱—垛关联"], year: "2022—2023" },
    { name: "纽奶乐", full: "新西兰纽奶乐乳业有限公司", points: ["婴幼儿奶粉防窜货", "扫码营销"], year: "2021—2026" },
    { name: "越秀", full: "广州越秀乳业集团（辉山乳业）", points: ["覆盖越秀辉山乳业", "防窜货与质量追溯"], year: "2019—2026" },
    { name: "NZ PURE", full: "New Zealand Pure Dairy Products Ltd", points: ["海外工厂现场实施", "SAP 对接与出库扫码"], year: "2023—2026" },
    { name: "荷仕兰", full: "荷仕兰（中国）乳业有限公司", points: ["前序系统实施失败", "由弥特重新实施成功"], year: "2022—2024" },
    { name: "新希望", full: "四川新希望乳业有限公司", points: ["5 条全自动化产线", "礼盒—箱—垛关联"], year: "2019—2024" },
    { name: "五羊", full: "广东五羊冷冻食品有限公司", points: ["2 厂 5 线全链追溯", "冷冻食品防窜货"], year: "2016—2026" }
  ];

  slides.push({
    page: 4,
    chapter: 1,
    layout: "case-grid",
    title: "弥特部分乳品行业项目案例",
    kicker: "选取十家代表性乳品客户 · 覆盖产线赋码到厂级追溯",
    html:
      '<div class="p04">' +
      '<div class="p04-kpis">' +
      P04_KPIS.map(function (kpi, i) {
        var head = kpi.value
          ? '<span class="p04-kv" data-count-to="' + kpi.value + '" data-suffix="' + kpi.suffix + '">' + kpi.value + kpi.suffix + "</span>"
          : '<span class="p04-kv p04-kv-range">' + kpi.text + "</span>";
        return (
          '<div class="p04-kpi" data-anim>' + head +
          '<span class="p04-kl">' + kpi.label + "</span></div>"
        );
      }).join("") +
      "</div>" +
      '<div class="p04-grid">' +
      P04_CLIENTS.map(function (c) {
        return (
          '<article class="p04-card" data-anim>' +
          '<div class="p04-nm">' + c.name + "</div>" +
          '<div class="p04-full">' + c.full + "</div>" +
          '<div class="p04-rule"></div>' +
          '<ul class="p04-pts">' + c.points.map(function (p) {
            return "<li>" + p + "</li>";
          }).join("") + "</ul>" +
          '<div class="p04-yr">' + c.year + "</div>" +
          "</article>"
        );
      }).join("") +
      "</div></div>",
    css:
      "#s04 .p04{position:absolute;inset:0}" +
      "#s04 .p04-kpis{position:absolute;left:0;right:0;top:0;height:92px;display:grid;grid-template-columns:repeat(3,1fr);border-bottom:1px solid var(--line)}" +
      "#s04 .p04-kpi{display:flex;align-items:center;align-self:stretch;gap:12px;min-width:0}" +
      "#s04 .p04-kpi+.p04-kpi{border-left:1px solid var(--line);padding-left:32px}" +
      "#s04 .p04-kv{font-family:var(--latin);font-size:43px;line-height:1;color:var(--blue);letter-spacing:.01em;white-space:nowrap}" +
      "#s04 .p04-kv-range{font-size:38px;letter-spacing:.02em}" +
      "#s04 .p04-kl{font-size:16.5px;line-height:1.45;color:var(--muted);letter-spacing:.03em}" +
      "#s04 .p04-grid{position:absolute;left:0;right:0;top:110px;bottom:0;display:grid;grid-template-columns:repeat(5,1fr);grid-template-rows:1fr 1fr;gap:15px}" +
      "#s04 .p04-card{position:relative;display:flex;flex-direction:column;background:var(--white);border:1px solid var(--line);padding:22px 19px 16px}" +
      "#s04 .p04-card::before{content:'';position:absolute;left:0;top:0;width:100%;height:4px;background:var(--navy)}" +
      "#s04 .p04-nm{font-size:27px;font-weight:700;line-height:1.15;color:var(--ink);letter-spacing:.01em}" +
      "#s04 .p04-full{margin-top:7px;min-height:41px;font-size:14px;line-height:1.5;color:var(--muted)}" +
      "#s04 .p04-rule{height:1px;background:var(--line);margin:9px 0 10px}" +
      "#s04 .p04-pts{list-style:none;margin:0;padding:0}" +
      "#s04 .p04-pts li{position:relative;padding-left:13px;font-size:16px;line-height:1.62;color:var(--ink)}" +
      "#s04 .p04-pts li::before{content:'';position:absolute;left:0;top:10px;width:5px;height:5px;border-radius:50%;background:var(--gold)}" +
      "#s04 .p04-yr{margin-top:auto;padding-top:8px;font-family:var(--latin);font-size:17px;letter-spacing:.02em;color:var(--blue)}"
  });

  /* ---------------- P07 整体项目的组成（Flow 动态构建） ---------------- */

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
      '<path data-fp="1" d="M196 100 H340"></path>' +
      '<path data-fp="2" d="M202 441 H340"></path>' +
      '<path data-fp="2" d="M340 100 V441"></path>' +
      '<path data-fp="3" marker-end="url(#p07arw)" d="M340 320 H374"></path>' +
      '<path data-fp="7" marker-end="url(#p07arw)" d="M815 252 V296"></path>' +
      '<path data-fp="8" marker-end="url(#p07arw)" d="M815 48 V90"></path>' +
      '<path data-fp="9" d="M1252 320 H1272"></path>' +
      '<path data-fp="9" d="M1272 120 V392"></path>' +
      '<path data-fp="9" marker-end="url(#p07arw)" d="M1272 120 H1455"></path>' +
      '<path data-fp="10" marker-end="url(#p07arw)" d="M1272 392 H1455"></path>' +
      '<path data-ftrack="10" d="M196 100 H340 V320 H1272 V120 H1455"></path>' +
      "</svg>" +
      '<div class="p07-token" data-ftoken></div>' +
      '<div class="p07-plat" data-fhold><span class="p07-plat-brand">弥特</span></div>' +
      '<div class="p07-up p07-up1" data-fs="1"><img src="assets/media/image18.png" alt="生产工厂">' +
      '<div class="t">生产工厂</div><div class="s">包装采集关联系统</div></div>' +
      '<div class="p07-up p07-up2" data-fs="2"><img src="assets/media/image41.png" alt="包材商">' +
      '<div class="t">包材商</div><div class="s">包材赋码系统</div></div>' +
      '<div class="p07-sys p07-sys1" data-fs="3"><b>产品追溯系统</b><span>PTS</span></div>' +
      '<div class="p07-sys p07-sys2" data-fs="4"><b>数字促销系统</b><span>DPS</span></div>' +
      '<div class="p07-sys p07-sys3" data-fs="5"><b>渠道物流系统</b><span>DWMS</span></div>' +
      '<div class="p07-plat-name" data-fs="6">一物一码数字化追溯营销平台</div>' +
      '<div class="p07-ends" data-fs="7">' +
      '<div class="p07-end"><div class="t">消费者</div><img src="assets/media/image38.png" alt="消费者"></div>' +
      '<div class="p07-end"><div class="t">终端</div><img src="assets/media/image37.png" alt="终端"></div>' +
      '<div class="p07-end"><div class="t">促销员</div><img src="assets/media/image39.png" alt="促销员"></div>' +
      '<div class="p07-end"><div class="t">经销商</div><img src="assets/media/image40.png" alt="经销商"></div>' +
      "</div>" +
      '<div class="p07-apps" data-fs="8"><span class="p07-app">稽查小程序</span><span class="p07-app">数字化营销小程序</span></div>' +
      '<div class="p07-down p07-down1" data-fs="9"><span class="p07-app p07-app2">渠道发货小程序</span>' +
      '<div class="t">经销商-终端</div><img src="assets/media/image36.png" alt="经销商与终端">' +
      '<div class="d">经销商小程序扫码收货</div></div>' +
      '<div class="p07-down p07-down2" data-fs="10"><div class="t">工厂仓库</div>' +
      '<img src="assets/media/image35.png" alt="工厂仓库">' +
      '<div class="p07-note">仓库不扫码发货，采用一级经销商扫码收货的方式</div></div>' +
      "</div>",
    css:
      "#s07 .p07-arch{position:absolute;inset:0}" +
      "#s07 .p07-svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none;z-index:1}" +
      "#s07 .p07-svg [data-ftrack]{fill:none;stroke:none}" +
      "#s07 .p07-plat{position:absolute;left:380px;top:300px;width:870px;height:340px;border-radius:16px;background:radial-gradient(120% 150% at 14% 0%,rgba(72,126,196,.52),transparent 62%),linear-gradient(150deg,#013895,#01255E 80%);box-shadow:0 18px 44px rgba(1,22,52,.16);z-index:2}" +
      "#s07 .p07-plat-brand{position:absolute;right:24px;top:13px;font-family:var(--latin);font-size:11px;letter-spacing:.24em;color:rgba(252,250,244,.48)}" +
      "#s07 .p07-sys{position:absolute;top:332px;width:250px;height:150px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;border-radius:10px;background:var(--white);box-shadow:0 10px 22px rgba(1,22,52,.16);z-index:3}" +
      "#s07 .p07-sys1{left:418px}" +
      "#s07 .p07-sys2{left:690px}" +
      "#s07 .p07-sys3{left:962px}" +
      "#s07 .p07-sys b{font-size:22px;font-weight:700;color:var(--blue);letter-spacing:.02em}" +
      "#s07 .p07-sys span{font-family:var(--latin);font-size:19px;letter-spacing:.2em;color:var(--gold)}" +
      "#s07 .p07-plat-name{position:absolute;left:380px;top:536px;width:870px;text-align:center;font-size:37px;font-weight:700;letter-spacing:.07em;color:var(--paper);z-index:3}" +
      "#s07 .p07-up{position:absolute;left:0;width:300px;height:190px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;z-index:3}" +
      "#s07 .p07-up1{top:40px}" +
      "#s07 .p07-up2{top:380px}" +
      "#s07 .p07-up img{height:74px;width:auto;display:block;margin-bottom:9px}" +
      "#s07 .p07-up .t{font-size:22px;font-weight:700;color:var(--ink);letter-spacing:.04em}" +
      "#s07 .p07-up .s{margin-top:8px;font-size:17px;font-weight:700;color:var(--blue);letter-spacing:.02em}" +
      "#s07 .p07-ends{position:absolute;left:380px;top:96px;width:870px;height:154px;display:flex;align-items:flex-start;z-index:3}" +
      "#s07 .p07-end{flex:1;display:flex;flex-direction:column;align-items:center;gap:9px}" +
      "#s07 .p07-end .t{font-size:18px;font-weight:700;color:var(--ink);letter-spacing:.05em}" +
      "#s07 .p07-end img{height:56px;width:auto;display:block}" +
      "#s07 .p07-apps{position:absolute;left:560px;top:0;width:510px;height:44px;display:flex;align-items:center;justify-content:center;gap:16px;z-index:3}" +
      "#s07 .p07-app{padding:5px 15px;border:1px solid rgba(0,71,157,.34);background:rgba(0,71,157,.05);border-radius:2px;color:var(--blue);font-size:17px;font-weight:700;letter-spacing:.04em}" +
      "#s07 .p07-down{position:absolute;left:1290px;width:442px;text-align:center;z-index:3}" +
      "#s07 .p07-down1{top:0;height:290px}" +
      "#s07 .p07-down2{top:318px;height:290px}" +
      "#s07 .p07-app2{display:inline-block}" +
      "#s07 .p07-down .t{margin-top:10px;font-size:22px;font-weight:700;color:var(--ink);letter-spacing:.04em}" +
      "#s07 .p07-down img{height:84px;width:auto;display:block;margin:8px auto 0}" +
      "#s07 .p07-down2 img{height:72px}" +
      "#s07 .p07-down .d{margin-top:6px;font-size:16px;color:var(--muted);letter-spacing:.02em}" +
      "#s07 .p07-note{margin:13px 0 0 0;padding-left:12px;max-width:400px;border-left:2px solid rgba(190,151,72,.62);text-align:left;font-size:14.5px;line-height:1.72;color:var(--ink)}",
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

  /* ---------------- P08 各级包装赋码方案 ---------------- */

  slides.push({
    page: 8,
    chapter: 2,
    layout: "coding-table",
    title: "各级包装赋码方案",
    kicker: "PET 瓶与裹包两个层级 · 赋码方式与验证要点",
    html:
      '<div class="p08">' +
      '<table class="table p08-table">' +
      '<colgroup><col style="width:150px"><col style="width:400px"><col style="width:470px"><col></colgroup>' +
      '<thead data-anim="fade"><tr><th>包装</th><th>赋码方案</th><th>照片</th><th>备注</th></tr></thead>' +
      "<tbody>" +
      '<tr><td data-anim><div class="p08-pk">PET瓶</div></td>' +
      '<td data-anim><div class="p08-way">瓶盖内外二维码预印</div></td>' +
      '<td data-anim="zoom"><figure class="p08-ph"><img src="assets/media/image42.jpg" alt="PET 瓶盖内外码实拍"></figure></td>' +
      '<td data-anim><p class="p08-note">瓶盖内码与液体直接接触，建议采用UV紫外激光打码</p></td></tr>' +
      '<tr><td data-anim><div class="p08-pk">裹包</div></td>' +
      '<td data-anim><div class="p08-way"><i>方式一：包材厂预印</i><i>方式二：在线贴标</i><i>方式三：在线小字符喷码</i></div></td>' +
      '<td data-anim="zoom"><figure class="p08-ph"><img src="assets/media/image43.jpg" alt="裹包膜赋码实拍"></figure></td>' +
      '<td data-anim><p class="p08-note">采用包材预印的方式，需要测试裹膜经过热收缩炉导致二维码变形对采集率的影响</p></td></tr>' +
      "</tbody></table></div>",
    css:
      "#s08 .p08{position:absolute;inset:0}" +
      "#s08 .p08-table{table-layout:fixed;height:100%;font-size:19px}" +
      "#s08 .p08-table th{height:58px;padding:0 16px;text-align:center;font-size:20px;letter-spacing:.06em}" +
      "#s08 .p08-table td{padding:10px 16px;border-bottom:1px solid var(--line);vertical-align:middle;text-align:center}" +
      "#s08 .p08-table td+td,#s08 .p08-table th+th{border-left:1px solid rgba(255,255,255,.22)}" +
      "#s08 .p08-table tbody td+td{border-left:1px solid var(--line)}" +
      "#s08 .p08-pk{font-size:23px;font-weight:700;color:var(--ink);letter-spacing:.06em}" +
      "#s08 .p08-way{font-size:21px;line-height:1.74;color:var(--ink);letter-spacing:.01em}" +
      "#s08 .p08-way i{display:block;font-style:normal}" +
      "#s08 .p08-way i+i{margin-top:7px}" +
      "#s08 .p08-ph{margin:0;height:262px;display:flex;align-items:center;justify-content:center}" +
      "#s08 .p08-ph img{max-height:100%;max-width:100%;display:block;box-shadow:0 8px 20px rgba(19,43,71,.14)}" +
      "#s08 .p08-note{margin:0 auto;max-width:430px;padding:0 6px;text-align:left;font-size:20px;line-height:1.95;color:var(--ink);letter-spacing:.01em;border-left:2px solid rgba(190,151,72,.6);padding-left:14px}"
  });
})();
