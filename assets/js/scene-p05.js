/* ============================================================
   P05 3D 分镜场景 v2 —— 产品级渲染（three.js r183）
   倒角几何 + PBR 材质 + 环境反射 + 软阴影 + 高清贴图
   对外接口：window.P05Factory() -> { play, stop, staticFrame, renderShot, destroy }
   ============================================================ */
(function () {
  "use strict";
  var THREE = window.THREE;
  if (!THREE) { window.P05Factory = function () { return null; }; return; }

  /* ========== 0. 基础工具 ========== */
  function cvs(w, h) { var c = document.createElement("canvas"); c.width = w; c.height = h; return c; }
  function g2(c) { return c.getContext("2d"); }
  function tex(c, srgb) {
    var t = new THREE.CanvasTexture(c);
    if (srgb !== false) t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    t.needsUpdate = true;
    return t;
  }
  function rnd(seed) { var s = seed >>> 0; return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
  function rr(g, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    g.beginPath();
    g.moveTo(x + r, y);
    g.lineTo(x + w - r, y); g.quadraticCurveTo(x + w, y, x + w, y + r);
    g.lineTo(x + w, y + h - r); g.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    g.lineTo(x + r, y + h); g.quadraticCurveTo(x, y + h, x, y + h - r);
    g.lineTo(x, y + r); g.quadraticCurveTo(x, y, x + r, y);
    g.closePath();
  }
  var FONT = '"Microsoft YaHei","PingFang SC",sans-serif';
  var FONT_SERIF = '"Source Han Serif SC","Songti SC",serif';

  function normalFromHeight(hc, strength) {
    var w = hc.width, h = hc.height;
    var src = hc.getContext("2d").getImageData(0, 0, w, h).data;
    var out = cvs(w, h), g = g2(out);
    var img = g.createImageData(w, h), d = img.data;
    function H(x, y) { x = (x + w) % w; y = (y + h) % h; return src[(y * w + x) * 4] / 255; }
    for (var y = 0; y < h; y++) {
      for (var x = 0; x < w; x++) {
        var dx = (H(x + 1, y) - H(x - 1, y)) * strength;
        var dy = (H(x, y + 1) - H(x, y - 1)) * strength;
        var nx = -dx, ny = -dy, nz = 1;
        var l = Math.sqrt(nx * nx + ny * ny + nz * nz);
        var i = (y * w + x) * 4;
        d[i] = (nx / l * 0.5 + 0.5) * 255;
        d[i + 1] = (ny / l * 0.5 + 0.5) * 255;
        d[i + 2] = (nz / l * 0.5 + 0.5) * 255;
        d[i + 3] = 255;
      }
    }
    g.putImageData(img, 0, 0);
    var t = new THREE.CanvasTexture(out);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    return t;
  }

  /* 伪二维码（带定位角、时序线、中心 Logo） */
  function drawQR(g, x, y, size, opt) {
    opt = opt || {};
    var n = 29, cell = size / n, R = rnd(opt.seed || 20261127);
    var dark = opt.color || "#0A2240";
    g.fillStyle = "#FFFFFF";
    g.fillRect(x, y, size, size);
    function reserved(i, j) { return (i < 8 && j < 8) || (i > n - 9 && j < 8) || (i < 8 && j > n - 9); }
    g.fillStyle = dark;
    for (var j = 0; j < n; j++) {
      for (var i = 0; i < n; i++) {
        if (reserved(i, j)) continue;
        if (R() > 0.53) {
          var px = x + i * cell + cell * 0.09, py = y + j * cell + cell * 0.09;
          rr(g, px, py, cell * 0.82, cell * 0.82, cell * 0.22);
          g.fill();
        }
      }
    }
    function finder(fx, fy) {
      g.fillStyle = dark; rr(g, x + fx * cell, y + fy * cell, 7 * cell, 7 * cell, cell * 1.2); g.fill();
      g.fillStyle = "#FFFFFF"; rr(g, x + (fx + 1) * cell, y + (fy + 1) * cell, 5 * cell, 5 * cell, cell * 0.9); g.fill();
      g.fillStyle = dark; rr(g, x + (fx + 2) * cell, y + (fy + 2) * cell, 3 * cell, 3 * cell, cell * 0.55); g.fill();
    }
    finder(0, 0); finder(n - 7, 0); finder(0, n - 7);
    g.fillStyle = dark;
    for (var k = 8; k < n - 8; k++) {
      if (k % 2 === 0) {
        g.fillRect(x + k * cell, y + 6 * cell, cell, cell);
        g.fillRect(x + 6 * cell, y + k * cell, cell, cell);
      }
    }
    var c = n * cell / 2, s2 = cell * 5.6;
    g.fillStyle = "#FFFFFF"; rr(g, x + c - s2 / 2, y + c - s2 / 2, s2, s2, s2 * 0.28); g.fill();
    var grd = g.createLinearGradient(x + c - s2 / 2, y + c - s2 / 2, x + c + s2 / 2, y + c + s2 / 2);
    grd.addColorStop(0, "#0A4BA8"); grd.addColorStop(1, "#013895");
    g.fillStyle = grd; rr(g, x + c - s2 * 0.38, y + c - s2 * 0.38, s2 * 0.76, s2 * 0.76, s2 * 0.2); g.fill();
    g.fillStyle = "#E8C27A";
    g.font = "700 " + Math.round(cell * 1.9) + "px " + FONT;
    g.textAlign = "center"; g.textBaseline = "middle";
    g.fillText("兰", x + c, y + c + cell * 0.12);
  }

  /* 透明底二维码（贴片用） */
  function drawQRT(g, x, y, size, opt) {
    opt = opt || {};
    var n = 25, cell = size / n, R = rnd(opt.seed || 7717);
    var dark = opt.color || "#0A2240";
    g.save();
    g.fillStyle = dark;
    function reserved(i, j) { return (i < 8 && j < 8) || (i > n - 9 && j < 8) || (i < 8 && j > n - 9); }
    for (var j = 0; j < n; j++) {
      for (var i = 0; i < n; i++) {
        if (reserved(i, j)) continue;
        if (R() > 0.52) {
          g.fillRect(x + i * cell + cell * 0.08, y + j * cell + cell * 0.08, cell * 0.84, cell * 0.84);
        }
      }
    }
    function finder(fx, fy) {
      g.fillStyle = dark; g.fillRect(x + fx * cell, y + fy * cell, 7 * cell, 7 * cell);
      g.clearRect(x + (fx + 1) * cell, y + (fy + 1) * cell, 5 * cell, 5 * cell);
      g.fillStyle = dark; g.fillRect(x + (fx + 2) * cell, y + (fy + 2) * cell, 3 * cell, 3 * cell);
    }
    finder(0, 0); finder(n - 7, 0); finder(0, n - 7);
    g.fillStyle = dark;
    for (var k = 8; k < n - 8; k++) {
      if (k % 2 === 0) {
        g.fillRect(x + k * cell, y + 6 * cell, cell, cell);
        g.fillRect(x + 6 * cell, y + k * cell, cell, cell);
      }
    }
    g.restore();
  }

  /* ========== 1. 贴图工厂 ========== */
  var T = {};
  var BILLBOARDS = [];
  function texCapTop() {
    if (T.capTop) return T.capTop;
    var c = cvs(1024, 1024), g = g2(c);
    var grd = g.createRadialGradient(380, 320, 60, 512, 512, 720);
    grd.addColorStop(0, "#FFFFFF"); grd.addColorStop(0.7, "#F7FAFD"); grd.addColorStop(1, "#E1EAF4");
    g.fillStyle = grd; g.fillRect(0, 0, 1024, 1024);
    g.strokeStyle = "#BE9748"; g.lineWidth = 9;
    g.beginPath(); g.arc(512, 512, 492, 0, Math.PI * 2); g.stroke();
    g.strokeStyle = "rgba(1,56,149,.16)"; g.lineWidth = 3;
    g.beginPath(); g.arc(512, 512, 458, 0, Math.PI * 2); g.stroke();
    g.fillStyle = "#013895"; g.textAlign = "center"; g.textBaseline = "middle";
    g.font = "700 66px " + FONT;
    g.fillText("内蒙古兰格格乳业", 512, 268);
    g.font = "500 30px " + FONT; g.fillStyle = "#697A8D";
    g.fillText("LAN GE GE  ·  TRACEABILITY", 512, 332);
    g.strokeStyle = "rgba(190,151,72,.85)"; g.lineWidth = 5;
    g.beginPath(); g.moveTo(392, 388); g.lineTo(632, 388); g.stroke();
    g.strokeStyle = "rgba(1,56,149,.35)"; g.lineWidth = 4;
    g.setLineDash([16, 14]);
    rr(g, 246, 428, 532, 532, 26); g.stroke();
    g.setLineDash([]);
    g.fillStyle = "rgba(1,56,149,.4)"; g.font = "500 34px " + FONT;
    g.fillText("赋码区", 512, 700);
    g.fillStyle = "#BE9748"; g.font = "700 58px " + FONT;
    g.fillText("扫码领取红包", 512, 852);
    g.fillStyle = "#7C8B9C"; g.font = "400 28px " + FONT;
    g.fillText("揭盖扫码 · 100% 中奖", 512, 912);
    T.capTop = tex(c);
    return T.capTop;
  }
  function texKnurl() {
    if (T.knurl) return T.knurl;
    var hc = cvs(1024, 128), g = g2(hc);
    g.fillStyle = "#808080"; g.fillRect(0, 0, 1024, 128);
    for (var i = 0; i < 96; i++) {
      var x = i * (1024 / 96);
      var lg = g.createLinearGradient(x, 0, x + 1024 / 96, 0);
      lg.addColorStop(0, "#2A2A2A"); lg.addColorStop(0.45, "#F2F2F2");
      lg.addColorStop(0.55, "#F2F2F2"); lg.addColorStop(1, "#2A2A2A");
      g.fillStyle = lg; g.fillRect(x, 0, 1024 / 96 + 1, 128);
    }
    var t = normalFromHeight(hc, 2.2);
    t.repeat.set(1, 1);
    T.knurl = t;
    return T.knurl;
  }
  function texCarton(side) {
    var key = "carton" + side;
    if (T[key]) return T[key];
    var c = cvs(512, 512), g = g2(c), R = rnd(31 + side * 977);
    g.fillStyle = "#C9A075"; g.fillRect(0, 0, 512, 512);
    for (var i = 0; i < 2600; i++) {
      g.fillStyle = "rgba(" + (140 + R() * 60 | 0) + "," + (105 + R() * 45 | 0) + "," + (65 + R() * 40 | 0) + "," + (0.05 + R() * 0.13) + ")";
      g.fillRect(R() * 512, R() * 512, 2 + R() * 16, 1 + R() * 2.4);
    }
    g.strokeStyle = "rgba(120,86,52,.35)"; g.lineWidth = 2;
    for (var v = 0; v < 512; v += 6) {
      g.globalAlpha = 0.05 + (v % 18 === 0 ? 0.06 : 0); g.beginPath(); g.moveTo(v, 0); g.lineTo(v, 512); g.stroke();
    }
    g.globalAlpha = 1;
    if (side === 0) {
      g.fillStyle = "rgba(255,255,255,.94)"; rr(g, 96, 110, 320, 320, 16); g.fill();
      drawQR(g, 126, 140, 260, { seed: 3311 + side });
      g.fillStyle = "#013895"; g.font = "700 34px " + FONT; g.textAlign = "center";
      g.fillText("追溯码", 256, 476);
      g.fillStyle = "#3A2A1A"; g.font = "400 20px " + FONT;
      g.fillText("6901234 567890", 256, 60);
    } else if (side === 1) {
      g.fillStyle = "#013895"; g.fillRect(0, 96, 512, 118);
      g.fillStyle = "#FFFFFF"; g.font = "700 44px " + FONT; g.textAlign = "center";
      g.fillText("兰格格乳业", 256, 172);
      g.fillStyle = "#E8C27A"; g.fillRect(0, 208, 512, 8);
      g.fillStyle = "rgba(255,255,255,.9)"; g.font = "400 24px " + FONT;
      g.fillText("内蒙古兰格格乳业有限公司", 256, 300);
      g.fillStyle = "rgba(60,40,20,.55)"; g.font = "400 20px " + FONT;
      g.fillText("净含量 200mL  × 24 盒", 256, 400);
    } else {
      g.fillStyle = "rgba(0,0,0,.055)"; g.fillRect(0, 250, 512, 12);
      g.fillStyle = "rgba(255,255,255,.55)"; g.font = "400 22px " + FONT; g.textAlign = "center";
      g.fillText("↑ 此面向上", 256, 210);
      g.font = "400 18px " + FONT;
      g.fillText("防潮 · 防晒 · 轻放", 256, 330);
    }
    T[key] = tex(c);
    return T[key];
  }
  function texWood() {
    if (T.wood) return T.wood;
    var c = cvs(512, 512), g = g2(c), R = rnd(99);
    g.fillStyle = "#B98B57"; g.fillRect(0, 0, 512, 512);
    for (var i = 0; i < 90; i++) {
      g.strokeStyle = "rgba(" + (110 + R() * 40 | 0) + "," + (75 + R() * 30 | 0) + "," + (40 + R() * 25 | 0) + "," + (0.1 + R() * 0.2) + ")";
      g.lineWidth = 1 + R() * 3;
      g.beginPath();
      var y0 = R() * 512;
      g.moveTo(0, y0);
      for (var x = 0; x <= 512; x += 32) g.lineTo(x, y0 + Math.sin(x * 0.03 + i) * 6);
      g.stroke();
    }
    T.wood = tex(c);
    return T.wood;
  }
  function texTruckSide() {
    if (T.truckSide) return T.truckSide;
    var c = cvs(1024, 448), g = g2(c);
    g.fillStyle = "#FFFFFF"; g.fillRect(0, 0, 1024, 448);
    g.fillStyle = "#EEF3F9"; g.fillRect(0, 0, 1024, 448);
    var grd = g.createLinearGradient(0, 0, 0, 448);
    grd.addColorStop(0, "#FFFFFF"); grd.addColorStop(0.55, "#F4F8FC"); grd.addColorStop(1, "#E4EBF3");
    g.fillStyle = grd; g.fillRect(0, 0, 1024, 448);
    g.strokeStyle = "rgba(1,56,149,.10)"; g.lineWidth = 3;
    for (var x = 40; x < 1024; x += 68) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 448); g.stroke(); }
    g.beginPath(); g.moveTo(240, 0); g.lineTo(240, 448); g.stroke();
    g.beginPath(); g.moveTo(0, 150); g.lineTo(1024, 150); g.stroke();
    g.fillStyle = "#013895"; g.fillRect(264, 96, 700, 92);
    g.fillStyle = "#FFFFFF"; g.font = "700 54px " + FONT; g.textAlign = "left"; g.textBaseline = "middle";
    g.fillText("兰格格乳业", 292, 144);
    g.fillStyle = "#BE9748"; g.fillRect(264, 196, 700, 7);
    g.fillStyle = "#3C5064"; g.font = "400 30px " + FONT;
    g.fillText("一物一码 · 全程可追溯", 292, 258);
    drawQR(g, 800, 232, 176, { seed: 5512 });
    g.fillStyle = "#7C8B9C"; g.font = "400 22px " + FONT;
    g.fillText("冷链运输 · 全程温控", 292, 330);
    T.truckSide = tex(c);
    return T.truckSide;
  }
  function texPhoneUI() {
    if (T.phoneUI) return T.phoneUI;
    var c = cvs(640, 1280), g = g2(c);
    var grd = g.createLinearGradient(0, 0, 0, 1280);
    grd.addColorStop(0, "#01307E"); grd.addColorStop(0.42, "#0148A6"); grd.addColorStop(1, "#F4F7FB");
    g.fillStyle = grd; g.fillRect(0, 0, 640, 1280);
    g.fillStyle = "#FFFFFF"; g.textAlign = "center"; g.textBaseline = "middle";
    g.font = "700 40px " + FONT; g.fillText("扫码成功", 320, 190);
    g.font = "400 24px " + FONT; g.fillStyle = "rgba(255,255,255,.78)";
    g.fillText("瓶盖内码已核验 · 正品", 320, 246);
    g.strokeStyle = "rgba(255,255,255,.85)"; g.lineWidth = 6;
    rr(g, 150, 300, 340, 340, 26); g.stroke();
    g.fillStyle = "rgba(255,255,255,.12)"; rr(g, 150, 300, 340, 340, 26); g.fill();
    g.fillStyle = "rgba(255,255,255,.55)";
    for (var i = 0; i < 4; i++) { var w = 210 - i * 34; g.fillRect(320 - w / 2, 380 + i * 46, w, 16); }
    g.fillStyle = "#FFFFFF"; rr(g, 60, 700, 520, 470, 34); g.fill();
    g.fillStyle = "#BE9748"; g.beginPath(); g.arc(320, 800, 56, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#FFFFFF"; g.font = "700 46px " + FONT; g.fillText("¥", 320, 802);
    g.fillStyle = "#013895"; g.font = "700 40px " + FONT; g.fillText("恭喜获得红包", 320, 906);
    g.fillStyle = "#BE9748"; g.font = "700 76px " + FONT; g.fillText("5.00", 320, 990);
    g.fillStyle = "#8A99A8"; g.font = "400 26px " + FONT; g.fillText("元 · 已存入零钱", 320, 1054);
    var bg = g.createLinearGradient(80, 1120, 560, 1120);
    bg.addColorStop(0, "#0A4BA8"); bg.addColorStop(1, "#013895");
    g.fillStyle = bg; rr(g, 80, 1100, 480, 96, 48); g.fill();
    g.fillStyle = "#FFFFFF"; g.font = "700 36px " + FONT; g.fillText("立即领取", 320, 1150);
    T.phoneUI = tex(c);
    return T.phoneUI;
  }
  function texDash() {
    if (T.dash) return T.dash;
    var c = cvs(1400, 900), g = g2(c);
    g.fillStyle = "#0B2340"; g.fillRect(0, 0, 1400, 900);
    var grd = g.createLinearGradient(0, 0, 1400, 900);
    grd.addColorStop(0, "rgba(0,71,157,.55)"); grd.addColorStop(1, "rgba(1,24,58,.9)");
    g.fillStyle = grd; g.fillRect(0, 0, 1400, 900);
    g.fillStyle = "rgba(255,255,255,.06)"; g.fillRect(0, 0, 230, 900);
    for (var i = 0; i < 6; i++) {
      g.fillStyle = "rgba(255,255,255," + (i === 0 ? 0.9 : 0.32) + ")";
      rr(g, 34, 60 + i * 74, 162, 14, 7); g.fill();
    }
    g.fillStyle = "rgba(255,255,255,.92)"; g.font = "700 40px " + FONT; g.textAlign = "left"; g.textBaseline = "middle";
    g.fillText("促销活动看板", 270, 76);
    var cards = [["进行中", "23"], ["参与门店", "1,864"], ["今日扫码", "42,915"], ["核销率", "78.6%"]];
    for (var k = 0; k < cards.length; k++) {
      var x = 270 + k * 280;
      g.fillStyle = "rgba(255,255,255,.075)"; rr(g, x, 130, 250, 150, 18); g.fill();
      g.strokeStyle = "rgba(160,200,255,.22)"; g.lineWidth = 2; rr(g, x, 130, 250, 150, 18); g.stroke();
      g.fillStyle = "rgba(190,215,245,.68)"; g.font = "400 24px " + FONT;
      g.fillText(cards[k][0], x + 22, 172);
      g.fillStyle = k === 1 ? "#E8C27A" : "#FFFFFF"; g.font = "700 54px " + FONT;
      g.fillText(cards[k][1], x + 22, 232);
    }
    g.fillStyle = "rgba(255,255,255,.075)"; rr(g, 270, 320, 700, 520, 18); g.fill();
    g.strokeStyle = "rgba(255,255,255,.10)"; g.lineWidth = 1.5;
    for (var gy = 380; gy <= 800; gy += 84) { g.beginPath(); g.moveTo(300, gy); g.lineTo(940, gy); g.stroke(); }
    g.strokeStyle = "rgba(120,180,255,.55)"; g.lineWidth = 3;
    g.beginPath();
    var pts = [0.42, 0.5, 0.38, 0.62, 0.55, 0.74, 0.68, 0.86];
    for (var p = 0; p < pts.length; p++) {
      var px = 320 + p * 84, py = 800 - pts[p] * 420;
      p === 0 ? g.moveTo(px, py) : g.lineTo(px, py);
    }
    g.stroke();
    var bars = [0.34, 0.46, 0.4, 0.58, 0.66, 0.72, 0.84, 0.9];
    for (var b = 0; b < bars.length; b++) {
      var bx = 320 + b * 84, bh = bars[b] * 400;
      var bgr = g.createLinearGradient(0, 800 - bh, 0, 800);
      bgr.addColorStop(0, b === 7 ? "#E8C27A" : "#3E93E8"); bgr.addColorStop(1, "rgba(62,147,232,.12)");
      g.fillStyle = bgr;
      rr(g, bx - 16, 800 - bh, 34, bh, 8); g.fill();
    }
    g.fillStyle = "rgba(255,255,255,.075)"; rr(g, 1000, 320, 340, 520, 18); g.fill();
    g.fillStyle = "rgba(255,255,255,.9)"; g.font = "700 30px " + FONT;
    g.fillText("活动类型", 1030, 372);
    var types = [["满赠", 0.72], ["抽奖", 0.55], ["积分", 0.4], ["券包", 0.63]];
    for (var t2 = 0; t2 < types.length; t2++) {
      var ty = 430 + t2 * 92;
      g.fillStyle = "rgba(190,215,245,.7)"; g.font = "400 24px " + FONT;
      g.fillText(types[t2][0], 1030, ty);
      g.fillStyle = "rgba(255,255,255,.12)"; rr(g, 1030, ty + 20, 280, 16, 8); g.fill();
      var w2 = 280 * types[t2][1];
      var lg2 = g.createLinearGradient(1030, 0, 1030 + w2, 0);
      lg2.addColorStop(0, "#BE9748"); lg2.addColorStop(1, "#E8C27A");
      g.fillStyle = lg2; rr(g, 1030, ty + 20, Math.max(18, w2), 16, 8); g.fill();
    }
    T.dash = tex(c);
    return T.dash;
  }
  function texSign() {
    if (T.sign) return T.sign;
    var c = cvs(1024, 256), g = g2(c);
    var grd = g.createLinearGradient(0, 0, 1024, 256);
    grd.addColorStop(0, "#012F7C"); grd.addColorStop(1, "#01449C");
    g.fillStyle = grd; g.fillRect(0, 0, 1024, 256);
    g.strokeStyle = "rgba(232,194,122,.85)"; g.lineWidth = 5; rr(g, 14, 14, 996, 228, 12); g.stroke();
    g.fillStyle = "#FFFFFF"; g.font = "700 88px " + FONT_SERIF; g.textAlign = "left"; g.textBaseline = "middle";
    g.fillText("兰格格", 74, 132);
    g.fillStyle = "#E8C27A"; g.font = "400 40px " + FONT;
    g.fillText("鲜奶吧", 372, 140);
    g.fillStyle = "rgba(255,255,255,.72)"; g.font = "400 26px " + FONT;
    g.fillText("扫码有礼", 606, 92);
    drawQR(g, 838, 54, 150, { seed: 8811 });
    T.sign = tex(c);
    return T.sign;
  }
  function texInterior() {
    if (T.interior) return T.interior;
    var c = cvs(512, 384), g = g2(c);
    var grd = g.createLinearGradient(0, 0, 0, 384);
    grd.addColorStop(0, "#F6E9CF"); grd.addColorStop(0.5, "#EFD9B4"); grd.addColorStop(1, "#E2C79A");
    g.fillStyle = grd; g.fillRect(0, 0, 512, 384);
    g.fillStyle = "rgba(255,255,255,.75)";
    for (var s = 0; s < 3; s++) g.fillRect(40 + s * 150, 190, 110, 14);
    for (var b = 0; b < 9; b++) {
      g.fillStyle = ["#FFFFFF", "#E8C27A", "#CFE0F2"][b % 3];
      rr(g, 52 + (b % 3) * 150, 120 + Math.floor(b / 3) * 40, 34, 58, 8); g.fill();
      g.fillStyle = "rgba(255,255,255,.7)"; rr(g, 96 + (b % 3) * 150, 118 + Math.floor(b / 3) * 40, 26, 42, 6); g.fill();
    }
    var lg = g.createRadialGradient(256, 90, 20, 256, 90, 320);
    lg.addColorStop(0, "rgba(255,255,255,.95)"); lg.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = lg; g.fillRect(0, 0, 512, 384);
    T.interior = tex(c);
    return T.interior;
  }
  function texCard(title, sub, accent) {
    var c = cvs(768, 320), g = g2(c);
    g.fillStyle = "#FFFFFF"; rr(g, 0, 0, 768, 320, 26); g.fill();
    g.strokeStyle = "rgba(190,151,72,.55)"; g.lineWidth = 4; rr(g, 6, 6, 756, 308, 22); g.stroke();
    g.fillStyle = accent; g.fillRect(0, 0, 12, 320);
    g.fillStyle = "#013895"; g.font = "700 62px " + FONT; g.textAlign = "left"; g.textBaseline = "middle";
    g.fillText(title, 56, 122);
    g.fillStyle = "#697A8D"; g.font = "400 32px " + FONT;
    g.fillText(sub, 56, 208);
    g.fillStyle = "rgba(190,151,72,.18)"; rr(g, 560, 90, 150, 150, 20); g.fill();
    g.fillStyle = "#BE9748"; g.font = "700 72px " + FONT; g.textAlign = "center";
    g.fillText("券", 635, 168);
    return tex(c);
  }
  function texFloor() {
    if (T.floor) return T.floor;
    var c = cvs(512, 512), g = g2(c);
    var grd = g.createRadialGradient(256, 256, 30, 256, 256, 256);
    grd.addColorStop(0, "rgba(255,253,247,0.96)");
    grd.addColorStop(0.6, "rgba(252,247,238,0.55)");
    grd.addColorStop(1, "rgba(250,244,234,0)");
    g.fillStyle = grd; g.fillRect(0, 0, 512, 512);
    T.floor = tex(c);
    return T.floor;
  }
  function texChip(text) {
    var c = cvs(512, 128), g = g2(c);
    g.fillStyle = "rgba(255,255,255,.96)"; rr(g, 4, 4, 504, 120, 60); g.fill();
    g.strokeStyle = "rgba(190,151,72,.85)"; g.lineWidth = 4; rr(g, 4, 4, 504, 120, 60); g.stroke();
    g.fillStyle = "#013895"; g.font = "700 54px " + FONT; g.textAlign = "center"; g.textBaseline = "middle";
    g.fillText(text, 256, 68);
    return tex(c);
  }

  /* ========== 2. 几何工具 ========== */
  function roundedRectShape(w, h, r) {
    r = Math.min(r, w / 2 - 0.0001, h / 2 - 0.0001);
    var s = new THREE.Shape();
    var x = -w / 2, y = -h / 2;
    s.moveTo(x + r, y);
    s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r);
    s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r);
    s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
    return s;
  }
  function roundedBox(w, h, d, r, bev) {
    r = Math.min(r, Math.min(w, h) / 2 - 0.002);
    bev = bev === undefined ? Math.min(0.01, r * 0.55) : bev;
    var shape = roundedRectShape(w - 2 * bev, h - 2 * bev, Math.max(0.002, r - bev));
    var geo = new THREE.ExtrudeGeometry(shape, {
      depth: Math.max(0.004, d - 2 * bev),
      bevelEnabled: bev > 0.0005,
      bevelThickness: bev, bevelSize: bev, bevelSegments: 2,
      curveSegments: 8, steps: 1
    });
    geo.center();
    geo.computeVertexNormals();
    return geo;
  }

  /* ========== 3. 材质 ========== */
  function M(opt) { return new THREE.MeshPhysicalMaterial(opt); }
  function plastic(color, rough) {
    return M({ color: color, roughness: rough === undefined ? 0.34 : rough, metalness: 0.0, clearcoat: 0.85, clearcoatRoughness: 0.18, envMapIntensity: 1.15 });
  }
  function metal(color, rough) {
    return M({ color: color, roughness: rough === undefined ? 0.28 : rough, metalness: 1.0, envMapIntensity: 1.3 });
  }
  function soft(color, rough) {
    return M({ color: color, roughness: rough === undefined ? 0.72 : rough, metalness: 0.0, envMapIntensity: 0.75 });
  }
  function glassMat() {
    return M({ color: 0xCFE2F3, roughness: 0.06, metalness: 0.0, transparent: true, opacity: 0.12, envMapIntensity: 1.1, clearcoat: 1, clearcoatRoughness: 0.03, side: THREE.DoubleSide, depthWrite: false });
  }

  /* ========== 4. 部件 ========== */
  function makeCap(r, h) {
    var g = new THREE.Group();
    var pts = [
      new THREE.Vector2(0.0001, 0.004),
      new THREE.Vector2(r * 0.86, 0.0),
      new THREE.Vector2(r * 0.965, 0.022),
      new THREE.Vector2(r * 0.995, 0.06),
      new THREE.Vector2(r * 1.0, 0.12),
      new THREE.Vector2(r * 0.995, h * 0.9),
      new THREE.Vector2(r * 0.975, h * 0.968),
      new THREE.Vector2(r * 0.9, h),
      new THREE.Vector2(r * 0.2, h + 0.001),
      new THREE.Vector2(0.0001, h + 0.001)
    ];
    var capGeo = new THREE.LatheGeometry(pts, 288);
    (function knurl(geo, rad, hgt, teeth) {
      var pos = geo.attributes.position;
      for (var i = 0; i < pos.count; i++) {
        var x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
        var ang = Math.atan2(z, x);
        var rr0 = Math.sqrt(x * x + z * z);
        if (rr0 < 0.001) continue;
        var inBand = y > 0.05 && y < hgt * 0.9;
        if (!inBand) continue;
        var k = 1 + Math.cos(ang * teeth) * 0.012;
        pos.setX(i, x * k); pos.setZ(i, z * k);
      }
      geo.computeVertexNormals();
    })(capGeo, r, h, 96);
    var body = new THREE.Mesh(capGeo, plastic(0x0B3F94, 0.22));
    body.material.normalMap = texKnurl();
    body.material.normalScale = new THREE.Vector2(1.0, 0.42);
    body.material.clearcoat = 1.0;
    body.material.clearcoatRoughness = 0.1;
    body.castShadow = true; body.receiveShadow = true;
    g.add(body);

    var top = new THREE.Mesh(new THREE.CircleGeometry(r * 0.905, 128), M({ map: texCapTop(), roughness: 0.38, metalness: 0.02, envMapIntensity: 0.7, clearcoat: 0.55, clearcoatRoughness: 0.22 }));
    top.rotation.x = -Math.PI / 2;
    top.position.y = h + 0.0022;
    top.receiveShadow = true;
    g.add(top);
    g.userData.top = top;

    var inner = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.78, r * 0.78, 0.02, 96, 1, true), M({ color: 0x08306E, roughness: 0.6, metalness: 0.05, side: THREE.DoubleSide }));
    inner.position.y = 0.02;
    g.add(inner);
    return g;
  }

  function makePedestal(r, h, color) {
    var g = new THREE.Group();
    var body = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 0.985, h, 128, 1, false), soft(color || 0xFFFFFF, 0.62));
    body.position.y = h / 2;
    body.castShadow = true; body.receiveShadow = true;
    g.add(body);
    var lip = new THREE.Mesh(new THREE.TorusGeometry(r * 0.99, 0.022, 16, 128), soft(0xE9F0F8, 0.5));
    lip.rotation.x = Math.PI / 2;
    lip.position.y = h;
    lip.castShadow = true;
    g.add(lip);
    return g;
  }

  function makeCarton(size, seed) {
    var g = new THREE.Group();
    var body = new THREE.Mesh(roundedBox(size, size * 0.86, size * 0.9, size * 0.05, size * 0.012),
      M({ map: texCarton(2), roughness: 0.86, metalness: 0.0, envMapIntensity: 0.55 }));
    body.castShadow = true; body.receiveShadow = true;
    g.add(body);
    var face = new THREE.Mesh(new THREE.PlaneGeometry(size * 0.92, size * 0.79),
      M({ map: texCarton(0), roughness: 0.82, metalness: 0.0, envMapIntensity: 0.5 }));
    face.position.set(0, 0, size * 0.9 / 2 + 0.0012);
    g.add(face);
    var face2 = new THREE.Mesh(new THREE.PlaneGeometry(size * 0.78, size * 0.73),
      M({ map: texCarton(1), roughness: 0.82, metalness: 0.0, envMapIntensity: 0.5 }));
    face2.rotation.y = -Math.PI / 2;
    face2.position.set(-size / 2 - 0.0012, 0, 0);
    g.add(face2);
    var seamM = M({ color: 0xB08E63, roughness: 0.85, metalness: 0.0 });
    var seam = new THREE.Mesh(new THREE.BoxGeometry(size * 0.99, 0.008, 0.012), seamM);
    seam.position.set(0, size * 0.43, 0); g.add(seam);
    var seam2 = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.008, size * 0.91), seamM);
    seam2.position.set(0, size * 0.43, 0); g.add(seam2);
    for (var ci = 0; ci < 4; ci++) {
      var corner = new THREE.Mesh(roundedBox(0.03, size * 0.5, 0.03, 0.008, 0.003), M({ color: 0xDCC49B, roughness: 0.8 }));
      corner.position.set((ci % 2 ? 1 : -1) * size * 0.485, 0, (ci < 2 ? 1 : -1) * size * 0.435);
      g.add(corner);
    }
    var tape = new THREE.Mesh(new THREE.PlaneGeometry(size * 0.12, size * 0.9),
      M({ color: 0xF3E7CE, roughness: 0.55, transparent: true, opacity: 0.9, metalness: 0.0 }));
    tape.position.set(0, 0, size * 0.45 + 0.0016);
    g.add(tape);
    return g;
  }

  function makePallet() {
    var g = new THREE.Group();
    var wm = M({ map: texWood(), roughness: 0.82, metalness: 0.0, envMapIntensity: 0.5 });
    for (var i = 0; i < 5; i++) {
      var s = new THREE.Mesh(roundedBox(1.3, 0.045, 0.16, 0.012, 0.006), wm);
      s.position.set(0, 0.145, -0.52 + i * 0.26);
      s.castShadow = true; s.receiveShadow = true;
      g.add(s);
    }
    for (var b = 0; b < 3; b++) {
      var blk = new THREE.Mesh(roundedBox(0.14, 0.1, 1.3, 0.012, 0.005), wm);
      blk.position.set(-0.55 + b * 0.55, 0.07, 0);
      blk.castShadow = true; blk.receiveShadow = true;
      g.add(blk);
    }
    var base = new THREE.Mesh(roundedBox(1.32, 0.03, 1.32, 0.01, 0.005), wm);
    base.position.y = 0.015; base.receiveShadow = true;
    g.add(base);
    return g;
  }

  function makeWheel(r, w) {
    var g = new THREE.Group();
    var tire = new THREE.Mesh(new THREE.TorusGeometry(r * 0.78, r * 0.24, 20, 48), M({ color: 0x1B1F26, roughness: 0.92, metalness: 0.0, envMapIntensity: 0.4 }));
    tire.castShadow = true;
    g.add(tire);
    var side = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.62, r * 0.62, w, 40), M({ color: 0x23262C, roughness: 0.95, metalness: 0.0 }));
    side.rotation.x = Math.PI / 2;
    g.add(side);
    var rim = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.46, r * 0.46, w * 1.06, 40), metal(0xB9C2CC, 0.34));
    rim.rotation.x = Math.PI / 2;
    rim.castShadow = true;
    g.add(rim);
    var hub = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.16, r * 0.16, w * 1.15, 24), metal(0x8F9AA6, 0.4));
    hub.rotation.x = Math.PI / 2;
    g.add(hub);
    for (var i = 0; i < 5; i++) {
      var spoke = new THREE.Mesh(new THREE.BoxGeometry(r * 0.34, r * 0.1, w * 0.5), metal(0xE2E8EE, 0.3));
      spoke.position.set(Math.cos(i / 5 * Math.PI * 2) * r * 0.3, Math.sin(i / 5 * Math.PI * 2) * r * 0.3, 0);
      spoke.rotation.z = i / 5 * Math.PI * 2;
      g.add(spoke);
    }
    return g;
  }

  function makeTruck() {
    var g = new THREE.Group();
    var white = M({ color: 0xFFFFFF, roughness: 0.26, metalness: 0.05, clearcoat: 0.85, clearcoatRoughness: 0.14, envMapIntensity: 1.05 });
    var white2 = M({ color: 0xF7FAFD, roughness: 0.32, metalness: 0.04, clearcoat: 0.7, clearcoatRoughness: 0.2, envMapIntensity: 1.0 });

    // 货箱
    var cargo = new THREE.Mesh(roundedBox(3.05, 1.55, 1.9, 0.06, 0.02), white2);
    cargo.position.set(0.72, 1.36, 0);
    cargo.castShadow = true; cargo.receiveShadow = true;
    g.add(cargo);
    var roofPlate = new THREE.Mesh(roundedBox(3.08, 0.05, 1.94, 0.02, 0.008), M({ color: 0xEDF3F9, roughness: 0.45, metalness: 0.15 }));
    roofPlate.position.set(0.72, 2.145, 0);
    roofPlate.castShadow = true;
    g.add(roofPlate);
    var skirt = new THREE.Mesh(roundedBox(3.05, 0.13, 1.9, 0.02, 0.008), M({ color: 0x013895, roughness: 0.42, metalness: 0.1 }));
    skirt.position.set(0.72, 0.63, 0);
    g.add(skirt);

    // 货箱侧面图形
    [1, -1].forEach(function (sd) {
      var panel = new THREE.Mesh(new THREE.PlaneGeometry(2.86, 1.2), M({ map: texTruckSide(), roughness: 0.3, metalness: 0.05, clearcoat: 0.65, envMapIntensity: 1.0 }));
      panel.position.set(0.72, 1.42, sd * 0.954);
      if (sd < 0) panel.rotation.y = Math.PI;
      g.add(panel);
      for (var k = 0; k < 2; k++) {
        var seam = new THREE.Mesh(new THREE.BoxGeometry(0.012, 1.5, 0.006), M({ color: 0xC2CEDA, roughness: 0.5, metalness: 0.35 }));
        seam.position.set(0.72 + (k === 0 ? -1.0 : 1.0), 1.4, sd * 0.957);
        g.add(seam);
      }
    });

    // 驾驶室
    var cab = new THREE.Mesh(roundedBox(1.42, 1.46, 1.86, 0.12, 0.03), white);
    cab.position.set(-1.7, 1.28, 0);
    cab.castShadow = true; cab.receiveShadow = true;
    g.add(cab);
    var deflector = new THREE.Mesh(roundedBox(1.05, 0.26, 1.74, 0.08, 0.02), white);
    deflector.position.set(-1.82, 2.09, 0);
    deflector.rotation.z = 0.1;
    deflector.castShadow = true;
    g.add(deflector);

    // 挡风玻璃
    var wind = new THREE.Mesh(roundedBox(0.72, 0.05, 1.64, 0.02, 0.006), glassMat());
    wind.position.set(-2.19, 1.66, 0);
    wind.rotation.z = Math.atan2(0.62, 0.22);
    g.add(wind);
    var windFrame = new THREE.Mesh(roundedBox(0.8, 0.035, 1.7, 0.02, 0.006), M({ color: 0x2C3A4A, roughness: 0.5, metalness: 0.5 }));
    windFrame.position.set(-2.175, 1.6, 0);
    windFrame.rotation.z = Math.atan2(0.62, 0.22);
    g.add(windFrame);

    // 侧窗
    [1, -1].forEach(function (sd) {
      var frame = new THREE.Mesh(roundedBox(0.62, 0.46, 0.02, 0.03, 0.006), M({ color: 0x2C3A4A, roughness: 0.55, metalness: 0.45 }));
      frame.position.set(-1.82, 1.78, sd * 0.936);
      g.add(frame);
      var win = new THREE.Mesh(new THREE.PlaneGeometry(0.54, 0.38), glassMat());
      win.position.set(-1.82, 1.78, sd * 0.947);
      if (sd < 0) win.rotation.y = Math.PI;
      g.add(win);
      var doorLine = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.012, 0.006), M({ color: 0xC8D3DF, roughness: 0.5, metalness: 0.3 }));
      doorLine.position.set(-1.82, 1.44, sd * 0.933);
      g.add(doorLine);
      var handle = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.05, 0.03), metal(0xC9D2DC, 0.35));
      handle.position.set(-1.5, 1.5, sd * 0.94);
      g.add(handle);
      // 后视镜
      var arm = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.03, 0.26), metal(0x39434F, 0.4));
      arm.position.set(-1.1, 1.95, sd * 1.02);
      g.add(arm);
      var mir = new THREE.Mesh(roundedBox(0.1, 0.22, 0.06, 0.02, 0.008), M({ color: 0x2E3843, roughness: 0.45, metalness: 0.3 }));
      mir.position.set(-1.1, 1.93, sd * 1.16);
      g.add(mir);
      var glassM = new THREE.Mesh(new THREE.PlaneGeometry(0.08, 0.19), metal(0x9FB4C9, 0.08));
      glassM.position.set(-1.1, 1.93, sd * 1.195);
      if (sd < 0) glassM.rotation.y = Math.PI;
      g.add(glassM);
    });

    // 前脸
    var grille = new THREE.Mesh(roundedBox(0.06, 0.24, 1.18, 0.02, 0.006), M({ color: 0x2A3542, roughness: 0.55, metalness: 0.4 }));
    grille.position.set(-2.42, 1.02, 0);
    g.add(grille);
    for (var gb = 0; gb < 3; gb++) {
      var s2 = new THREE.Mesh(new THREE.BoxGeometry(0.01, 0.02, 1.14), metal(0xB9C4CE, 0.35));
      s2.position.set(-2.45, 0.96 + gb * 0.06, 0);
      g.add(s2);
    }
    var bumper = new THREE.Mesh(roundedBox(0.2, 0.26, 1.76, 0.05, 0.016), metal(0xCBD4DE, 0.4));
    bumper.position.set(-2.44, 0.68, 0);
    bumper.castShadow = true;
    g.add(bumper);
    [0.6, -0.6].forEach(function (zd) {
      var lamp = new THREE.Mesh(roundedBox(0.07, 0.15, 0.3, 0.02, 0.008), M({ color: 0xFFF8E6, emissive: 0xFFEDBE, emissiveIntensity: 2.6, roughness: 0.18 }));
      lamp.position.set(-2.43, 1.03, zd);
      g.add(lamp);
      var lampRing = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.014, 10, 24), metal(0xBFC9D4, 0.35));
      lampRing.position.set(-2.45, 1.03, zd);
      lampRing.rotation.y = Math.PI / 2;
      g.add(lampRing);
    });

    // 尾部双开门
    var doorM = M({ color: 0xF4F8FC, roughness: 0.36, metalness: 0.08, clearcoat: 0.6 });
    [0.46, -0.46].forEach(function (zd) {
      var dr = new THREE.Mesh(roundedBox(0.05, 1.42, 0.88, 0.015, 0.006), doorM);
      dr.position.set(2.27, 1.38, zd);
      dr.castShadow = true;
      g.add(dr);
      var dl = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.9, 0.012), M({ color: 0xC6D1DD, roughness: 0.55, metalness: 0.3 }));
      dl.position.set(2.3, 1.34, zd + 0.3);
      g.add(dl);
    });
    var hingeBar = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 1.44, 14), metal(0xB9C4CE, 0.4));
    hingeBar.position.set(2.305, 1.38, 0);
    g.add(hingeBar);
    var rearStep = new THREE.Mesh(roundedBox(0.26, 0.07, 1.3, 0.02, 0.008), M({ color: 0xC3CED9, roughness: 0.5, metalness: 0.5 }));
    rearStep.position.set(2.4, 0.52, 0);
    g.add(rearStep);

    // 底盘与车轮
    var chassis = new THREE.Mesh(roundedBox(4.25, 0.16, 1.2, 0.03, 0.01), M({ color: 0x2E3742, roughness: 0.78, metalness: 0.35 }));
    chassis.position.set(-0.1, 0.5, 0);
    g.add(chassis);
    [[1.55, 1], [1.55, -1], [-1.82, 1], [-1.82, -1]].forEach(function (w) {
      var wh = makeWheel(0.44, 0.26);
      wh.position.set(w[0], 0.44, w[1] * 0.84);
      g.add(wh);
      var arch = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.055, 12, 28, Math.PI), M({ color: 0xE8EEF5, roughness: 0.5, metalness: 0.12 }));
      arch.position.set(w[0], 0.44, w[1] * 0.905);
      arch.rotation.y = Math.PI / 2;
      g.add(arch);
      var well = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.3, 24, 1, false, 0, Math.PI), M({ color: 0x161B22, roughness: 0.95, metalness: 0.05 }));
      well.position.set(w[0], 0.44, w[1] * 0.75);
      well.rotation.x = Math.PI / 2;
      well.rotation.z = Math.PI;
      g.add(well);
    });

    g.userData.bedY = 0.6;
    return g;
  }

  function makePhone() {
    var g = new THREE.Group();
    var body = new THREE.Mesh(roundedBox(0.82, 1.64, 0.085, 0.1, 0.02), M({ color: 0x1C2430, roughness: 0.28, metalness: 0.55, envMapIntensity: 1.2 }));
    body.castShadow = true;
    g.add(body);
    var bezel = new THREE.Mesh(roundedBox(0.78, 1.6, 0.1, 0.09, 0.015), M({ color: 0x05080D, roughness: 0.16, metalness: 0.3 }));
    bezel.position.z = 0.004;
    g.add(bezel);
    var screen = new THREE.Mesh(new THREE.PlaneGeometry(0.72, 1.52), M({ map: texPhoneUI(), roughness: 0.24, metalness: 0.0, emissive: 0xFFFFFF, emissiveMap: texPhoneUI(), emissiveIntensity: 0.42, envMapIntensity: 0.6 }));
    screen.position.z = 0.056;
    g.add(screen);
    var notch = new THREE.Mesh(roundedBox(0.2, 0.045, 0.02, 0.02, 0.005), M({ color: 0x05080D, roughness: 0.3 }));
    notch.position.set(0, 0.72, 0.056);
    g.add(notch);
    var cam = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.014, 24), metal(0x3A424E, 0.25));
    cam.rotation.x = Math.PI / 2;
    cam.position.set(-0.22, 0.72, 0.062);
    g.add(cam);
    var btn = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.24, 0.03), metal(0x8C97A3, 0.35));
    btn.position.set(0.418, 0.2, 0);
    g.add(btn);
    g.userData.screen = screen;
    return g;
  }

  function makeLaptop() {
    var g = new THREE.Group();
    var alu = M({ color: 0xDDE4EC, roughness: 0.32, metalness: 0.75, envMapIntensity: 1.35 });
    var dark = M({ color: 0x20262E, roughness: 0.55, metalness: 0.2 });
    var base = new THREE.Mesh(roundedBox(2.0, 0.075, 1.34, 0.055, 0.012), alu);
    base.position.y = 0.038;
    base.castShadow = true; base.receiveShadow = true;
    g.add(base);
    var kb = new THREE.Mesh(new THREE.PlaneGeometry(1.72, 0.78), dark);
    kb.rotation.x = -Math.PI / 2;
    kb.position.set(0, 0.0765, -0.16);
    g.add(kb);
    for (var r = 0; r < 4; r++) {
      var row = new THREE.Mesh(new THREE.PlaneGeometry(1.62, 0.13), M({ color: 0x2A313A, roughness: 0.6 }));
      row.rotation.x = -Math.PI / 2;
      row.position.set(0, 0.0775, -0.44 + r * 0.19);
      g.add(row);
    }
    var tp = new THREE.Mesh(new THREE.PlaneGeometry(0.52, 0.32), M({ color: 0xBFC8D2, roughness: 0.3, metalness: 0.6 }));
    tp.rotation.x = -Math.PI / 2;
    tp.position.set(0, 0.0775, 0.42);
    g.add(tp);

    var lid = new THREE.Group();
    var lidBody = new THREE.Mesh(roundedBox(2.0, 1.28, 0.065, 0.05, 0.012), alu);
    lidBody.position.y = 0.64;
    lidBody.castShadow = true;
    lid.add(lidBody);
    var bezel = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 1.18), M({ color: 0x0B0F14, roughness: 0.45 }));
    bezel.position.set(0, 0.64, 0.034);
    lid.add(bezel);
    var scr = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 1.09), M({ map: texDash(), roughness: 0.22, metalness: 0.0, emissive: 0xFFFFFF, emissiveMap: texDash(), emissiveIntensity: 0.52, envMapIntensity: 0.5 }));
    scr.position.set(0, 0.64, 0.036);
    lid.add(scr);
    var logo = new THREE.Mesh(new THREE.CircleGeometry(0.05, 24), metal(0xC9A063, 0.32));
    logo.position.set(0, 0.66, -0.036);
    logo.rotation.y = Math.PI;
    lid.add(logo);
    lid.position.set(0, 0, -0.66);
    lid.rotation.x = -0.22;
    g.add(lid);
    var hinge = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 1.1, 20), metal(0x9AA5B1, 0.4));
    hinge.rotation.z = Math.PI / 2;
    hinge.position.set(0, 0.062, -0.64);
    g.add(hinge);
    g.userData.lid = lid;
    g.userData.screen = scr;
    return g;
  }

  function makeStore(scaleFactor, signTex) {
    var g = new THREE.Group();
    var wall = M({ color: 0xFBFDFF, roughness: 0.58, metalness: 0.02, envMapIntensity: 0.85 });
    var body = new THREE.Mesh(roundedBox(2.9, 1.72, 1.7, 0.05, 0.016), wall);
    body.position.y = 0.86;
    body.castShadow = true; body.receiveShadow = true;
    g.add(body);

    // 檐口
    var cornice = new THREE.Mesh(roundedBox(3.02, 0.1, 1.82, 0.03, 0.01), M({ color: 0xE7EEF6, roughness: 0.6, metalness: 0.06 }));
    cornice.position.y = 1.76;
    cornice.castShadow = true;
    g.add(cornice);
    var plinth = new THREE.Mesh(roundedBox(3.06, 0.12, 1.86, 0.03, 0.01), M({ color: 0xE2EAF3, roughness: 0.7, metalness: 0.05 }));
    plinth.position.y = 0.06;
    plinth.receiveShadow = true; plinth.castShadow = true;
    g.add(plinth);

    // 招牌
    var signBox = new THREE.Mesh(roundedBox(2.56, 0.66, 0.1, 0.02, 0.008), M({ color: 0x012F7C, roughness: 0.45, metalness: 0.12 }));
    signBox.position.set(0, 1.34, 0.82);
    signBox.castShadow = true;
    g.add(signBox);
    var signTexUsed = signTex || texSign();
    var sign = new THREE.Mesh(new THREE.PlaneGeometry(2.44, 0.6), M({ map: signTexUsed, roughness: 0.34, metalness: 0.1, envMapIntensity: 1.1, clearcoat: 0.5 }));
    sign.position.set(0, 1.34, 0.876);
    g.add(sign);

    // 灯带
    var strip = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.02, 0.02), M({ color: 0xFFF3D6, emissive: 0xFFE7B0, emissiveIntensity: 2.6, roughness: 0.3 }));
    strip.position.set(0, 0.995, 0.872);
    g.add(strip);

    // 橱窗
    var interior = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 0.86), M({ map: texInterior(), roughness: 0.62, emissive: 0xFFFFFF, emissiveMap: texInterior(), emissiveIntensity: 0.55 }));
    interior.position.set(0.6, 0.78, 0.855);
    g.add(interior);
    var glass = new THREE.Mesh(new THREE.PlaneGeometry(1.24, 0.9), glassMat());
    glass.position.set(0.6, 0.78, 0.866);
    g.add(glass);
    var frameM = M({ color: 0xE9F0F7, roughness: 0.38, metalness: 0.4, envMapIntensity: 1.2 });
    var fL = new THREE.Mesh(roundedBox(0.045, 0.98, 0.05, 0.012, 0.005), frameM); fL.position.set(-0.06, 0.78, 0.87); g.add(fL);
    var fR = new THREE.Mesh(roundedBox(0.045, 0.98, 0.05, 0.012, 0.005), frameM); fR.position.set(1.26, 0.78, 0.87); g.add(fR);
    var fT = new THREE.Mesh(roundedBox(1.34, 0.045, 0.05, 0.012, 0.005), frameM); fT.position.set(0.6, 1.27, 0.87); g.add(fT);
    var fB = new THREE.Mesh(roundedBox(1.34, 0.045, 0.05, 0.012, 0.005), frameM); fB.position.set(0.6, 0.29, 0.87); g.add(fB);
    var mull = new THREE.Mesh(roundedBox(0.03, 0.94, 0.04, 0.01, 0.004), frameM); mull.position.set(0.6, 0.78, 0.872); g.add(mull);

    // 门
    var door = new THREE.Mesh(roundedBox(0.62, 1.14, 0.08, 0.025, 0.008), M({ color: 0x0A4BA8, roughness: 0.32, metalness: 0.18, clearcoat: 0.7, envMapIntensity: 1.2 }));
    door.position.set(-0.84, 0.62, 0.855);
    door.castShadow = true;
    g.add(door);
    var doorGlass = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.5), glassMat());
    doorGlass.position.set(-0.84, 0.86, 0.9);
    g.add(doorGlass);
    var handle = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.22, 16), metal(0xC9A063, 0.3));
    handle.position.set(-0.58, 0.66, 0.905);
    g.add(handle);
    var step = new THREE.Mesh(roundedBox(0.94, 0.07, 0.36, 0.02, 0.008), M({ color: 0xD5DFEA, roughness: 0.62, metalness: 0.2 }));
    step.position.set(-0.84, 0.035, 0.96);
    step.receiveShadow = true;
    g.add(step);

    // 遮阳篷（条纹沿出挑方向）
    var awning = new THREE.Group();
    var slatA = M({ color: 0x0A4BA8, roughness: 0.5, metalness: 0.04, envMapIntensity: 0.85 });
    var slatB = M({ color: 0xF8FBFE, roughness: 0.55, metalness: 0.02, envMapIntensity: 0.85 });
    var NS = 9, sw = 3.0 / NS;
    for (var i = 0; i < NS; i++) {
      var slat = new THREE.Mesh(roundedBox(sw * 0.97, 0.045, 0.62, 0.012, 0.005), i % 2 ? slatB : slatA);
      slat.position.set(-1.5 + sw * (i + 0.5), 0, 0.32);
      slat.castShadow = true;
      awning.add(slat);
    }
    var valance = new THREE.Mesh(roundedBox(3.0, 0.16, 0.04, 0.01, 0.004), slatA);
    valance.position.set(0, -0.1, 0.0);
    awning.add(valance);
    var bar = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 3.05, 16), metal(0xB4C0CC, 0.42));
    bar.rotation.z = Math.PI / 2;
    bar.position.set(0, -0.06, 0);
    awning.add(bar);
    awning.position.set(0, 1.8, 0.92);
    awning.rotation.x = 0.2;
    g.add(awning);

    if (scaleFactor) g.scale.setScalar(scaleFactor);
    return g;
  }

  function makeGift(size, ribbon) {
    var g = new THREE.Group();
    var gold = M({ color: 0xC9A063, roughness: 0.3, metalness: 0.85, envMapIntensity: 1.4, clearcoat: 0.6, clearcoatRoughness: 0.2 });
    var box = new THREE.Mesh(roundedBox(size, size * 0.86, size, 0.02, 0.008), gold);
    box.castShadow = true; box.receiveShadow = true;
    g.add(box);
    if (ribbon !== false) {
      var rb = M({ color: 0xFFFFFF, roughness: 0.42, metalness: 0.1, envMapIntensity: 1.0, clearcoat: 0.4 });
      var r1 = new THREE.Mesh(roundedBox(size * 0.14, size * 0.88, size * 1.01, 0.006, 0.002), rb);
      g.add(r1);
      var r2 = new THREE.Mesh(roundedBox(size * 1.01, size * 0.88, size * 0.14, 0.006, 0.002), rb);
      g.add(r2);
      var bow = new THREE.Mesh(new THREE.TorusKnotGeometry(size * 0.13, size * 0.035, 64, 12, 2, 3), rb);
      bow.position.y = size * 0.47;
      bow.castShadow = true;
      g.add(bow);
    }
    return g;
  }

  function makeContactShadow(w, d, opacity) {
    if (!T.shadow) {
      var c = cvs(256, 256), g = g2(c);
      var grd = g.createRadialGradient(128, 128, 4, 128, 128, 126);
      grd.addColorStop(0, "rgba(58,44,28,0.42)");
      grd.addColorStop(0.42, "rgba(58,44,28,0.18)");
      grd.addColorStop(0.72, "rgba(58,44,28,0.05)");
      grd.addColorStop(1, "rgba(58,44,28,0)");
      g.fillStyle = grd; g.fillRect(0, 0, 256, 256);
      T.shadow = tex(c);
    }
    var m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshBasicMaterial({ map: T.shadow, transparent: true, opacity: opacity === undefined ? 0.7 : opacity, depthWrite: false }));
    m.rotation.x = -Math.PI / 2;
    m.position.y = 0.006;
    return m;
  }

  function makeBeam(width) {
    var m = M({ color: 0xE8C27A, roughness: 0.2, metalness: 0.9, envMapIntensity: 1.6, emissive: 0xC79A3E, emissiveIntensity: 0.55, transparent: true, opacity: 0.95 });
    return new THREE.Mesh(new THREE.CylinderGeometry(width || 0.009, width || 0.009, 1, 8, 1, false), m);
  }
  function aimBeam(mesh, a, b, prog) {
    var pr = Math.max(0.0001, Math.min(1, prog));
    var dir = new THREE.Vector3().subVectors(b, a);
    var len = dir.length() * pr;
    mesh.position.copy(a).addScaledVector(dir, 0.5 * pr);
    mesh.scale.set(1, len, 1);
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
  }

  function makeRod(len) {
    var m = M({ color: 0xBE9748, roughness: 0.24, metalness: 0.9, envMapIntensity: 1.5, emissive: 0x6A4E14, emissiveIntensity: 0.25 });
    var mesh = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, len, 12), m);
    mesh.castShadow = false;
    return mesh;
  }

  function makeScanRing(radius) {
    var g = new THREE.Group();
    var ring = new THREE.Mesh(new THREE.TorusGeometry(radius, 0.014, 12, 96), M({ color: 0xE8C27A, roughness: 0.18, metalness: 0.95, envMapIntensity: 1.8, emissive: 0xC79A3E, emissiveIntensity: 0.6, transparent: true, opacity: 0.95 }));
    ring.rotation.x = Math.PI / 2;
    g.add(ring);
    var disc = new THREE.Mesh(new THREE.CircleGeometry(radius, 64), M({ color: 0x9FD0FF, transparent: true, opacity: 0.16, roughness: 0.6, emissive: 0x4A9BE8, emissiveIntensity: 0.4, side: THREE.DoubleSide, depthWrite: false }));
    disc.rotation.x = -Math.PI / 2;
    g.add(disc);
    g.userData.ring = ring;
    g.userData.disc = disc;
    return g;
  }

  function makeSparkles(count, spread) {
    var geo = new THREE.BufferGeometry();
    var pos = new Float32Array(count * 3);
    var R = rnd(4242);
    for (var i = 0; i < count; i++) {
      pos[i * 3] = (R() - 0.5) * spread;
      pos[i * 3 + 1] = R() * spread * 0.55 + 0.1;
      pos[i * 3 + 2] = (R() - 0.5) * spread * 0.8;
    }
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    var m = new THREE.PointsMaterial({ color: 0xE8C27A, size: 0.026, transparent: true, opacity: 0.75, depthWrite: false, sizeAttenuation: true, blending: THREE.AdditiveBlending });
    return new THREE.Points(geo, m);
  }

  function makeChipSprite(text) {
    var t = texChip(text);
    var s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthWrite: false, depthTest: true }));
    s.scale.set(1.0, 0.25, 1);
    return s;
  }


  /* ---------- 新增贴图 ---------- */
  function texCanLabel() {
    if (T.canLabel) return T.canLabel;
    var c = cvs(1024, 512), g = g2(c);
    var grd = g.createLinearGradient(0, 0, 0, 512);
    grd.addColorStop(0, "#0B4FAE"); grd.addColorStop(0.5, "#013895"); grd.addColorStop(1, "#0B4FAE");
    g.fillStyle = grd; g.fillRect(0, 0, 1024, 512);
    g.fillStyle = "#FFFFFF"; g.font = "700 92px " + FONT_SERIF; g.textAlign = "center"; g.textBaseline = "middle";
    g.fillText("兰格格", 512, 150);
    g.fillStyle = "#E8C27A"; g.font = "500 30px " + FONT;
    g.fillText("L A N   G E   G E", 512, 218);
    drawQR(g, 442, 258, 140, { seed: 618, color: "#FFFFFF" });
    g.fillStyle = "rgba(255,255,255,.9)"; g.font = "400 24px " + FONT;
    g.fillText("拉环扫码 · 瓶瓶可查", 512, 452);
    T.canLabel = tex(c);
    return T.canLabel;
  }
  function texFactorySign() {
    if (T.facSign) return T.facSign;
    var c = cvs(1024, 256), g = g2(c);
    g.fillStyle = "#FFFFFF"; g.fillRect(0, 0, 1024, 256);
    g.fillStyle = "#013895"; g.fillRect(0, 0, 1024, 96);
    g.fillStyle = "#FFFFFF"; g.font = "700 54px " + FONT; g.textAlign = "center"; g.textBaseline = "middle";
    g.fillText("生 产 基 地 · 发 货 区", 512, 48);
    g.fillStyle = "#3C5064"; g.font = "400 34px " + FONT;
    g.fillText("瓶码 / 箱码 → 发货信息", 512, 168);
    g.fillStyle = "#BE9748"; g.fillRect(392, 214, 240, 6);
    T.facSign = tex(c);
    return T.facSign;
  }
  function texDistSign() {
    if (T.distSign) return T.distSign;
    var c = cvs(1024, 256), g = g2(c);
    var grd = g.createLinearGradient(0, 0, 1024, 0);
    grd.addColorStop(0, "#012F7C"); grd.addColorStop(1, "#01449C");
    g.fillStyle = grd; g.fillRect(0, 0, 1024, 256);
    g.fillStyle = "#FFFFFF"; g.font = "700 76px " + FONT_SERIF; g.textAlign = "left"; g.textBaseline = "middle";
    g.fillText("经销商", 68, 118);
    g.fillStyle = "#E8C27A"; g.font = "400 34px " + FONT;
    g.fillText("扫码签收 · 向下级发货", 72, 196);
    drawQR(g, 812, 52, 152, { seed: 4411 });
    T.distSign = tex(c);
    return T.distSign;
  }
  function texBarSign() {
    if (T.barSign) return T.barSign;
    var c = cvs(1024, 256), g = g2(c);
    g.fillStyle = "#12203A"; g.fillRect(0, 0, 1024, 256);
    g.fillStyle = "#E8C27A"; g.font = "700 96px " + FONT; g.textAlign = "left"; g.textBaseline = "middle";
    g.fillText("BAR", 74, 112);
    g.fillStyle = "#FFFFFF"; g.font = "400 40px " + FONT;
    g.fillText("现饮终端", 300, 118);
    g.fillStyle = "rgba(232,194,122,.75)"; g.font = "400 26px " + FONT;
    g.fillText("促销员 / 消费者 · 扫码抽奖", 76, 196);
    T.barSign = tex(c);
    return T.barSign;
  }
  function texShipDoc() {
    if (T.shipDoc) return T.shipDoc;
    var c = cvs(768, 512), g = g2(c);
    g.fillStyle = "#FFFFFF"; g.fillRect(0, 0, 768, 512);
    g.strokeStyle = "rgba(190,151,72,.7)"; g.lineWidth = 6; rr(g, 10, 10, 748, 492, 10); g.stroke();
    g.fillStyle = "#013895"; g.font = "700 42px " + FONT; g.textAlign = "left"; g.textBaseline = "middle";
    g.fillText("发 货 单", 46, 70);
    g.fillStyle = "#BE9748"; g.fillRect(46, 104, 220, 4);
    g.fillStyle = "#5A6A7B"; g.font = "400 26px " + FONT;
    var rows = ["发货单号   FH20261126001", "产品       兰格格 200mL", "瓶码 / 箱码 已关联", "数量       1 托 / 24 箱", "发往       经销商 · 华东仓"];
    for (var i = 0; i < rows.length; i++) g.fillText(rows[i], 46, 156 + i * 46);
    drawQR(g, 560, 150, 160, { seed: 9021 });
    g.fillStyle = "#8A99A8"; g.font = "400 22px " + FONT;
    g.fillText("签收即完成渠道入库", 46, 452);
    T.shipDoc = tex(c);
    return T.shipDoc;
  }
  function texRegCard() {
    if (T.regCard) return T.regCard;
    var c = cvs(768, 512), g = g2(c);
    g.fillStyle = "#FFFFFF"; g.fillRect(0, 0, 768, 512);
    g.strokeStyle = "rgba(190,151,72,.7)"; g.lineWidth = 6; rr(g, 10, 10, 748, 492, 10); g.stroke();
    g.fillStyle = "#013895"; g.font = "700 40px " + FONT; g.textAlign = "left"; g.textBaseline = "middle";
    g.fillText("促销员注册", 44, 66);
    g.fillStyle = "#BE9748"; g.fillRect(44, 98, 190, 4);
    var rows = ["① 填写手机号 / 门店信息", "② 提交注册申请", "③ 平台审核", "④ 审核生效 · 可扫码"];
    for (var i = 0; i < rows.length; i++) {
      g.fillStyle = i === 3 ? "#0A4BA8" : "#5A6A7B";
      g.font = (i === 3 ? "700 " : "400 ") + "30px " + FONT;
      g.fillText(rows[i], 44, 168 + i * 62);
      if (i < 3) {
        g.strokeStyle = "rgba(1,56,149,.35)"; g.lineWidth = 4;
        g.beginPath(); g.arc(700, 158 + i * 62, 15, 0, Math.PI * 2); g.stroke();
      } else {
        g.fillStyle = "#0A4BA8"; g.beginPath(); g.arc(700, 158 + i * 62, 17, 0, Math.PI * 2); g.fill();
        g.strokeStyle = "#FFFFFF"; g.lineWidth = 5; g.lineCap = "round";
        g.beginPath(); g.moveTo(691, 158 + i * 62); g.lineTo(698, 166 + i * 62); g.lineTo(710, 150 + i * 62); g.stroke();
      }
    }
    T.regCard = tex(c);
    return T.regCard;
  }

  function texDim(kind) {
    var key = "dim" + kind;
    if (T[key]) return T[key];
    var texts = ["产品维度", "区域维度", "销售通路", "用户分层"];
    var c = cvs(512, 128), g = g2(c);
    g.fillStyle = "#FFFFFF"; rr(g, 4, 4, 504, 120, 20); g.fill();
    g.strokeStyle = "rgba(1,56,149,.35)"; g.lineWidth = 3; rr(g, 4, 4, 504, 120, 20); g.stroke();
    g.fillStyle = "#BE9748"; g.beginPath(); g.arc(62, 64, 16, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#013895"; g.font = "700 44px " + FONT; g.textAlign = "left"; g.textBaseline = "middle";
    g.fillText(texts[kind], 96, 66);
    T[key] = tex(c);
    return T[key];
  }

  /* ---------- 新增部件 ---------- */
  function makeCan(r, h) {
    var g = new THREE.Group();
    var body = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 96, 1, true),
      M({ map: texCanLabel(), roughness: 0.26, metalness: 0.62, envMapIntensity: 1.25, clearcoat: 0.6, clearcoatRoughness: 0.18 }));
    body.position.y = h / 2;
    body.castShadow = true; body.receiveShadow = true;
    g.add(body);
    var topRim = new THREE.Mesh(new THREE.TorusGeometry(r * 0.99, r * 0.035, 14, 96), metal(0xD6DDE5, 0.28));
    topRim.rotation.x = Math.PI / 2; topRim.position.y = h;
    g.add(topRim);
    var top = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.96, r * 0.96, 0.014, 96), metal(0xE3E9EF, 0.22));
    top.position.y = h + 0.007;
    g.add(top);
    var botRim = new THREE.Mesh(new THREE.TorusGeometry(r * 0.99, r * 0.032, 14, 96), metal(0xC9D2DB, 0.3));
    botRim.rotation.x = Math.PI / 2; botRim.position.y = 0.006;
    g.add(botRim);
    var tab = new THREE.Mesh(new THREE.TorusGeometry(r * 0.3, r * 0.05, 14, 48), metal(0xDCE3EA, 0.26));
    tab.rotation.x = -Math.PI / 2;
    tab.position.set(0, h + 0.025, 0);
    tab.castShadow = true;
    g.add(tab);
    var plate = new THREE.Mesh(roundedBox(r * 0.42, 0.014, r * 0.26, r * 0.09, 0.004), metal(0xC8D2DC, 0.3));
    plate.position.set(0, h + 0.02, -r * 0.34);
    g.add(plate);
    g.userData.tab = tab;
    g.userData.topY = h;
    return g;
  }

  function makeFactory(scaleFactor) {
    var g = new THREE.Group();
    var wall = M({ color: 0xFAFCFE, roughness: 0.62, metalness: 0.03, envMapIntensity: 0.8 });
    var body = new THREE.Mesh(roundedBox(2.7, 1.24, 1.9, 0.05, 0.016), wall);
    body.position.y = 0.62; body.castShadow = true; body.receiveShadow = true;
    g.add(body);
    var roof = new THREE.Mesh(roundedBox(2.82, 0.1, 2.02, 0.03, 0.01), M({ color: 0x0A4BA8, roughness: 0.45, metalness: 0.2 }));
    roof.position.y = 1.29; roof.castShadow = true;
    g.add(roof);
    var base = new THREE.Mesh(roundedBox(2.86, 0.12, 2.06, 0.03, 0.01), M({ color: 0xE4EBF3, roughness: 0.7 }));
    base.position.y = 0.06; base.receiveShadow = true;
    g.add(base);
    for (var i = 0; i < 4; i++) {
      var win = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.3), M({ color: 0xBBD4EE, roughness: 0.2, metalness: 0.35, envMapIntensity: 1.4, emissive: 0x9CC4EA, emissiveIntensity: 0.25 }));
      win.position.set(-0.95 + i * 0.64, 0.86, 0.956);
      g.add(win);
      var wf = new THREE.Mesh(roundedBox(0.5, 0.34, 0.02, 0.01, 0.004), M({ color: 0xE7EEF6, roughness: 0.5, metalness: 0.2 }));
      wf.position.set(-0.95 + i * 0.64, 0.86, 0.947);
      g.add(wf);
    }
    var door = new THREE.Mesh(roundedBox(0.62, 0.72, 0.05, 0.02, 0.006), M({ color: 0x013895, roughness: 0.4, metalness: 0.25 }));
    door.position.set(0.9, 0.42, 0.958);
    g.add(door);
    var chimney = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.52, 24), M({ color: 0xE9EFF6, roughness: 0.55, metalness: 0.1 }));
    chimney.position.set(-0.95, 1.6, -0.5); chimney.castShadow = true;
    g.add(chimney);
    var sign = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 0.5), M({ map: texFactorySign(), roughness: 0.42, metalness: 0.06 }));
    sign.position.set(0, 1.66, 0.5);
    sign.rotation.x = -0.28;
    g.add(sign);
    if (scaleFactor) g.scale.setScalar(scaleFactor);
    return g;
  }

  function makeBar(scaleFactor) {
    var g = new THREE.Group();
    var body = new THREE.Mesh(roundedBox(2.5, 1.66, 1.6, 0.06, 0.018), M({ color: 0x1B2436, roughness: 0.45, metalness: 0.2, envMapIntensity: 0.9 }));
    body.position.y = 0.83; body.castShadow = true; body.receiveShadow = true;
    g.add(body);
    var fascia = new THREE.Mesh(roundedBox(2.56, 0.62, 0.12, 0.02, 0.008), M({ color: 0x0E1729, roughness: 0.4, metalness: 0.25 }));
    fascia.position.set(0, 1.34, 0.82);
    g.add(fascia);
    var sign = new THREE.Mesh(new THREE.PlaneGeometry(2.34, 0.54), M({ map: texBarSign(), roughness: 0.35, metalness: 0.1, emissive: 0xFFFFFF, emissiveMap: texBarSign(), emissiveIntensity: 0.55 }));
    sign.position.set(0, 1.34, 0.884);
    g.add(sign);
    var interior = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.72), M({ map: texInterior(), roughness: 0.6, emissive: 0xFFFFFF, emissiveMap: texInterior(), emissiveIntensity: 0.42 }));
    interior.position.set(0.32, 0.78, 0.806);
    g.add(interior);
    var glass = new THREE.Mesh(new THREE.PlaneGeometry(1.54, 0.76), glassMat());
    glass.position.set(0.32, 0.78, 0.816);
    g.add(glass);
    var frameM = M({ color: 0x2E3A4C, roughness: 0.4, metalness: 0.5 });
    var fL = new THREE.Mesh(roundedBox(0.04, 0.82, 0.04, 0.01, 0.004), frameM); fL.position.set(-0.46, 0.78, 0.82); g.add(fL);
    var fR = new THREE.Mesh(roundedBox(0.04, 0.82, 0.04, 0.01, 0.004), frameM); fR.position.set(1.1, 0.78, 0.82); g.add(fR);
    var door = new THREE.Mesh(roundedBox(0.58, 1.0, 0.06, 0.02, 0.006), M({ color: 0x24304A, roughness: 0.42, metalness: 0.3 }));
    door.position.set(-0.82, 0.54, 0.81);
    door.castShadow = true;
    g.add(door);
    var handle = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.2, 14), metal(0xC9A063, 0.3));
    handle.position.set(-0.58, 0.6, 0.85);
    g.add(handle);
    var step = new THREE.Mesh(roundedBox(0.86, 0.07, 0.32, 0.02, 0.008), M({ color: 0x39465C, roughness: 0.6, metalness: 0.3 }));
    step.position.set(-0.82, 0.035, 0.92);
    g.add(step);
    var bar = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 2.5, 14), metal(0xB9C4CE, 0.4));
    bar.rotation.z = Math.PI / 2;
    bar.position.set(0, 1.66, 0.86);
    g.add(bar);
    if (scaleFactor) g.scale.setScalar(scaleFactor);
    return g;
  }

  function makeDocCard(w, h2, texMap) {
    var mp = texMap || texShipDoc();
    return new THREE.Mesh(new THREE.PlaneGeometry(w, h2),
      M({ map: mp, roughness: 0.45, metalness: 0.02, side: THREE.DoubleSide, transparent: true, emissive: 0xFFFFFF, emissiveMap: mp, emissiveIntensity: 0.22 }));
  }

  function makeDimChip(kind) {
    var m = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.155),
      M({ map: texDim(kind), transparent: true, roughness: 0.45, metalness: 0.02, side: THREE.DoubleSide }));
    return m;
  }


  /* ---------- 人物（直观表达角色） ---------- */
  function makeFigure(kind) {
    var pal = {
      manager: { coat: 0x1B3A63, pant: 0x22314A, skin: 0xE9C6A8, hair: 0x1A1A1A, tie: 0xBE9748 },
      consumer: { coat: 0xC9703F, pant: 0x2F3E4E, skin: 0xF0CDAF, hair: 0x2A211C, tie: 0xE9DCC6 },
      promoter: { coat: 0x0A4BA8, pant: 0x1E2A38, skin: 0xEFC9A9, hair: 0x241C18, tie: 0xFFFFFF },
      dealer: { coat: 0x2E4A6B, pant: 0x1E2A38, skin: 0xE7C3A4, hair: 0x1C1714, tie: 0xC9A063 }
    }[kind] || { coat: 0x2E4A6B, pant: 0x1E2A38, skin: 0xE7C3A4, hair: 0x1C1714, tie: 0xBE9748 };
    var g = new THREE.Group();
    var coat = soft(pal.coat, 0.55), pant = soft(pal.pant, 0.6), skin = soft(pal.skin, 0.5), hairM = soft(pal.hair, 0.72);

    var torso = new THREE.Mesh(roundedBox(0.2, 0.3, 0.13, 0.055, 0.014), coat);
    torso.position.y = 0.62; torso.castShadow = true; g.add(torso);
    var hip = new THREE.Mesh(roundedBox(0.19, 0.1, 0.12, 0.04, 0.012), pant);
    hip.position.y = 0.44; hip.castShadow = true; g.add(hip);
    [-1, 1].forEach(function (sd) {
      var leg = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.04, 0.42, 16), pant);
      leg.position.set(sd * 0.055, 0.22, 0); leg.castShadow = true; g.add(leg);
      var shoe = new THREE.Mesh(roundedBox(0.075, 0.05, 0.14, 0.02, 0.008), soft(0x1A1F26, 0.6));
      shoe.position.set(sd * 0.055, 0.03, 0.02); shoe.castShadow = true; g.add(shoe);
      var arm = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.032, 0.34, 14), coat);
      arm.position.set(sd * 0.125, 0.62, 0.01);
      arm.rotation.z = sd * 0.16; arm.castShadow = true; g.add(arm);
      var hand = new THREE.Mesh(new THREE.SphereGeometry(0.036, 16, 12), skin);
      hand.position.set(sd * 0.155, 0.45, 0.02); g.add(hand);
    });
    var neck = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.05, 12), skin);
    neck.position.y = 0.79; g.add(neck);
    var head = new THREE.Mesh(new THREE.SphereGeometry(0.088, 32, 24), skin);
    head.position.y = 0.865; head.castShadow = true; g.add(head);
    var hair = new THREE.Mesh(new THREE.SphereGeometry(0.091, 32, 20, 0, Math.PI * 2, 0, Math.PI * 0.55), hairM);
    hair.position.y = 0.872; g.add(hair);
    var tie = new THREE.Mesh(roundedBox(0.035, 0.14, 0.012, 0.008, 0.003), soft(pal.tie, 0.45));
    tie.position.set(0, 0.66, 0.068); g.add(tie);
    return g;
  }

  /* ---------- 3D 箭头（表达流向） ---------- */
  function makeArrow3D(len, color) {
    var c = color === undefined ? 0xBE9748 : color;
    var mat = M({ color: c, roughness: 0.22, metalness: 0.85, envMapIntensity: 1.5, emissive: c, emissiveIntensity: 0.18 });
    var g = new THREE.Group();
    var shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, len, 12), mat);
    shaft.rotation.z = Math.PI / 2;
    shaft.position.x = len / 2;
    g.add(shaft);
    var headM = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.14, 18), mat);
    headM.rotation.z = -Math.PI / 2;
    headM.position.x = len + 0.07;
    g.add(headM);
    return g;
  }

  /* ---------- 大字标签板（凸出显示关键文字） ---------- */
  function makePlate(text, sub, w) {
    var c = cvs(1024, 320), g = g2(c);
    g.clearRect(0, 0, 1024, 320);
    g.fillStyle = "rgba(1,47,124,0.94)";
    rr(g, 8, 8, 1008, 304, 26); g.fill();
    g.strokeStyle = "rgba(232,194,122,.95)"; g.lineWidth = 7;
    rr(g, 8, 8, 1008, 304, 26); g.stroke();
    g.fillStyle = "#E8C27A"; g.fillRect(46, 246, 132, 8);
    g.textAlign = "center"; g.textBaseline = "middle";
    g.fillStyle = "#FFFFFF"; g.font = "700 118px " + FONT;
    g.fillText(text, 512, sub ? 118 : 160);
    if (sub) {
      g.fillStyle = "rgba(232,194,122,.95)"; g.font = "500 46px " + FONT;
      g.fillText(sub, 512, 214);
    }
    var t = tex(c);
    var m = new THREE.Mesh(new THREE.PlaneGeometry(w || 0.9, (w || 0.9) * 0.3125),
      M({ map: t, transparent: true, roughness: 0.5, metalness: 0.05, side: THREE.DoubleSide, depthWrite: true }));
    BILLBOARDS.push(m);
    return m;
  }

  /* ========== 5. 场景装配 ========== */
  window.P05Factory = function build() {
    var host = document.getElementById("p05-stage");
    if (!host) return null;
    var W = host.clientWidth || 1150, H = host.clientHeight || 566;
    var renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch (e) { return null; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(W, H, false);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.86;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block";
    host.appendChild(renderer.domElement);

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(30, W / H, 0.1, 100);

    // 环境（自建摄影棚 HDRI）
    var pmrem = new THREE.PMREMGenerator(renderer);
    (function () {
      var envScene = new THREE.Scene();
      var c = cvs(16, 256), gg = g2(c);
      var lg = gg.createLinearGradient(0, 0, 0, 256);
      lg.addColorStop(0, "#FFFFFF"); lg.addColorStop(0.42, "#FDFAF3");
      lg.addColorStop(0.52, "#F3ECE0"); lg.addColorStop(1, "#C9BCA8");
      gg.fillStyle = lg; gg.fillRect(0, 0, 16, 256);
      var t = tex(c); t.mapping = THREE.EquirectangularReflectionMapping;
      var sph = new THREE.Mesh(new THREE.SphereGeometry(40, 32, 32), new THREE.MeshBasicMaterial({ map: t, side: THREE.BackSide }));
      envScene.add(sph);
      var soft1 = new THREE.Mesh(new THREE.PlaneGeometry(16, 10), new THREE.MeshBasicMaterial({ color: 0xffffff }));
      soft1.position.set(2, 14, 12); soft1.lookAt(0, 0, 0); envScene.add(soft1);
      var soft2 = new THREE.Mesh(new THREE.PlaneGeometry(10, 8), new THREE.MeshBasicMaterial({ color: 0xFFF2D8 }));
      soft2.position.set(-14, 8, -4); soft2.lookAt(0, 0, 0); envScene.add(soft2);
      var soft3 = new THREE.Mesh(new THREE.PlaneGeometry(12, 6), new THREE.MeshBasicMaterial({ color: 0xDCEBFF }));
      soft3.position.set(6, 4, -14); soft3.lookAt(0, 0, 0); envScene.add(soft3);
      scene.environment = pmrem.fromScene(envScene, 0.03).texture;
      if ('environmentIntensity' in scene) scene.environmentIntensity = 0.42;
    })();

    // 灯光
    var key = new THREE.DirectionalLight(0xFFFFFF, 3.1);
    key.position.set(4.2, 7.2, 5.4);
    key.castShadow = true;
    key.shadow.mapSize.set(2048, 2048);
    key.shadow.camera.near = 1; key.shadow.camera.far = 24;
    key.shadow.camera.left = -6; key.shadow.camera.right = 6;
    key.shadow.camera.top = 6; key.shadow.camera.bottom = -6;
    key.shadow.bias = -0.0004; key.shadow.normalBias = 0.022;
    key.shadow.radius = 3;
    key.shadow.camera.updateProjectionMatrix();
    scene.add(key);
    scene.add(key.target);
    var fill = new THREE.DirectionalLight(0xFFF3E2, 0.55);
    fill.position.set(-6, 3.4, 4.2);
    scene.add(fill);
    var rim = new THREE.DirectionalLight(0xFFF1D4, 0.9);
    rim.position.set(-2.4, 4.6, -6.2);
    scene.add(rim);
    scene.add(new THREE.HemisphereLight(0xFFFFFF, 0xA9BCCF, 0.16));

    // 地面
    var floor = new THREE.Mesh(new THREE.CircleGeometry(9, 64), new THREE.MeshStandardMaterial({ color: 0xFBF7EF, map: texFloor(), transparent: true, opacity: 0.95, roughness: 1.0, metalness: 0.0 }));
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    floor.visible = false;   // 不要灰色地面，保留纯纸白背景
    scene.add(floor);

    /* ---------- 镜头 1：瓶盖 / 拉环赋内外码 + 瓶盖外码-箱码-托盘码关联 ---------- */
    var s0 = new THREE.Group(); scene.add(s0);
    s0.add(makeContactShadow(7.2, 3.8, 0.5));
    var pedA = makePedestal(0.58, 0.14, 0xFFFFFF); pedA.position.set(-1.05, 0, 0.25); s0.add(pedA);
    var pedB = makePedestal(0.58, 0.14, 0xFFFFFF); pedB.position.set(-0.12, 0, 0.25); s0.add(pedB);
    var cap0 = makeCap(0.27, 0.4); cap0.position.set(-1.05, 0.14, 0.25); s0.add(cap0);
    var can0 = makeCan(0.27, 0.72); can0.position.set(-0.12, 0.14, 0.25); s0.add(can0);

    var qrMat0 = M({ map: (function () { var c = cvs(512, 512), g = g2(c); g.clearRect(0, 0, 512, 512); drawQRT(g, 30, 30, 452, { seed: 7717 }); return tex(c); })(), transparent: true, opacity: 0, roughness: 0.36, metalness: 0.03, side: THREE.DoubleSide, clearcoat: 0.7, clearcoatRoughness: 0.18 });
    var qrCap0 = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.42), qrMat0);
    qrCap0.rotation.x = -Math.PI / 2;
    qrCap0.position.set(-1.05, 1.1, 0.25);
    s0.add(qrCap0);
    var qrMat1 = qrMat0.clone();
    var qrCan0 = new THREE.Mesh(new THREE.PlaneGeometry(0.36, 0.36), qrMat1);
    qrCan0.rotation.x = -Math.PI / 2;
    qrCan0.position.set(-0.12, 1.18, 0.25);
    s0.add(qrCan0);

    var scan0 = makeScanRing(0.46); scan0.position.set(-0.58, 0.16, 0.25); s0.add(scan0);

    var carton0 = makeCarton(0.46, 0); carton0.position.set(1.15, 0.23, 0.0); carton0.rotation.y = -0.5; s0.add(carton0);
    var pallet0 = makePallet(); pallet0.position.set(2.35, 0, 0.0); s0.add(pallet0);
    var pBoxes = [];
    for (var pb = 0; pb < 3; pb++) {
      var b = makeCarton(0.46, pb + 1);
      b.position.set(2.35 + (pb === 2 ? 0 : (pb === 0 ? -0.26 : 0.26)), 0.23 + (pb === 2 ? 0.42 : 0), 0.0);
      b.visible = false;
      s0.add(b); pBoxes.push(b);
    }
    var chipCap = makePlate("瓶盖外码", "内外码", 0.66); chipCap.position.set(-1.2, 1.12, 0.25); s0.add(chipCap);
    var chipCan = makePlate("拉环内码", "内外码", 0.66); chipCan.position.set(0.05, 1.26, 0.25); s0.add(chipCan);
    var chipBox = makePlate("箱码", null, 0.5); chipBox.position.set(1.15, 0.9, 0.0); s0.add(chipBox);
    var chipPal = makePlate("托盘码", null, 0.58); chipPal.position.set(2.35, 1.24, 0.0); s0.add(chipPal);
    var beams0 = [makeBeam(0.006), makeBeam(0.006)];
    beams0.forEach(function (b) { b.visible = false; s0.add(b); });

    /* ---------- 镜头 2：工厂发货（瓶码/箱码 ↔ 发货信息） ---------- */
    var s1 = new THREE.Group(); s1.visible = false; scene.add(s1);
    s1.add(makeContactShadow(7.4, 3.6, 0.45));
    var factory1 = makeFactory(1.02); factory1.position.set(-2.35, 0, -1.05); s1.add(factory1);
    var pallet1 = makePallet(); pallet1.position.set(-0.2, 0, 0.95); s1.add(pallet1);
    var load1 = [];
    for (var l1 = 0; l1 < 3; l1++) {
      var lb = makeCarton(0.5, l1);
      lb.position.set(-0.2 + (l1 === 2 ? 0 : (l1 === 0 ? -0.28 : 0.28)), 0.42 + (l1 === 2 ? 0.44 : 0), 0.95);
      s1.add(lb); load1.push(lb);
    }
    var truck1 = makeTruck(); truck1.position.set(2.2, 0, -0.55); truck1.rotation.y = -0.2; s1.add(truck1);
    var arrow1 = makeArrow3D(1.2, 0xBE9748); arrow1.position.set(-0.95, 0.95, 0.35); arrow1.rotation.y = -0.28; s1.add(arrow1);
    var plate1 = makePlate("瓶码 / 箱码", "↔ 发货信息", 0.8); plate1.position.set(-0.5, 2.05, 0.9); plate1.rotation.y = 0.1; s1.add(plate1);
    var doc1 = makeDocCard(0.98, 0.655); doc1.position.set(-0.55, 1.62, 1.45); doc1.rotation.y = 0.22; s1.add(doc1);

    /* ---------- 镜头 3：经销商扫码签收 + 向下级渠道发货 ---------- */
    var s2 = new THREE.Group(); s2.visible = false; scene.add(s2);
    s2.add(makeContactShadow(7.0, 3.4, 0.45));
    var dist2 = makeStore(0.86, texDistSign()); dist2.position.set(-2.15, 0, -0.7); dist2.rotation.y = 0.16; s2.add(dist2);
    var carton2 = makeCarton(0.46, 0); carton2.position.set(-0.15, 0.23, 0.95); s2.add(carton2);
    var phone2 = makePhone(); phone2.position.set(1.15, 1.05, 0.85); phone2.rotation.set(-0.1, -0.5, 0.02); phone2.scale.setScalar(0.001); s2.add(phone2);
    var tick2 = makeScanRing(0.28); tick2.position.set(1.15, 0.85, 1.0); tick2.rotation.x = -Math.PI / 2; tick2.visible = false; s2.add(tick2);
    var out2 = makeCarton(0.4, 1); out2.position.set(2.05, 0.21, 0.35); out2.visible = false; s2.add(out2);
    var figD = makeFigure("dealer"); figD.position.set(-0.75, 0, 0.55); figD.rotation.y = 0.55; s2.add(figD);
    var plateD = makePlate("经销商扫码签收", null, 0.86); plateD.position.set(-0.35, 1.95, 0.75); plateD.rotation.y = 0.08; s2.add(plateD);
    var arrow2 = makeArrow3D(1.05, 0xBE9748); arrow2.position.set(1.75, 0.42, 0.3); s2.add(arrow2);
    var chipSign2 = makeChipSprite("扫码签收"); chipSign2.position.set(1.15, 1.78, 0.85); chipSign2.scale.set(0.72, 0.18, 1); chipSign2.material.opacity = 0; s2.add(chipSign2);
    var chipOut2 = makeChipSprite("向下级渠道发货"); chipOut2.position.set(2.2, 0.8, 0.35); chipOut2.scale.set(0.94, 0.235, 1); chipOut2.material.opacity = 0; s2.add(chipOut2);

    /* ---------- 镜头 4：店长 / 消费者 / 促销员（注册审核后）扫码 ---------- */
    var s3 = new THREE.Group(); s3.visible = false; scene.add(s3);
    var roles3 = [];
    var roleNames3 = ["店长 · 扫箱内码", "消费者 · 扫瓶盖内码", "促销员 · 注册审核后扫码"];
    for (var i3 = 0; i3 < 3; i3++) {
      var grp3 = new THREE.Group();
      grp3.position.set(-1.55 + i3 * 1.55, 0, 0);
      grp3.add(makeContactShadow(1.7, 1.5, 0.4));
      var ped3 = makePedestal(0.52, 0.12, 0xFFFFFF); grp3.add(ped3);
      var obj3;
      if (i3 === 0) { obj3 = makeCarton(0.34, 0); obj3.position.y = 0.29; }
      else if (i3 === 1) { obj3 = makeCap(0.26, 0.38); obj3.position.y = 0.12; }
      else { obj3 = makeCap(0.24, 0.34); obj3.position.y = 0.12; }
      grp3.add(obj3);
      var beam3 = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.26, 1.2, 28, 1, true),
        M({ color: 0x7FC4FF, transparent: true, opacity: 0, roughness: 0.5, emissive: 0x4A9BE8, emissiveIntensity: 0.9, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending }));
      beam3.position.y = 0.9; grp3.add(beam3);
      var gift3 = makeGift(0.26); gift3.position.set(0.42, 0.18, 0.46); gift3.visible = false; grp3.add(gift3);
      var chip3 = makePlate(roleNames3[i3].split(" · ")[0], roleNames3[i3].split(" · ")[1], 0.82); chip3.position.set(0.16, 1.42, 0.1); grp3.add(chip3);
      var figK = ["manager", "consumer", "promoter"][i3];
      var fig = makeFigure(figK);
      fig.position.set(0.16, 0, 0.86);
      fig.rotation.y = -0.18;
      grp3.add(fig);
      s3.add(grp3);
      roles3.push({ g: grp3, obj: obj3, beam: beam3, gift: gift3, chip: chip3 });
    }
    var regCard = makeDocCard(0.8, 0.53, texRegCard()); regCard.position.set(2.55, 1.66, -0.55); regCard.rotation.y = -0.62; regCard.scale.setScalar(0.001); s3.add(regCard);
    var regTick = makeChipSprite("✓ 审核生效"); regTick.position.set(2.55, 2.06, -0.55); regTick.scale.set(0.58, 0.145, 1); regTick.material.opacity = 0; s3.add(regTick);

    /* ---------- 镜头 5：市场部按产品 / 区域 / 通路 / 用户配置活动 ---------- */
    var s4 = new THREE.Group(); s4.visible = false; scene.add(s4);
    s4.add(makeContactShadow(4.6, 3.0, 0.45));
    var laptop4 = makeLaptop(); s4.add(laptop4);
    var dims4 = [];
    for (var d4 = 0; d4 < 4; d4++) {
      var dm = makeDimChip(d4);
      dm.position.set(-1.75 + d4 * 1.16, 1.62, 0.55);
      dm.rotation.y = -0.18 + d4 * 0.12;
      dm.material.opacity = 0;
      s4.add(dm); dims4.push(dm);
    }
    var cardA4 = new THREE.Mesh(new THREE.PlaneGeometry(0.74, 0.31), M({ map: texCard("满 99 减 20", "零售终端 · 商超渠道", "#BE9748"), transparent: true, roughness: 0.4, side: THREE.DoubleSide }));
    cardA4.position.set(-1.62, 0.98, 0.9); cardA4.rotation.y = 0.3; s4.add(cardA4);
    var cardB4 = new THREE.Mesh(new THREE.PlaneGeometry(0.74, 0.31), M({ map: texCard("扫码抽奖", "现饮终端 · 餐饮渠道", "#0A4BA8"), transparent: true, roughness: 0.4, side: THREE.DoubleSide }));
    cardB4.position.set(1.62, 1.06, 0.9); cardB4.rotation.y = -0.34; s4.add(cardB4);

    /* ---------- 镜头 6：零售终端（店长 / 消费者）与现饮终端（促销员 / 消费者） ---------- */
    var s5 = new THREE.Group(); s5.visible = false; scene.add(s5);
    s5.add(makeContactShadow(7.6, 3.6, 0.45));
    var store5 = makeStore(0.82); store5.position.set(-2.05, 0, -0.35); store5.rotation.y = 0.14; s5.add(store5);
    var bar5 = makeBar(0.82); bar5.position.set(2.05, 0, -0.35); bar5.rotation.y = -0.14; s5.add(bar5);
    var figA = makeFigure("manager"); figA.position.set(-2.35, 0, 1.05); figA.rotation.y = 0.5; s5.add(figA);
    var figB = makeFigure("consumer"); figB.position.set(-1.72, 0, 1.2); figB.rotation.y = 0.2; s5.add(figB);
    var figC = makeFigure("promoter"); figC.position.set(2.35, 0, 1.05); figC.rotation.y = -0.5; s5.add(figC);
    var figE = makeFigure("consumer"); figE.position.set(1.72, 0, 1.2); figE.rotation.y = -0.2; s5.add(figE);
    var plateR = makePlate("零售终端", "店长 + 消费者", 0.72); plateR.position.set(-2.05, 2.06, 0.5); s5.add(plateR);
    var plateB = makePlate("现饮终端", "促销员 + 消费者", 0.72); plateB.position.set(2.05, 2.06, 0.5); s5.add(plateB);
    var gift5a = makeGift(0.34); gift5a.position.set(-1.55, 0.2, 1.1); s5.add(gift5a);
    var gift5b = makeGift(0.3); gift5b.position.set(-2.35, 0.2, 1.0); s5.add(gift5b);
    var gift5c = makeGift(0.34); gift5c.position.set(1.6, 0.2, 1.1); s5.add(gift5c);
    var gift5d = makeGift(0.3); gift5d.position.set(2.45, 0.2, 1.0); s5.add(gift5d);
    var chipR5 = makeChipSprite("店长 + 消费者"); chipR5.position.set(-2.05, 1.86, 0.85); chipR5.scale.set(0.92, 0.23, 1); chipR5.material.opacity = 0; chipR5.visible = false; s5.add(chipR5);
    var chipB5 = makeChipSprite("促销员 + 消费者"); chipB5.position.set(2.05, 1.86, 0.85); chipB5.scale.set(0.98, 0.245, 1); chipB5.material.opacity = 0; chipB5.visible = false; s5.add(chipB5);
    var ripple5 = makeScanRing(0.8); ripple5.position.set(0, 0.012, 0.9); s5.add(ripple5);
    var spark5 = makeSparkles(60, 4.4); spark5.position.y = 0.2; s5.add(spark5);

    var shots = [s0, s1, s2, s3, s4, s5];

    var CAMS = [
      { pos: [1.85, 2.1, 4.35], target: [0.6, 0.48, 0.1] },
      { pos: [4.55, 2.85, 7.95], target: [0.05, 1.1, -0.1] },
      { pos: [3.55, 2.35, 6.25], target: [0.15, 1.0, 0.1] },
      { pos: [2.85, 2.25, 5.55], target: [0, 0.62, 0.12] },
      { pos: [2.95, 2.05, 4.75], target: [0.1, 0.95, 0.1] },
      { pos: [3.45, 2.35, 6.15], target: [0, 1.0, 0.2] }
    ];

    var camTarget = new THREE.Vector3(0, 0.8, 0);
    var SHOT_MS = 3600;
    var cur = 0, phase = 0, idleT = 0, t0 = 0, rafId = 0, running = false, stepCb = null;

    function ease(x) { return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; }
    function clamp01(x) { return Math.max(0, Math.min(1, x)); }

    function setShot(i) {
      cur = i;
      shots.forEach(function (s, k) { s.visible = k === i; });
    }

    function updateShot(i, t) {
      if (i === 0) {
        // 瓶盖外码落下
        var d0 = clamp01((t - 0.1) / 0.24), e0 = ease(d0);
        qrCap0.position.y = 1.16 - e0 * 0.615;
        qrMat0.opacity = clamp01(d0 * 2.6);
        qrCap0.rotation.z = (1 - e0) * 0.8;
        // 拉环内码落下
        var d1 = clamp01((t - 0.26) / 0.24), e1 = ease(d1);
        qrCan0.position.y = 1.24 - e1 * 0.355;
        qrMat1.opacity = clamp01(d1 * 2.6);
        qrCan0.rotation.z = (1 - e1) * -0.7;
        can0.userData.tab.rotation.z = e1 * 0.5;
        // 扫描光环
        var r0 = clamp01((t - 0.42) / 0.3);
        scan0.visible = r0 > 0 && r0 < 1;
        scan0.scale.setScalar(0.6 + ease(r0) * 1.5);
        scan0.userData.ring.material.opacity = (1 - r0) * 0.9;
        scan0.userData.disc.material.opacity = (1 - r0) * 0.14;
        cap0.rotation.y = Math.sin(t * 2.0) * 0.05;
        can0.rotation.y = Math.sin(t * 2.0 + 1) * 0.05;
        // 标签
        chipCap.material.opacity = clamp01((t - 0.1) * 3);
        chipCan.material.opacity = clamp01((t - 0.26) * 3);
        // 箱码
        var ct0 = clamp01((t - 0.5) / 0.2);
        carton0.visible = ct0 > 0;
        carton0.scale.setScalar(0.001 + ease(ct0) * 0.999);
        carton0.position.y = 0.23 + (1 - ease(ct0)) * 0.28;
        chipBox.material.opacity = clamp01((ct0 - 0.4) * 2.5);
        // 托盘 + 三箱
        var pt0 = clamp01((t - 0.64) / 0.22);
        pallet0.visible = pt0 > 0;
        pallet0.scale.setScalar(0.001 + ease(pt0) * 0.999);
        pBoxes.forEach(function (b, k) {
          var bt = clamp01((t - 0.68 - k * 0.05) / 0.2);
          b.visible = bt > 0;
          b.scale.setScalar(0.001 + ease(bt) * 0.999);
          b.position.y = (k === 2 ? 0.65 : 0.23) + (1 - ease(bt)) * 0.3;
        });
        chipPal.material.opacity = clamp01((pt0 - 0.5) * 2.2);
        // 三级关联光束
        var b0t = clamp01((t - 0.78) / 0.16), b1t = clamp01((t - 0.88) / 0.14);
        var pCap = new THREE.Vector3(-1.05, 0.56, 0.25);
        var pBox = new THREE.Vector3(1.15, 0.5, 0.0);
        var pPal = new THREE.Vector3(2.35, 0.9, 0.0);
        beams0[0].visible = b0t > 0;
        aimBeam(beams0[0], pCap, pBox, ease(b0t));
        beams0[1].visible = b1t > 0;
        aimBeam(beams0[1], pBox, pPal, ease(b1t));
      } else if (i === 1) {
        // 工厂发货：托盘 → 车厢，发货单浮现
        var lt = clamp01((t - 0.16) / 0.46);
        load1.forEach(function (b, k) {
          var bt = clamp01((lt - k * 0.14) / 0.4), e = ease(bt);
          var sx = -0.2 + (k === 2 ? 0 : (k === 0 ? -0.28 : 0.28));
          b.position.x = sx + (1.55 - sx) * e;
          b.position.y = 0.42 + (k === 2 ? 0.44 : 0) + e * 0.62;
          b.position.z = 0.95 + (-0.55 - 0.95) * e;
          b.scale.setScalar(1 - e * 0.22);
          b.rotation.y = e * 0.4;
          b.visible = e < 0.95;
        });
        pallet1.visible = lt < 0.7;
        var dt1 = clamp01((t - 0.62) / 0.22);
        doc1.material.opacity = dt1;
        doc1.position.y = 1.42 + ease(dt1) * 0.2;
        doc1.rotation.y = -0.22 + Math.sin(t * 1.6) * 0.05;
        truck1.position.x = 2.1 + Math.sin(t * 2.4) * 0.02;
      } else if (i === 2) {
        // 经销商扫码签收 → 向下级渠道发货
        var ph = clamp01((t - 0.12) / 0.2);
        phone2.scale.setScalar(0.001 + 0.62 * ease(ph));
        phone2.rotation.y = -0.5 + Math.sin(t * 3.2) * 0.05 * ph;
        var tk = clamp01((t - 0.42) / 0.26);
        tick2.visible = tk > 0 && tk < 1;
        tick2.scale.setScalar(0.5 + ease(tk) * 1.4);
        tick2.userData.ring.material.opacity = (1 - tk) * 0.9;
        tick2.userData.disc.material.opacity = 0;
        chipSign2.material.opacity = 0;
        var ot = clamp01((t - 0.6) / 0.34), eo = ease(ot);
        out2.visible = ot > 0;
        out2.position.x = 1.75 + eo * 1.1;
        out2.position.y = 0.22 + Math.sin(Math.min(1, ot * 1.2) * Math.PI) * 0.18;
        out2.rotation.y = eo * 0.6;
        chipOut2.material.opacity = clamp01((t - 0.78) * 2.2);
        chipOut2.position.x = 2.4 + eo * 0.25;
        carton2.rotation.y = Math.sin(t * 1.4) * 0.05;
      } else if (i === 3) {
        // 三端扫码：店长 / 消费者 / 促销员（注册审核后）
        roles3.forEach(function (r, k) {
          var at = clamp01((t - 0.2 - k * 0.22) / 0.28);
          r.beam.material.opacity = at > 0 && at < 1 ? Math.sin(at * Math.PI) * 0.5 : 0;
          r.beam.scale.y = 0.9 + Math.sin(t * 6 + k) * 0.02;
          var bt = clamp01((t - 0.42 - k * 0.2) / 0.24);
          r.gift.visible = bt > 0;
          r.gift.position.y = 0.18 + Math.sin(clamp01(bt * 1.35) * Math.PI) * 0.3;
          r.gift.rotation.y = (1 - bt) * 1.2 + k * 0.3;
          r.chip.material.opacity = clamp01((bt - 0.15) * 2.4);
          r.chip.position.y = 1.02 + k * 0.14 + Math.sin(t * 2 + k) * 0.02;
          if (r.obj.rotation) r.obj.rotation.y = Math.sin(t * 1.8 + k) * 0.12;
        });
        // 促销员：注册 → 审核生效
        var rg = clamp01((t - 0.1) / 0.2);
        regCard.scale.setScalar(0.001 + ease(rg) * 0.999);
        regCard.material.opacity = clamp01(rg * 2.4);
        regCard.position.y = 1.6 + Math.sin(t * 1.6) * 0.03;
        regTick.material.opacity = clamp01((t - 0.34) * 2.4);
      } else if (i === 4) {
        // 市场部配置：四个维度 + 两张活动 + 看板
        var lid = ease(clamp01((t - 0.05) / 0.26));
        laptop4.userData.lid.rotation.x = -1.32 + lid * 1.1;
        dims4.forEach(function (dm, k) {
          var dt2 = clamp01((t - 0.3 - k * 0.1) / 0.2);
          dm.material.opacity = dt2;
          dm.position.y = 1.52 + ease(dt2) * 0.12 + Math.sin(t * 1.8 + k) * 0.012;
        });
        var ca = clamp01((t - 0.62) / 0.2), cb = clamp01((t - 0.72) / 0.2);
        cardA4.material.opacity = ca; cardB4.material.opacity = cb;
        cardA4.position.y = 0.96 + ease(ca) * 0.16; cardB4.position.y = 1.16 + ease(cb) * 0.16;
        cardA4.visible = ca > 0; cardB4.visible = cb > 0;
        laptop4.rotation.y = Math.sin(t * 0.8) * 0.035;
      } else {
        // 两类终端落地
        chipR5.material.opacity = clamp01((t - 0.18) * 2.2);
        chipB5.material.opacity = clamp01((t - 0.28) * 2.2);
        [gift5a, gift5b, gift5c, gift5d].forEach(function (g, k) {
          var gt = clamp01((t - 0.34 - k * 0.09) / 0.26);
          g.visible = gt > 0;
          g.position.y = 0.2 + Math.sin(clamp01(gt * 1.3) * Math.PI) * 0.42;
          g.rotation.y = (1 - gt) * 1.5 + k * 0.4;
        });
        var rp = clamp01(t / 0.9);
        ripple5.scale.setScalar(0.35 + rp * 1.7);
        ripple5.userData.ring.material.opacity = Math.max(0, 1 - rp) * 0.8;
        ripple5.userData.disc.material.opacity = Math.max(0, 1 - rp) * 0.12;
        spark5.material.opacity = 0.28 + Math.sin(t * 2.6) * 0.1;
      }
    }

    function lookAtShot(i, lerp) {
      var c = CAMS[i];
      if (lerp) {
        camera.position.lerp(new THREE.Vector3(c.pos[0], c.pos[1], c.pos[2]), lerp);
        camTarget.lerp(new THREE.Vector3(c.target[0], c.target[1], c.target[2]), lerp);
      } else {
        camera.position.set(c.pos[0], c.pos[1], c.pos[2]);
        camTarget.set(c.target[0], c.target[1], c.target[2]);
      }
      camera.lookAt(camTarget);
    }

    function snapCamera(i) {
      var c = CAMS[i];
      camera.position.set(c.pos[0], c.pos[1], c.pos[2]);
      camTarget.set(c.target[0], c.target[1], c.target[2]);
      camera.lookAt(camTarget);
    }

    function render() {
      for (var bi = 0; bi < BILLBOARDS.length; bi++) {
        var bb = BILLBOARDS[bi];
        if (bb.parent && bb.parent.visible) bb.quaternion.copy(camera.quaternion);
      }
      renderer.render(scene, camera);
    }

    function idle(i, tm) {
      var g = shots[i];
      if (!g) return;
      g.rotation.y = Math.sin(tm * 0.4) * 0.012;
      if (i === 0) {
        cap0.rotation.y = Math.sin(tm * 0.55) * 0.06;
        can0.rotation.y = Math.sin(tm * 0.45 + 1) * 0.06;
      } else if (i === 1) {
        doc1.rotation.y = -0.22 + Math.sin(tm * 0.7) * 0.05;
        doc1.position.y = 1.62 + Math.sin(tm * 0.9) * 0.02;
      } else if (i === 2) {
        phone2.rotation.y = -0.5 + Math.sin(tm * 0.8) * 0.05;
      } else if (i === 3) {
        roles3.forEach(function (r, k) { if (r.obj.rotation) r.obj.rotation.y = Math.sin(tm * 0.7 + k) * 0.1; });
      } else if (i === 4) {
        dims4.forEach(function (dm, k) { dm.position.y = 1.64 + Math.sin(tm * 1.1 + k * 0.8) * 0.014; });
      } else {
        spark5.material.opacity = 0.26 + Math.sin(tm * 1.3) * 0.07;
      }
    }

    // 播放单个镜头：播完停在末帧并轻微息动，绝不自动进入下一镜
    function playShot(i, cb) {
      if (i < 0 || i >= shots.length) i = 0;
      running = false;
      if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
      stepCb = cb || null;
      cur = i;
      phase = 0;
      idleT = 0;
      setShot(i);
      window.__P05CUR = i;
      snapCamera(i);
      updateShot(i, 0);
      render();
      if (cb) cb(i);
      running = true;
      t0 = performance.now();
      rafId = requestAnimationFrame(frame);
    }

    function frame(now) {
      if (!running) return;
      var dt = Math.min(64, now - t0);
      t0 = now;
      if (phase < 1) {
        phase = Math.min(1, phase + dt / SHOT_MS);
        updateShot(cur, phase);
        if (phase >= 1) { updateShot(cur, 1); idleT = 0; }
      } else if (phase < 1.4) {
        phase = Math.min(1.4, phase + dt / SHOT_MS);
        updateShot(cur, 1);
      } else {
        idleT += dt * 0.001;
        idle(cur, idleT);
      }
      lookAtShot(cur, 0.07);
      render();
      rafId = requestAnimationFrame(frame);
    }

    function play(cb) { playShot(0, cb); }

    function stop() {
      running = false;
      if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
    }
    function staticFrame() {
      stop();
      setShot(0);
      updateShot(0, 0.86);
      lookAtShot(0, 0);
      render();
    }
    function renderShot(i, t) {
      stop();
      setShot(i);
      updateShot(i, t);
      lookAtShot(i, 0);
      render();
    }
    function destroy() {
      stop();
      scene.traverse(function (o) {
        if (o.geometry) o.geometry.dispose();
        if (o.material) {
          var ms = Array.isArray(o.material) ? o.material : [o.material];
          ms.forEach(function (m) { if (m.map) m.map.dispose(); m.dispose(); });
        }
      });
      renderer.dispose();
      if (renderer.domElement.parentNode) renderer.domElement.parentNode.removeChild(renderer.domElement);
    }

    staticFrame();

    return { play: play, playShot: playShot, stop: stop, staticFrame: staticFrame, renderShot: renderShot, destroy: destroy, shots: shots.length };
  };

  window.P05Factory._ready = true;
})();
