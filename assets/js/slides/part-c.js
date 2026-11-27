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
     3D 产线图 1180 × 664（16:9 满高），5 个步骤标记沿产线依次点亮，
     金色光点自进料端沿横向路径逐段推进至码垛端。
     ============================================================ */

  /* x：标记在 3D 图上的横向像素位；y：该处产线（光轨）纵坐标 */
  var P09_STEPS = [
    {
      t: "瓶盖码采集",
      x: 283,
      y: 332.5,
      d: "裹包机编组完成后，瓶盖采集器采集瓶盖码。"
    },
    {
      t: "热收缩",
      x: 425,
      y: 342.3,
      d: "整组瓶裹膜后进行热收缩炉收缩。"
    },
    {
      t: "隔膜校验",
      x: 549,
      y: 350.8,
      d: "裹包机出口处瓶盖采集器隔膜采集校验；校验成功即时打印贴标或喷码。"
    },
    {
      t: "赋码与关联",
      x: 743,
      y: 364.2,
      d: "贴标完成后裹包采集器采集裹包码，采集成功完成瓶—裹包关联；采集失败或关联数据异常由剔除机构剔除。"
    },
    {
      t: "自动码垛",
      x: 1062,
      y: 386.3,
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
      '<svg class="p09-svg" viewBox="0 0 1180 664" aria-hidden="true">' +
      '<path class="p09-rail" d="M30 315 L1145 392"></path>' +
      P09_STEPS.map(function (s, i) {
        return '<path data-fp="' + (i + 1) + '" d="M' + s.x + " 421 L" + s.x + " " + s.y + '"></path>';
      }).join("") +
      '<path data-ftrack="1" d="M36 315.4 L425 342.3"></path>' +
      '<path data-ftrack="3" d="M425 342.3 L743 364.3"></path>' +
      '<path data-ftrack="5" d="M743 364.3 L1145 392"></path>' +
      '<circle data-ftoken r="7" cx="0" cy="0" fill="#BE9748"></circle>' +
      "</svg>" +
      P09_STEPS.map(function (s, i) {
        return (
          '<span class="p09-mark" style="left:' + s.x + 'px">' +
          '<span class="p09-chip" data-fs="' + (i + 1) + '"><b>' + (i + 1) + "</b>" + s.t + "</span>" +
          "</span>"
        );
      }).join("") +
      "</figure>" +
      '<aside class="p09-side">' +
      '<div class="p09-hd" data-fhold>' +
      '<div class="eyebrow">FIELD COLLECTION</div>' +
      '<h3 class="p09-h3">从进料到码垛</h3>' +
      '<hr class="p09-rule">' +
      "</div>" +
      '<ol class="p09-list">' +
      P09_STEPS.map(function (s, i) {
        return (
          '<li class="p09-item" data-fs="' + (i + 1) + '">' +
          '<span class="p09-n">' + String(i + 1).padStart(2, "0") + "</span>" +
          '<div><h4 class="p09-t">' + s.t + '</h4><p class="p09-d">' + s.d + "</p></div>" +
          "</li>"
        );
      }).join("") +
      "</ol>" +
      '<p class="p09-note" data-fhold>剔除瓶无关联关系，可直接放置裹包机前重新过线，减少人工逐瓶解码。</p>' +
      "</aside>" +
      "</div>",
    css:
      "#s09 .p09{position:absolute;inset:0}" +
      "#s09 .p09-stage{position:absolute;left:0;top:0;width:1180px;height:664px;margin:0;background:var(--white);border:1px solid var(--line);overflow:hidden}" +
      "#s09 .p09-img{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:contain;display:block}" +
      "#s09 .p09-svg{position:absolute;left:0;top:0;width:1180px;height:664px;overflow:visible;pointer-events:none;z-index:2}" +
      "#s09 .p09-rail{fill:none;stroke:rgba(190,151,72,.46);stroke-width:1.6;stroke-dasharray:1 6;stroke-linecap:round}" +
      "#s09 .p09-svg [data-fp]{stroke-width:2;stroke-opacity:.95}" +
      "#s09 .p09-svg [data-ftoken]{position:static;width:auto;height:auto;margin:0;background:none;border-radius:0;box-shadow:none;filter:drop-shadow(0 0 6px rgba(190,151,72,.95))}" +
      "#s09 .p09-mark{position:absolute;top:421px;transform:translateX(-50%);z-index:3}" +
      "#s09 .p09-chip{display:inline-flex;align-items:center;gap:6px;padding:3px 10px 3px 4px;background:rgba(8,28,52,.93);border:1px solid rgba(190,151,72,.82);border-radius:3px;color:var(--paper);font-size:13px;line-height:1.15;letter-spacing:.02em;white-space:nowrap;box-shadow:0 6px 14px rgba(5,18,36,.26)}" +
      "#s09 .p09-chip b{display:grid;place-items:center;width:17px;height:17px;border-radius:50%;background:var(--gold);color:#251B08;font-family:var(--latin);font-size:11px;font-weight:400;line-height:1}" +
      "#s09 .p09-side{position:absolute;left:1232px;top:0;width:500px;height:664px}" +
      "#s09 .p09-h3{margin:10px 0 0;font-family:var(--serif);font-weight:400;font-size:34px;line-height:1.28;letter-spacing:.03em;color:var(--ink)}" +
      "#s09 .p09-rule{width:86px;height:2px;background:var(--gold);border:0;margin:16px 0 8px}" +
      "#s09 .p09-list{list-style:none;margin:0;padding:0}" +
      "#s09 .p09-item{display:flex;gap:14px;padding:13px 0 14px;border-bottom:1px solid var(--line)}" +
      "#s09 .p09-item:first-child{border-top:1px solid var(--line)}" +
      "#s09 .p09-n{flex:0 0 auto;padding-top:3px;font-family:var(--latin);font-size:14px;letter-spacing:.1em;color:var(--gold)}" +
      "#s09 .p09-t{margin:0 0 5px;font-size:17px;font-weight:700;color:var(--blue);letter-spacing:.02em;line-height:1.3}" +
      "#s09 .p09-d{margin:0;font-size:15px;line-height:1.62;color:var(--ink)}" +
      "#s09 .p09-note{position:absolute;left:0;bottom:0;width:100%;margin:0;padding:13px 16px 13px 15px;background:#F1F4F6;border-left:2px solid var(--gold);font-size:13.5px;line-height:1.7;color:var(--muted)}",
    motion: function (el, api) {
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
     三条泳道（各 5 步，全部 HTML 重绘）+ 折返连线 + 光点走完整条链
     ============================================================ */

  var P11_LANES = [
    {
      n: "1",
      name: "工厂仓库出库",
      tag: "发货方 · 不扫码直发",
      steps: [
        { icon: "image46.png", t: "出库单建单", d: "同步 ERP / WMS 出库单，按经销商客户编码建立发货单" },
        { icon: "image47.png", t: "免扫码出库", d: "出库不做逐箱扫码，按单据整单发货省仓储工时" },
        { icon: "image48.png", t: "绑定经销商", d: "出库单与经销商一一绑定，作为后续签收核对的唯一依据" },
        { icon: "image49.png", t: "随货直发", d: "整箱随车直发，产品身份码暂不落经销商" },
        { icon: "image50.png", t: "置待签收", d: "单据状态置为已发货未签收，等待经销商确认收货" }
      ]
    },
    {
      n: "2",
      name: "经销商收货签收",
      tag: "收货方 · 微信小程序",
      steps: [
        { icon: "image51.png", t: "微信小程序登录", d: "经销商收货员微信授权登录，自动绑定所属经销商" },
        { icon: "image52.png", t: "查看待签收单", d: "自动列出本经销商全部待签收发货单" },
        { icon: "image53.png", t: "逐箱扫码", d: "逐箱扫描箱码计入已签收数量" },
        { icon: "image54.png", t: "异常留痕", d: "无法扫码的膜包码录入数字码或扫描瓶盖外码签收" },
        { icon: "image55.png", t: "确认收货", d: "录入实收数量完成签收，签收数据实时回传追溯平台" }
      ]
    },
    {
      n: "3",
      name: "平台数据应用",
      tag: "追溯平台 · 稽查 / 营销 / 返利",
      steps: [
        { icon: "image47.png", t: "签收数据归集", d: "签收记录入库，成为产品流向与渠道归属的权威数据源" },
        { icon: "image56.png", t: "窜货稽查", d: "扫码地与签收经销商区域不符，自动触发窜货预警" },
        { icon: "image57.png", t: "扫码营销", d: "按签收归属匹配活动策略，奖励直达并防跨区领取" },
        { icon: "image54.png", t: "签收率统计", d: "统计各经销商发货与签收量，算出月度发货签收率" },
        { icon: "image51.png", t: "分级返利", d: "按签收率分档定级，系统按等级比例自动核发返利" }
      ]
    }
  ];

  function p11Arrow(id) {
    return (
      '<defs><marker id="' + id + '" viewBox="0 0 10 10" refX="8.6" refY="5" markerWidth="6" markerHeight="6" orient="auto">' +
      '<path d="M0 0 L10 5 L0 10 Z" fill="#BE9748"></path></marker></defs>'
    );
  }

  var P11_SVG = [
    /* ① 末 → ② 首（折返连线），在泳道 ① 第 5 步时绘制 */
    '<svg class="p11-svg" viewBox="0 0 1732 665" aria-hidden="true">' +
      p11Arrow("p11arw1") +
      '<path data-fp="5" marker-end="url(#p11arw1)" d="M1698 118 H1718 V207 H11 V218"></path>' +
      "</svg>",
    /* ② 末 → ③ 首（折返连线）+ 整条链的三段光轨与光点 */
    '<svg class="p11-svg" viewBox="0 0 1732 665" aria-hidden="true">' +
      p11Arrow("p11arw2") +
      '<path data-fp="5" marker-end="url(#p11arw2)" d="M1698 338 H1718 V427 H11 V438"></path>' +
      '<path data-ftrack="1" d="M24 36 H1690"></path>' +
      '<path data-ftrack="3" d="M24 256 H1690"></path>' +
      '<path data-ftrack="5" d="M24 476 H1690"></path>' +
      '<circle data-ftoken r="7" cx="0" cy="0" fill="#BE9748"></circle>' +
      "</svg>",
    ""
  ];

  slides.push({
    page: 11,
    chapter: 2,
    layout: "three-lane-flow",
    title: "全链条追溯——从工厂发货到经销商签收业务流程",
    kicker: "三条泳道 · 十五个业务节点 · 发货方 / 收货方 / 平台三端协同",
    html:
      '<div class="p11">' +
      '<div class="p11-lanes">' +
      P11_LANES.map(function (lane, li) {
        return (
          '<section class="p11-lane" data-flow>' +
          '<header class="p11-head" data-anim="fade" data-anim-i="' + li * 2 + '">' +
          '<span class="p11-dot">' + lane.n + "</span>" +
          "<h3>" + lane.name + "</h3>" +
          '<span class="p11-tag">' + lane.tag + "</span>" +
          "</header>" +
          '<div class="p11-row">' +
          lane.steps.map(function (st, si) {
            return (
              '<article class="p11-card" data-fs="' + (si + 1) + '">' +
              '<span class="p11-ic"><img src="assets/media/' + st.icon + '" alt=""></span>' +
              '<h4 class="p11-t"><b class="p11-n">' + (si + 1) + "</b>" + st.t + "</h4>" +
              '<p class="p11-d">' + st.d + "</p>" +
              "</article>"
            );
          }).join("") +
          "</div>" +
          P11_SVG[li] +
          "</section>"
        );
      }).join("") +
      "</div>" +
      '<p class="p11-foot" data-anim="fade">' +
      '<span class="p11-dash"></span>发货方不扫码直发 → 收货方扫码签收 → 平台归集数据用于稽查、营销与返利' +
      "</p>" +
      "</div>",
    css:
      "#s11 .p11{position:absolute;inset:0}" +
      "#s11 .p11-lanes{display:flex;flex-direction:column;gap:30px;padding-top:2px}" +
      "#s11 .p11-lane{display:flex;flex-direction:column;gap:16px;height:190px}" +
      "#s11 .p11-svg{position:absolute;left:0;top:0;width:1732px;height:665px;overflow:visible;pointer-events:none;z-index:4}" +
      "#s11 .p11-svg [data-fp]{stroke-width:2.2}" +
      "#s11 .p11-svg [data-ftoken]{position:static;width:auto;height:auto;margin:0;background:none;border-radius:0;box-shadow:none;filter:drop-shadow(0 0 6px rgba(190,151,72,.95))}" +
      "#s11 .p11-head{display:flex;align-items:center;gap:11px;height:26px;padding-left:1px}" +
      "#s11 .p11-dot{flex:0 0 auto;width:22px;height:22px;border-radius:50%;background:var(--gold);color:#251B08;display:grid;place-items:center;font-family:var(--latin);font-size:12px;line-height:1;box-shadow:0 0 0 4px rgba(190,151,72,.14)}" +
      "#s11 .p11-head h3{margin:0;font-size:21px;font-weight:700;color:var(--ink);letter-spacing:.03em}" +
      "#s11 .p11-tag{margin-left:3px;padding-left:12px;border-left:1px solid var(--line);font-size:15px;line-height:1.3;color:var(--muted);letter-spacing:.03em}" +
      "#s11 .p11-row{display:grid;grid-template-columns:repeat(5,1fr);gap:16px;width:1698px;height:148px}" +
      "#s11 .p11-card{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;height:148px;padding:10px 12px 6px;text-align:center;background:var(--white);border:1px solid var(--line);border-radius:2px;overflow:hidden}" +
      "#s11 .p11-card::before{content:'';position:absolute;left:0;top:0;width:0;height:2px;background:var(--gold);transition:width .5s var(--ease)}" +
      "#s11 .p11-card.is-on::before{width:100%}" +
      "#s11 .p11-ic{flex:0 0 auto;width:58px;height:58px;display:flex;align-items:center;justify-content:center}" +
      "#s11 .p11-ic img{max-width:58px;max-height:58px;width:auto;height:auto;display:block}" +
      "#s11 .p11-t{margin:4px 0 0;font-size:17px;font-weight:700;color:var(--blue);letter-spacing:.01em;line-height:1.3;white-space:nowrap}" +
      "#s11 .p11-n{display:inline-grid;place-items:center;width:16px;height:16px;margin-right:5px;border-radius:50%;background:rgba(190,151,72,.16);color:#8A6A22;font-family:var(--latin);font-size:11px;font-weight:400;line-height:1;vertical-align:2px}" +
      "#s11 .p11-d{margin:4px 0 0;font-size:15px;line-height:1.44;color:var(--ink);letter-spacing:0}" +
      "#s11 .p11-foot{position:absolute;left:1px;top:642px;display:flex;align-items:center;gap:12px;margin:0;font-size:14.5px;line-height:1.3;color:var(--muted);letter-spacing:.02em}" +
      "#s11 .p11-dash{flex:0 0 auto;width:26px;height:2px;background:var(--gold)}",
    motion: function (el, api) {
      if (api.reduced()) {
        revealAll(el);
        return null;
      }
      return window.Flow.run(el, { step: 420, flowGap: 1100, tokenDuration: 900 });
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
