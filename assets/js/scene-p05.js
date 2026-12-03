/* ============================================================
   P05 3D 分镜场景 v3 —— 工业级摄影棚渲染（three.js r183）
   真实阴影落地 + 精密车削/倒角工业建模 + 动态曲线光流 + 可交互拖拽视角
   对外接口：window.P05Factory() -> { play, playShot, stop, staticFrame, renderShot, destroy, shots }
   ============================================================ */
(function () {
  "use strict";
  var THREE = window.THREE;
  if (!THREE) { window.P05Factory = function () { return null; }; return; }

  /* ========== 0. 基础工具 ========== */
  function cvs(w, h) { var c = document.createElement("canvas"); c.width = w; c.height = h; return c; }
  function g2(c) { return c.getContext("2d"); }
  var MAX_ANISO = 8;
  function tex(c, srgb) {
    var t = new THREE.CanvasTexture(c);
    if (srgb !== false) t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = MAX_ANISO;
    t.generateMipmaps = true;
    t.minFilter = THREE.LinearMipmapLinearFilter;
    t.magFilter = THREE.LinearFilter;
    t.needsUpdate = true;
    return t;
  }
  function rnd(seed) {
    var s = seed >>> 0;
    return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  }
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
  var FONT = '"Microsoft YaHei","PingFang SC","Noto Sans SC",sans-serif';
  var FONT_SERIF = '"Source Han Serif SC","Songti SC","STSong",serif';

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
    t.anisotropy = MAX_ANISO;
    return t;
  }

  /* 高精度伪二维码（带定位角、校正图形、时序线与中心品牌徽标） */
  function drawQR(g, x, y, size, opt) {
    opt = opt || {};
    var n = 29, cell = size / n, R = rnd(opt.seed || 20261127);
    var dark = opt.color || "#0A2240";
    var bg = opt.bg || "#FFFFFF";
    if (bg !== "none") {
      g.fillStyle = bg;
      g.fillRect(x, y, size, size);
    }
    function reserved(i, j) {
      return (i < 8 && j < 8) || (i > n - 9 && j < 8) || (i < 8 && j > n - 9) ||
             (i >= n - 9 && i <= n - 5 && j >= n - 9 && j <= n - 5);
    }
    g.fillStyle = dark;
    for (var j = 0; j < n; j++) {
      for (var i = 0; i < n; i++) {
        if (reserved(i, j)) continue;
        if (R() > 0.51) {
          var px = x + i * cell + cell * 0.08, py = y + j * cell + cell * 0.08;
          rr(g, px, py, cell * 0.84, cell * 0.84, cell * 0.2);
          g.fill();
        }
      }
    }
    function finder(fx, fy) {
      g.fillStyle = dark; rr(g, x + fx * cell, y + fy * cell, 7 * cell, 7 * cell, cell * 1.15); g.fill();
      g.fillStyle = bg === "none" ? "#FFFFFF" : bg; rr(g, x + (fx + 1) * cell, y + (fy + 1) * cell, 5 * cell, 5 * cell, cell * 0.85); g.fill();
      g.fillStyle = dark; rr(g, x + (fx + 2) * cell, y + (fy + 2) * cell, 3 * cell, 3 * cell, cell * 0.5); g.fill();
    }
    finder(0, 0); finder(n - 7, 0); finder(0, n - 7);
    // 右下校正块
    var ax = n - 9, ay = n - 9;
    g.fillStyle = dark; rr(g, x + ax * cell, y + ay * cell, 5 * cell, 5 * cell, cell * 0.6); g.fill();
    g.fillStyle = bg === "none" ? "#FFFFFF" : bg; rr(g, x + (ax + 1) * cell, y + (ay + 1) * cell, 3 * cell, 3 * cell, cell * 0.4); g.fill();
    g.fillStyle = dark; g.fillRect(x + (ax + 2) * cell, y + (ay + 2) * cell, cell, cell);

    g.fillStyle = dark;
    for (var k = 8; k < n - 8; k++) {
      if (k % 2 === 0) {
        g.fillRect(x + k * cell, y + 6 * cell, cell, cell);
        g.fillRect(x + 6 * cell, y + k * cell, cell, cell);
      }
    }
    if (opt.logo !== false) {
      var c = n * cell / 2, s2 = cell * 5.6;
      g.fillStyle = "#FFFFFF"; rr(g, x + c - s2 / 2, y + c - s2 / 2, s2, s2, s2 * 0.28); g.fill();
      var grd = g.createLinearGradient(x + c - s2 / 2, y + c - s2 / 2, x + c + s2 / 2, y + c + s2 / 2);
      grd.addColorStop(0, "#0E52B5"); grd.addColorStop(1, "#013285");
      g.fillStyle = grd; rr(g, x + c - s2 * 0.39, y + c - s2 * 0.39, s2 * 0.78, s2 * 0.78, s2 * 0.2); g.fill();
      g.fillStyle = "#F0CE86";
      g.font = "700 " + Math.round(cell * 2.0) + "px " + FONT;
      g.textAlign = "center"; g.textBaseline = "middle";
      g.fillText("码", x + c, y + c + cell * 0.1);
    }
  }

  /* 透明底激光赋码贴片（含四角取景框与高对比度二维码） */
  function drawLaserQR(g, x, y, size, opt) {
    opt = opt || {};
    var pad = size * 0.12;
    g.save();
    // 柔白圆角底衬，确保在深蓝瓶盖/金属拉环上极致清晰
    g.fillStyle = opt.plateBg || "rgba(255,255,255,0.96)";
    rr(g, x, y, size, size, size * 0.12); g.fill();
    g.strokeStyle = opt.border || "#C9A052";
    g.lineWidth = Math.max(4, size * 0.018);
    rr(g, x + 3, y + 3, size - 6, size - 6, size * 0.11); g.stroke();
    drawQR(g, x + pad, y + pad, size - pad * 2, { seed: opt.seed || 7717, color: opt.color || "#072146", logo: true });
    g.restore();
  }

  /* ========== 1. 高清贴图工厂 ========== */
  var T = {};
  var BILLBOARDS = [];

  function texCapTop() {
    if (T.capTop) return T.capTop;
    var c = cvs(1024, 1024), g = g2(c);
    var grd = g.createRadialGradient(420, 380, 40, 512, 512, 540);
    grd.addColorStop(0, "#1257BE"); grd.addColorStop(0.75, "#083A8F"); grd.addColorStop(1, "#052A6B");
    g.fillStyle = grd; g.fillRect(0, 0, 1024, 1024);
    // 顶部精雕双金环
    g.strokeStyle = "#E4BE74"; g.lineWidth = 10;
    g.beginPath(); g.arc(512, 512, 476, 0, Math.PI * 2); g.stroke();
    g.strokeStyle = "rgba(255,255,255,0.28)"; g.lineWidth = 3;
    g.beginPath(); g.arc(512, 512, 444, 0, Math.PI * 2); g.stroke();
    // 弧形装饰文字
    g.fillStyle = "#FFFFFF"; g.textAlign = "center"; g.textBaseline = "middle";
    g.font = "700 62px " + FONT_SERIF;
    g.fillText("云码知乳业", 512, 184);
    g.fillStyle = "#E8C784"; g.font = "600 28px " + FONT;
    g.fillText("TRACEABLE  ·  一物一码", 512, 246);
    // 中央激光赋码定位框
    g.strokeStyle = "rgba(232,199,132,0.75)"; g.lineWidth = 5;
    g.setLineDash([20, 14]);
    rr(g, 286, 294, 452, 452, 34); g.stroke();
    g.setLineDash([]);
    g.fillStyle = "rgba(255,255,255,0.24)"; g.font = "600 34px " + FONT;
    g.fillText("瓶盖外码区", 512, 520);
    g.fillStyle = "#E8C784"; g.font = "700 44px " + FONT;
    g.fillText("揭盖扫内码领红包", 512, 834);
    T.capTop = tex(c);
    return T.capTop;
  }

  function texCapInner() {
    if (T.capInner) return T.capInner;
    var c = cvs(1024, 1024), g = g2(c);
    var grd = g.createRadialGradient(512, 512, 40, 512, 512, 520);
    grd.addColorStop(0, "#FFFFFF"); grd.addColorStop(0.75, "#F2F6FB"); grd.addColorStop(1, "#D6E2F0");
    g.fillStyle = grd; g.fillRect(0, 0, 1024, 1024);
    g.strokeStyle = "#0A4BA8"; g.lineWidth = 14;
    g.beginPath(); g.arc(512, 512, 466, 0, Math.PI * 2); g.stroke();
    drawQR(g, 262, 232, 500, { seed: 9912, color: "#072146" });
    g.fillStyle = "#BE9748"; g.font = "700 54px " + FONT; g.textAlign = "center"; g.textBaseline = "middle";
    g.fillText("瓶盖内码 · 扫码中奖", 512, 816);
    T.capInner = tex(c);
    return T.capInner;
  }

  function texKnurl() {
    if (T.knurl) return T.knurl;
    var hc = cvs(1024, 128), g = g2(hc);
    g.fillStyle = "#808080"; g.fillRect(0, 0, 1024, 128);
    for (var i = 0; i < 96; i++) {
      var x = i * (1024 / 96);
      var lg = g.createLinearGradient(x, 0, x + 1024 / 96, 0);
      lg.addColorStop(0, "#1E1E1E"); lg.addColorStop(0.42, "#F5F5F5");
      lg.addColorStop(0.58, "#F5F5F5"); lg.addColorStop(1, "#1E1E1E");
      g.fillStyle = lg; g.fillRect(x, 0, 1024 / 96 + 1, 128);
    }
    var t = normalFromHeight(hc, 2.4);
    t.repeat.set(1, 1);
    T.knurl = t;
    return T.knurl;
  }

  function texCartonNormal() {
    if (T.cartonN) return T.cartonN;
    var hc = cvs(512, 512), g = g2(hc), R = rnd(501);
    g.fillStyle = "#808080"; g.fillRect(0, 0, 512, 512);
    for (var x = 0; x < 512; x += 6) {
      g.fillStyle = (x % 12 === 0) ? "#9A9A9A" : "#6A6A6A";
      g.fillRect(x, 0, 3, 512);
    }
    for (var i = 0; i < 1600; i++) {
      var v = 110 + (R() * 36 | 0);
      g.fillStyle = "rgb(" + v + "," + v + "," + v + ")";
      g.fillRect(R() * 512, R() * 512, 1 + R() * 8, 1 + R() * 2);
    }
    T.cartonN = normalFromHeight(hc, 0.9);
    return T.cartonN;
  }

  function texCarton(side) {
    var key = "carton" + side;
    if (T[key]) return T[key];
    var c = cvs(1024, 1024), g = g2(c), R = rnd(31 + side * 977);
    // 暖质牛皮瓦楞纸底色
    var bg = g.createLinearGradient(0, 0, 1024, 1024);
    bg.addColorStop(0, "#D4B087"); bg.addColorStop(0.5, "#C79E72"); bg.addColorStop(1, "#BA8F62");
    g.fillStyle = bg; g.fillRect(0, 0, 1024, 1024);
    for (var i = 0; i < 3800; i++) {
      g.fillStyle = "rgba(" + (132 + R() * 56 | 0) + "," + (96 + R() * 44 | 0) + "," + (56 + R() * 36 | 0) + "," + (0.04 + R() * 0.11) + ")";
      g.fillRect(R() * 1024, R() * 1024, 3 + R() * 26, 1.5 + R() * 3);
    }
    // 细微瓦楞压痕
    g.strokeStyle = "rgba(110,74,40,0.12)"; g.lineWidth = 3;
    for (var v = 0; v < 1024; v += 14) {
      g.beginPath(); g.moveTo(v, 0); g.lineTo(v, 1024); g.stroke();
    }
    // 边缘微暗折线感
    g.strokeStyle = "rgba(92,62,32,0.22)"; g.lineWidth = 14;
    g.strokeRect(7, 7, 1010, 1010);

    if (side === 0) {
      // 正面：清晰无遮挡热敏箱码标签 + 条码
      g.fillStyle = "#013895"; g.fillRect(64, 72, 896, 118);
      g.fillStyle = "#E8C27A"; g.fillRect(64, 190, 896, 10);
      g.fillStyle = "#FFFFFF"; g.font = "700 58px " + FONT_SERIF; g.textAlign = "left"; g.textBaseline = "middle";
      g.fillText("云码知乳业", 104, 132);
      g.fillStyle = "rgba(255,255,255,0.88)"; g.font = "500 32px " + FONT; g.textAlign = "right";
      g.fillText("200mL × 24 瓶", 920, 134);

      // 白色贴标区（微阴影）
      g.fillStyle = "rgba(60,36,14,0.18)"; rr(g, 196, 260, 648, 672, 26); g.fill();
      g.fillStyle = "#FFFFFF"; rr(g, 186, 248, 648, 672, 26); g.fill();
      g.strokeStyle = "#D5DFEA"; g.lineWidth = 4; rr(g, 186, 248, 648, 672, 26); g.stroke();

      // 标签头
      g.fillStyle = "#013895"; rr(g, 214, 274, 592, 74, 14); g.fill();
      g.fillStyle = "#FFFFFF"; g.font = "700 38px " + FONT; g.textAlign = "center";
      g.fillText("外箱追溯码 · BOX CODE", 510, 312);

      // 高清二维码
      drawQR(g, 286, 376, 448, { seed: 3311 });

      // 底部条码序列
      g.fillStyle = "#1E2D3D";
      var bx = 248;
      for (var bi = 0; bi < 42; bi++) {
        var bw = (bi % 3 === 0 ? 8 : (bi % 2 === 0 ? 4 : 6));
        g.fillRect(bx, 846, bw, 36);
        bx += bw + (bi % 4 === 0 ? 8 : 5);
        if (bx > 760) break;
      }
      g.fillStyle = "#4A5A6A"; g.font = "600 26px " + FONT; g.textAlign = "center";
      g.fillText("BOX-2026-1126-00842", 510, 902);
    } else if (side === 1) {
      // 侧面：品牌主视觉 + 搬运储运图标
      g.fillStyle = "#013895"; g.fillRect(0, 170, 1024, 210);
      g.fillStyle = "#E8C27A"; g.fillRect(0, 380, 1024, 16);
      g.fillStyle = "#FFFFFF"; g.font = "700 92px " + FONT_SERIF; g.textAlign = "center"; g.textBaseline = "middle";
      g.fillText("云码知乳业", 512, 275);
      g.fillStyle = "#3D2A18"; g.font = "600 42px " + FONT;
      g.fillText("弥特 · 云码知® 乳业数字化示范基地", 512, 488);
      g.fillStyle = "rgba(61,42,24,0.72)"; g.font = "500 34px " + FONT;
      g.fillText("一物一码 · 全程冷链追溯", 512, 560);
      // 储运图标（向上 / 防潮 / 轻放）
      g.strokeStyle = "#4A331D"; g.lineWidth = 6;
      for (var ic = 0; ic < 3; ic++) {
        var ix = 232 + ic * 200;
        rr(g, ix, 668, 152, 152, 18); g.stroke();
      }
      g.fillStyle = "#4A331D"; g.font = "700 36px " + FONT;
      g.fillText("↑↑ 向上", 308, 748);
      g.fillText("防潮", 508, 748);
      g.fillText("轻放", 708, 748);
    } else if (side === 3) {
      // 箱内码面（打开箱盖时可见）
      g.fillStyle = "#DFC39F"; g.fillRect(0, 0, 1024, 1024);
      g.fillStyle = "#FFFFFF"; rr(g, 190, 180, 644, 680, 28); g.fill();
      g.strokeStyle = "#BE9748"; g.lineWidth = 8; rr(g, 190, 180, 644, 680, 28); g.stroke();
      g.fillStyle = "#013895"; g.font = "700 54px " + FONT; g.textAlign = "center"; g.textBaseline = "middle";
      g.fillText("箱内码 · 店长专属", 512, 258);
      drawQR(g, 292, 316, 440, { seed: 6624, color: "#072146" });
      g.fillStyle = "#BE9748"; g.font = "700 40px " + FONT;
      g.fillText("扫码核销 · 赢店长返利", 512, 804);
    } else {
      // 顶面：干净瓦楞纸（由真实 3D 翻盖缝与胶带体现）
      g.fillStyle = "rgba(68,46,24,0.35)"; g.font = "600 32px " + FONT; g.textAlign = "center";
      g.fillText("↑  此 面 向 上  ·  防 潮 轻 放", 512, 320);
      g.fillText("SMART DAIRY IOT · MTSCITECH", 512, 720);
    }
    T[key] = tex(c);
    return T[key];
  }

  function texWood() {
    if (T.wood) return T.wood;
    var c = cvs(512, 512), g = g2(c), R = rnd(99);
    g.fillStyle = "#C39562"; g.fillRect(0, 0, 512, 512);
    for (var i = 0; i < 120; i++) {
      g.strokeStyle = "rgba(" + (108 + R() * 44 | 0) + "," + (72 + R() * 32 | 0) + "," + (36 + R() * 24 | 0) + "," + (0.09 + R() * 0.18) + ")";
      g.lineWidth = 1 + R() * 3.2;
      g.beginPath();
      var y0 = R() * 512;
      g.moveTo(0, y0);
      for (var x = 0; x <= 512; x += 24) g.lineTo(x, y0 + Math.sin(x * 0.028 + i) * 5.5);
      g.stroke();
    }
    T.wood = tex(c);
    return T.wood;
  }

  function texWoodNormal() {
    if (T.woodN) return T.woodN;
    var hc = cvs(256, 256), g = g2(hc), R = rnd(199);
    g.fillStyle = "#808080"; g.fillRect(0, 0, 256, 256);
    for (var i = 0; i < 90; i++) {
      var v = 90 + (R() * 75 | 0);
      g.strokeStyle = "rgb(" + v + "," + v + "," + v + ")";
      g.lineWidth = 1 + R() * 2;
      g.beginPath();
      var y0 = R() * 256;
      g.moveTo(0, y0);
      for (var x = 0; x <= 256; x += 16) g.lineTo(x, y0 + Math.sin(x * 0.05 + i) * 3);
      g.stroke();
    }
    T.woodN = normalFromHeight(hc, 1.1);
    return T.woodN;
  }

  function texPalletLabel() {
    if (T.palLbl) return T.palLbl;
    var c = cvs(512, 224), g = g2(c);
    g.fillStyle = "#FFFFFF"; rr(g, 4, 4, 504, 216, 16); g.fill();
    g.strokeStyle = "#013895"; g.lineWidth = 6; rr(g, 8, 8, 496, 208, 14); g.stroke();
    g.fillStyle = "#013895"; g.fillRect(14, 14, 484, 56);
    g.fillStyle = "#FFFFFF"; g.font = "700 32px " + FONT; g.textAlign = "left"; g.textBaseline = "middle";
    g.fillText("托盘关联码 · PALLET", 32, 44);
    drawQR(g, 356, 82, 126, { seed: 4488, logo: false });
    g.fillStyle = "#1E2D3D"; g.font = "700 28px " + FONT;
    g.fillText("SSCC-012688", 32, 118);
    g.fillStyle = "#BE9748"; g.font = "600 24px " + FONT;
    g.fillText("1 托 = 24 箱 · 已绑定", 32, 168);
    T.palLbl = tex(c);
    return T.palLbl;
  }

  function texCanLabel() {
    if (T.canLabel) return T.canLabel;
    // CylinderGeometry wrap: center of front face is at u = 0.5 (x = 1024) when cylinder rotated properly
    var c = cvs(2048, 1024), g = g2(c);
    var grd = g.createLinearGradient(0, 0, 0, 1024);
    grd.addColorStop(0, "#0E56C0"); grd.addColorStop(0.28, "#033B9B");
    grd.addColorStop(0.72, "#012D7D"); grd.addColorStop(1, "#0B4BB0");
    g.fillStyle = grd; g.fillRect(0, 0, 2048, 1024);

    // 细腻金属光泽竖条纹装饰
    var sheen = g.createLinearGradient(0, 0, 2048, 0);
    sheen.addColorStop(0, "rgba(255,255,255,0)");
    sheen.addColorStop(0.45, "rgba(255,255,255,0.06)");
    sheen.addColorStop(0.5, "rgba(255,255,255,0.16)");
    sheen.addColorStop(0.55, "rgba(255,255,255,0.06)");
    sheen.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = sheen; g.fillRect(0, 0, 2048, 1024);

    // 上下流金腰线
    g.fillStyle = "#E8C478";
    g.fillRect(0, 68, 2048, 16);
    g.fillRect(0, 940, 2048, 16);
    g.fillStyle = "rgba(255,255,255,0.28)";
    g.fillRect(0, 94, 2048, 4);
    g.fillRect(0, 924, 2048, 4);

    // 正面主视觉（画在 u=0.5 即 x=1024 及背面 x=0/2048，确保正对镜头！）
    [1024, 0, 2048].forEach(function (cx) {
      // 柔和金色装饰弧
      g.strokeStyle = "rgba(232,196,120,0.62)"; g.lineWidth = 5;
      rr(g, cx - 250, 148, 500, 720, 36); g.stroke();
      g.fillStyle = "#FFFFFF"; g.font = "700 132px " + FONT_SERIF; g.textAlign = "center"; g.textBaseline = "middle";
      g.fillText("优选乳业", cx, 286);
      g.fillStyle = "#E8C478"; g.font = "600 32px " + FONT;
      g.fillText("S M A R T   D A I R Y   I O T", cx, 382);
      g.fillStyle = "rgba(255,255,255,0.18)"; rr(g, cx - 170, 430, 340, 56, 28); g.fill();
      g.fillStyle = "#FFFFFF"; g.font = "600 30px " + FONT;
      g.fillText("鲜活益生菌风味饮", cx, 459);
      // 罐身微二维码标
      g.fillStyle = "#FFFFFF"; rr(g, cx - 102, 526, 204, 204, 18); g.fill();
      drawQR(g, cx - 86, 542, 172, { seed: 618, color: "#072146" });
      g.fillStyle = "#E8C478"; g.font = "600 30px " + FONT;
      g.fillText("拉环扫内码 · 赢现金红包", cx, 792);
    });
    T.canLabel = tex(c);
    return T.canLabel;
  }

  function texTruckSide() {
    if (T.truckSide) return T.truckSide;
    var c = cvs(1400, 600), g = g2(c);
    var grd = g.createLinearGradient(0, 0, 0, 600);
    grd.addColorStop(0, "#FFFFFF"); grd.addColorStop(0.65, "#F6F9FD"); grd.addColorStop(1, "#E7EEF6");
    g.fillStyle = grd; g.fillRect(0, 0, 1400, 600);
    // 冷藏车厢板筋线
    g.strokeStyle = "rgba(1,56,149,0.08)"; g.lineWidth = 3;
    for (var x = 80; x < 1400; x += 110) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 600); g.stroke(); }
    // 顶部蓝金装饰带
    var blueGrd = g.createLinearGradient(80, 0, 1320, 0);
    blueGrd.addColorStop(0, "#013285"); blueGrd.addColorStop(1, "#0B50B5");
    g.fillStyle = blueGrd; rr(g, 74, 92, 920, 142, 14); g.fill();
    g.fillStyle = "#E8C27A"; g.fillRect(74, 244, 920, 10);
    g.fillStyle = "#FFFFFF"; g.font = "700 78px " + FONT_SERIF; g.textAlign = "left"; g.textBaseline = "middle";
    g.fillText("云码知乳业", 118, 164);
    g.fillStyle = "#E8C27A"; g.font = "600 32px " + FONT;
    g.fillText("SMART COLD-CHAIN", 574, 168);

    g.fillStyle = "#1E3552"; g.font = "700 44px " + FONT;
    g.fillText("一物一码 · 全程数字化追溯", 112, 336);
    g.fillStyle = "#5B6F86"; g.font = "500 32px " + FONT;
    g.fillText("瓶码 / 箱码 自动绑定发货单 · 2~6℃ 全程冷链", 112, 412);

    // 底部防撞反光条纹
    for (var rx = 74; rx < 1320; rx += 84) {
      g.fillStyle = (rx / 84 | 0) % 2 === 0 ? "#013895" : "#E8C27A";
      g.fillRect(rx, 526, 62, 18);
    }
    // 右侧高清追溯码
    g.fillStyle = "#FFFFFF"; rr(g, 1054, 94, 272, 336, 20); g.fill();
    g.strokeStyle = "rgba(1,56,149,0.22)"; g.lineWidth = 4; rr(g, 1054, 94, 272, 336, 20); g.stroke();
    drawQR(g, 1082, 118, 216, { seed: 5512 });
    g.fillStyle = "#013895"; g.font = "700 28px " + FONT; g.textAlign = "center";
    g.fillText("物流追溯查验", 1190, 386);
    T.truckSide = tex(c);
    return T.truckSide;
  }

  function texPhoneUI(mode) {
    var key = "phoneUI_" + (mode || "scan");
    if (T[key]) return T[key];
    var c = cvs(640, 1280), g = g2(c);
    var grd = g.createLinearGradient(0, 0, 0, 1280);
    grd.addColorStop(0, "#012A70"); grd.addColorStop(0.45, "#0B4EB2"); grd.addColorStop(1, "#F4F7FC");
    g.fillStyle = grd; g.fillRect(0, 0, 640, 1280);
    g.fillStyle = "rgba(255,255,255,0.85)"; g.font = "600 26px " + FONT; g.textAlign = "left";
    g.fillText("09:41", 54, 62);
    g.textAlign = "center"; g.textBaseline = "middle";
    if (mode === "dealer") {
      g.fillStyle = "#FFFFFF"; g.font = "700 44px " + FONT; g.fillText("经销商扫码签收", 320, 174);
      g.fillStyle = "#E8C784"; g.font = "500 26px " + FONT; g.fillText("华东区域中心 · 实时入库", 320, 232);
      // 扫码取景框
      g.strokeStyle = "#E8C784"; g.lineWidth = 8;
      rr(g, 140, 290, 360, 360, 28); g.stroke();
      g.fillStyle = "rgba(255,255,255,0.12)"; rr(g, 140, 290, 360, 360, 28); g.fill();
      drawQR(g, 200, 350, 240, { seed: 4411, bg: "#FFFFFF" });
      // 扫描激光线
      g.fillStyle = "#4EE8B2"; g.fillRect(156, 466, 328, 8);
      // 底部签收信息卡
      g.fillStyle = "#FFFFFF"; rr(g, 52, 700, 536, 496, 34); g.fill();
      g.fillStyle = "#16A34A"; g.beginPath(); g.arc(320, 796, 52, 0, Math.PI * 2); g.fill();
      g.strokeStyle = "#FFFFFF"; g.lineWidth = 10; g.lineCap = "round"; g.lineJoin = "round";
      g.beginPath(); g.moveTo(294, 796); g.lineTo(314, 816); g.lineTo(348, 778); g.stroke();
      g.fillStyle = "#013895"; g.font = "700 42px " + FONT; g.fillText("签收核验通过", 320, 898);
      g.fillStyle = "#52657A"; g.font = "500 28px " + FONT;
      g.fillText("已绑定箱码：24 箱 / 1 托", 320, 962);
      g.fillText("流向状态：可向下级渠道发货", 320, 1012);
      g.fillStyle = "#013895"; rr(g, 92, 1068, 456, 86, 43); g.fill();
      g.fillStyle = "#FFFFFF"; g.font = "700 34px " + FONT; g.fillText("扫码向下级发货", 320, 1112);
    } else {
      g.fillStyle = "#FFFFFF"; g.font = "700 44px " + FONT; g.fillText("扫码验证成功", 320, 178);
      g.fillStyle = "#E8C784"; g.font = "500 26px " + FONT; g.fillText("官方认证正品 · 100% 溯源", 320, 236);
      g.fillStyle = "#FFFFFF"; rr(g, 56, 300, 528, 880, 36); g.fill();
      g.fillStyle = "#BE9748"; g.beginPath(); g.arc(320, 444, 74, 0, Math.PI * 2); g.fill();
      g.fillStyle = "#FFFFFF"; g.font = "700 66px " + FONT; g.fillText("¥", 320, 448);
      g.fillStyle = "#013895"; g.font = "700 44px " + FONT; g.fillText("恭喜获得现金红包", 320, 588);
      g.fillStyle = "#C98F2E"; g.font = "700 102px " + FONT; g.fillText("5.00", 320, 714);
      g.fillStyle = "#7C8C9D"; g.font = "500 30px " + FONT; g.fillText("元 · 实时到账微信零钱", 320, 800);
      var bg2 = g.createLinearGradient(92, 920, 548, 920);
      bg2.addColorStop(0, "#0A4BA8"); bg2.addColorStop(1, "#013285");
      g.fillStyle = bg2; rr(g, 92, 920, 456, 104, 52); g.fill();
      g.fillStyle = "#FFFFFF"; g.font = "700 38px " + FONT; g.fillText("立即领取奖励", 320, 974);
    }
    T[key] = tex(c);
    return T[key];
  }

  function texDash() {
    if (T.dash) return T.dash;
    var c = cvs(1600, 1000), g = g2(c);
    g.fillStyle = "#081C38"; g.fillRect(0, 0, 1600, 1000);
    var grd = g.createLinearGradient(0, 0, 1600, 1000);
    grd.addColorStop(0, "#0D3A7A"); grd.addColorStop(0.5, "#072047"); grd.addColorStop(1, "#04132B");
    g.fillStyle = grd; g.fillRect(0, 0, 1600, 1000);
    // 左侧导航栏
    g.fillStyle = "rgba(255,255,255,0.06)"; g.fillRect(0, 0, 260, 1000);
    g.fillStyle = "#E8C27A"; g.font = "700 34px " + FONT_SERIF; g.textAlign = "left"; g.textBaseline = "middle";
    g.fillText("云码知营销云", 34, 72);
    var navs = ["活动总览", "产品策略", "区域配置", "通路管理", "用户分层", "费用核销"];
    for (var ni = 0; ni < navs.length; ni++) {
      if (ni === 0) {
        g.fillStyle = "rgba(232,194,122,0.22)"; rr(g, 20, 128 + ni * 78, 220, 56, 12); g.fill();
        g.fillStyle = "#E8C27A"; g.fillRect(20, 138 + ni * 78, 6, 36);
      }
      g.fillStyle = ni === 0 ? "#FFFFFF" : "rgba(195,216,245,0.68)";
      g.font = (ni === 0 ? "700 " : "500 ") + "26px " + FONT;
      g.fillText(navs[ni], 46, 156 + ni * 78);
    }
    // 顶部标题与状态
    g.fillStyle = "#FFFFFF"; g.font = "700 42px " + FONT;
    g.fillText("市场部四维精准促销配置台", 308, 72);
    g.fillStyle = "rgba(22,163,74,0.24)"; rr(g, 1332, 44, 214, 52, 26); g.fill();
    g.fillStyle = "#4ADE80"; g.font = "700 24px " + FONT; g.textAlign = "center";
    g.fillText("● 实时生效中", 1439, 71);
    g.textAlign = "left";

    // 4 张 KPI 卡片
    var cards = [
      ["在线活动", "23", "+4 本周", "#60A5FA"],
      ["覆盖终端", "1,864", "零售+现饮", "#E8C27A"],
      ["今日扫码", "42,915", "+18.4%", "#34D399"],
      ["核销转化", "78.6%", "高于均值", "#F4B860"]
    ];
    for (var k = 0; k < cards.length; k++) {
      var x = 308 + k * 314;
      g.fillStyle = "rgba(255,255,255,0.08)"; rr(g, x, 134, 290, 174, 20); g.fill();
      g.strokeStyle = "rgba(160,205,255,0.25)"; g.lineWidth = 2; rr(g, x, 134, 290, 174, 20); g.stroke();
      g.fillStyle = cards[k][3]; g.fillRect(x + 24, 158, 44, 6);
      g.fillStyle = "rgba(205,225,248,0.78)"; g.font = "500 24px " + FONT;
      g.fillText(cards[k][0], x + 24, 198);
      g.fillStyle = "#FFFFFF"; g.font = "700 54px " + FONT;
      g.fillText(cards[k][1], x + 24, 258);
      g.fillStyle = cards[k][3]; g.font = "600 20px " + FONT; g.textAlign = "right";
      g.fillText(cards[k][2], x + 266, 266);
      g.textAlign = "left";
    }
    // 主图表区
    g.fillStyle = "rgba(255,255,255,0.07)"; rr(g, 308, 344, 814, 598, 22); g.fill();
    g.strokeStyle = "rgba(160,205,255,0.2)"; g.lineWidth = 2; rr(g, 308, 344, 814, 598, 22); g.stroke();
    g.fillStyle = "#FFFFFF"; g.font = "700 30px " + FONT;
    g.fillText("分区域 / 分通路扫码核销趋势", 344, 396);
    g.strokeStyle = "rgba(255,255,255,0.1)"; g.lineWidth = 1.5;
    for (var gy = 468; gy <= 868; gy += 80) { g.beginPath(); g.moveTo(344, gy); g.lineTo(1086, gy); g.stroke(); }
    var bars = [0.36, 0.48, 0.44, 0.62, 0.68, 0.76, 0.85, 0.94];
    var months = ["华北", "东北", "华东", "华中", "华南", "西南", "西北", "现饮"];
    for (var b = 0; b < bars.length; b++) {
      var bx = 388 + b * 92, bh = bars[b] * 380;
      var bgr = g.createLinearGradient(0, 868 - bh, 0, 868);
      bgr.addColorStop(0, b >= 6 ? "#F0CB7F" : "#4EA2F8");
      bgr.addColorStop(1, b >= 6 ? "rgba(232,194,122,0.18)" : "rgba(78,162,248,0.16)");
      g.fillStyle = bgr;
      rr(g, bx - 22, 868 - bh, 44, bh, 10); g.fill();
      g.fillStyle = "rgba(205,225,248,0.75)"; g.font = "500 22px " + FONT; g.textAlign = "center";
      g.fillText(months[b], bx, 906);
    }
    g.textAlign = "left";
    // 叠加折线
    g.strokeStyle = "#F0CB7F"; g.lineWidth = 4.5;
    g.beginPath();
    var pts = [0.42, 0.54, 0.49, 0.68, 0.64, 0.80, 0.88, 0.96];
    for (var p = 0; p < pts.length; p++) {
      var px = 388 + p * 92, py = 868 - pts[p] * 395;
      p === 0 ? g.moveTo(px, py) : g.lineTo(px, py);
    }
    g.stroke();
    for (var p2 = 0; p2 < pts.length; p2++) {
      var px2 = 388 + p2 * 92, py2 = 868 - pts[p2] * 395;
      g.fillStyle = "#FFFFFF"; g.beginPath(); g.arc(px2, py2, 7, 0, Math.PI * 2); g.fill();
    }

    // 右侧四维权重面板
    g.fillStyle = "rgba(255,255,255,0.07)"; rr(g, 1152, 344, 396, 598, 22); g.fill();
    g.strokeStyle = "rgba(160,205,255,0.2)"; g.lineWidth = 2; rr(g, 1152, 344, 396, 598, 22); g.stroke();
    g.fillStyle = "#FFFFFF"; g.font = "700 30px " + FONT;
    g.fillText("四维度精准规则", 1184, 396);
    var types = [
      ["产品维度 · 发酵乳瓶", 0.86, "#E8C27A"],
      ["区域维度 · 12省市", 0.74, "#60A5FA"],
      ["销售通路 · 零售/现饮", 0.82, "#34D399"],
      ["用户分层 · 三端角色", 0.68, "#F59E0B"]
    ];
    for (var t2 = 0; t2 < types.length; t2++) {
      var ty = 468 + t2 * 112;
      g.fillStyle = "rgba(225,238,255,0.9)"; g.font = "600 24px " + FONT;
      g.fillText(types[t2][0], 1184, ty);
      g.fillStyle = "rgba(255,255,255,0.14)"; rr(g, 1184, ty + 26, 332, 20, 10); g.fill();
      g.fillStyle = types[t2][2]; rr(g, 1184, ty + 26, Math.round(332 * types[t2][1]), 20, 10); g.fill();
    }
    T.dash = tex(c);
    return T.dash;
  }

  function texKeyboard() {
    if (T.kb) return T.kb;
    var c = cvs(1024, 448), g = g2(c);
    g.fillStyle = "#181E27"; g.fillRect(0, 0, 1024, 448);
    var rows = [14, 14, 13, 12, 7];
    var y = 20;
    for (var r = 0; r < rows.length; r++) {
      var cols = rows[r], gap = 10, padX = 20;
      var kh = (r === 0 ? 52 : 70);
      var usable = 1024 - padX * 2 - gap * (cols - 1);
      var x = padX;
      for (var k = 0; k < cols; k++) {
        var kw = usable / cols;
        if (r === 4 && k === 3) kw = usable * 0.42;
        else if (r === 4) kw = (usable * 0.58) / (cols - 1);
        g.fillStyle = "#2A323E"; rr(g, x, y, kw, kh, 8); g.fill();
        g.strokeStyle = "rgba(255,255,255,0.09)"; g.lineWidth = 2; rr(g, x, y, kw, kh, 8); g.stroke();
        g.fillStyle = "rgba(255,255,255,0.16)"; g.fillRect(x + kw * 0.25, y + kh * 0.44, kw * 0.5, 4);
        x += kw + gap;
      }
      y += kh + 12;
    }
    T.kb = tex(c);
    return T.kb;
  }

  function texSign(main, sub, badge, darkTheme) {
    var key = "sign_" + main + "_" + sub;
    if (T[key]) return T[key];
    var c = cvs(1024, 256), g = g2(c);
    var grd = g.createLinearGradient(0, 0, 1024, 256);
    if (darkTheme) {
      grd.addColorStop(0, "#101A2E"); grd.addColorStop(1, "#1C2B47");
    } else {
      grd.addColorStop(0, "#012A72"); grd.addColorStop(1, "#0B4EB2");
    }
    g.fillStyle = grd; g.fillRect(0, 0, 1024, 256);
    g.strokeStyle = "rgba(232,194,122,0.92)"; g.lineWidth = 7; rr(g, 14, 14, 996, 228, 16); g.stroke();
    g.fillStyle = darkTheme ? "#F0CA7E" : "#FFFFFF";
    g.font = "700 84px " + (darkTheme ? FONT : FONT_SERIF);
    g.textAlign = "left"; g.textBaseline = "middle";
    g.fillText(main, 64, 108);
    g.fillStyle = darkTheme ? "#FFFFFF" : "#E8C478";
    g.font = "600 36px " + FONT;
    g.fillText(sub, 68, 188);
    if (badge) {
      g.fillStyle = "#FFFFFF"; rr(g, 816, 44, 164, 168, 16); g.fill();
      drawQR(g, 830, 56, 136, { seed: 8811 });
    }
    T[key] = tex(c);
    return T[key];
  }

  function texFactorySign() {
    if (T.facSign) return T.facSign;
    var c = cvs(1280, 256), g = g2(c);
    var grd = g.createLinearGradient(0, 0, 1280, 0);
    grd.addColorStop(0, "#012C76"); grd.addColorStop(1, "#0B4EB2");
    g.fillStyle = grd; g.fillRect(0, 0, 1280, 256);
    g.fillStyle = "#E8C27A"; g.fillRect(0, 238, 1280, 18);
    g.fillStyle = "#FFFFFF"; g.font = "700 74px " + FONT_SERIF; g.textAlign = "center"; g.textBaseline = "middle";
    g.fillText("乳业智能生产基地", 640, 104);
    g.fillStyle = "#E8C784"; g.font = "600 36px " + FONT;
    g.fillText("发货赋码关联中心 · 瓶码 / 箱码 ↔ 发货单", 640, 186);
    T.facSign = tex(c);
    return T.facSign;
  }

  function texShipDoc() {
    if (T.shipDoc) return T.shipDoc;
    var c = cvs(960, 620), g = g2(c);
    g.fillStyle = "#FFFFFF"; rr(g, 0, 0, 960, 620, 28); g.fill();
    g.strokeStyle = "#BE9748"; g.lineWidth = 8; rr(g, 8, 8, 944, 604, 24); g.stroke();
    // 顶部深蓝标头
    g.fillStyle = "#013285"; rr(g, 20, 20, 920, 104, 18); g.fill();
    g.fillStyle = "#FFFFFF"; g.font = "700 48px " + FONT; g.textAlign = "left"; g.textBaseline = "middle";
    g.fillText("工厂出库发货单", 56, 72);
    g.fillStyle = "#E8C784"; g.font = "700 32px " + FONT; g.textAlign = "right";
    g.fillText("瓶码 / 箱码 ↔ 发货信息", 904, 74);
    g.textAlign = "left";

    var rows = [
      ["发货单号", "FH-20261126-0018"],
      ["关联层级", "瓶码 → 箱码 → 托盘码"],
      ["发货数量", "1 托 / 24 箱（576 瓶）"],
      ["目标渠道", "华东大区经销商中心"],
      ["关联状态", "✓ 已完成数据绑定"]
    ];
    for (var i = 0; i < rows.length; i++) {
      var ry = 186 + i * 74;
      g.fillStyle = "#697A8D"; g.font = "600 30px " + FONT;
      g.fillText(rows[i][0], 56, ry);
      g.fillStyle = i === 4 ? "#15803D" : "#0A2240";
      g.font = (i === 4 || i === 1 ? "700 " : "600 ") + "32px " + FONT;
      g.fillText(rows[i][1], 220, ry);
      if (i < 4) {
        g.strokeStyle = "rgba(1,56,149,0.1)"; g.lineWidth = 2;
        g.beginPath(); g.moveTo(56, ry + 36); g.lineTo(660, ry + 36); g.stroke();
      }
    }
    // 右侧二维码
    g.fillStyle = "#F5F8FC"; rr(g, 696, 166, 224, 276, 18); g.fill();
    drawQR(g, 718, 184, 180, { seed: 9021 });
    g.fillStyle = "#013895"; g.font = "700 24px " + FONT; g.textAlign = "center";
    g.fillText("出库核验码", 808, 404);
    // 印章效果
    g.strokeStyle = "rgba(190,151,72,0.85)"; g.lineWidth = 5;
    g.beginPath(); g.arc(808, 520, 56, 0, Math.PI * 2); g.stroke();
    g.fillStyle = "#BE9748"; g.font = "700 26px " + FONT;
    g.fillText("已关联", 808, 522);
    T.shipDoc = tex(c);
    return T.shipDoc;
  }

  function texRegCard() {
    if (T.regCard) return T.regCard;
    var c = cvs(900, 620), g = g2(c);
    g.fillStyle = "#FFFFFF"; rr(g, 0, 0, 900, 620, 28); g.fill();
    g.strokeStyle = "#0A4BA8"; g.lineWidth = 8; rr(g, 8, 8, 884, 604, 24); g.stroke();
    g.fillStyle = "#013285"; rr(g, 20, 20, 860, 108, 18); g.fill();
    g.fillStyle = "#FFFFFF"; g.font = "700 46px " + FONT; g.textAlign = "left"; g.textBaseline = "middle";
    g.fillText("促销员注册与审核", 54, 74);
    g.fillStyle = "#16A34A"; rr(g, 634, 44, 214, 60, 30); g.fill();
    g.fillStyle = "#FFFFFF"; g.font = "700 30px " + FONT; g.textAlign = "center";
    g.fillText("✓ 审核生效", 741, 75);
    g.textAlign = "left";

    var steps = [
      ["01", "提交手机号 / 现饮门店资质", true],
      ["02", "区域督导线上审核通过", true],
      ["03", "账号激活生效 · 开放扫码权限", true],
      ["04", "扫码领促销激励 · 实时到账", true]
    ];
    for (var i = 0; i < steps.length; i++) {
      var sy = 194 + i * 100;
      g.fillStyle = i === 2 ? "rgba(1,56,149,0.09)" : "#F7FAFD";
      rr(g, 44, sy - 38, 812, 78, 16); g.fill();
      g.fillStyle = i >= 2 ? "#013895" : "#BE9748";
      rr(g, 62, sy - 22, 68, 44, 12); g.fill();
      g.fillStyle = "#FFFFFF"; g.font = "700 26px " + FONT; g.textAlign = "center";
      g.fillText(steps[i][0], 96, sy + 1);
      g.textAlign = "left";
      g.fillStyle = i >= 2 ? "#013285" : "#2D3D4E";
      g.font = (i >= 2 ? "700 " : "600 ") + "32px " + FONT;
      g.fillText(steps[i][1], 154, sy + 1);
      g.fillStyle = "#16A34A"; g.beginPath(); g.arc(810, sy, 22, 0, Math.PI * 2); g.fill();
      g.strokeStyle = "#FFFFFF"; g.lineWidth = 6; g.lineCap = "round"; g.lineJoin = "round";
      g.beginPath(); g.moveTo(799, sy); g.lineTo(807, sy + 8); g.lineTo(822, sy - 8); g.stroke();
    }
    T.regCard = tex(c);
    return T.regCard;
  }

  function texDimCard(kind) {
    var key = "dimCard_" + kind;
    if (T[key]) return T[key];
    var data = [
      { title: "产品维度", sub: "按 SKU / 瓶型配置", badge: "SKU", accent: "#013895" },
      { title: "区域维度", sub: "按省 / 市 / 战区定向", badge: "GEO", accent: "#BE9748" },
      { title: "销售通路", sub: "零售商超 / 现饮餐饮", badge: "CH", accent: "#0A66C2" },
      { title: "用户分层", sub: "店长 / 消费者 / 促销员", badge: "USR", accent: "#B87A2B" }
    ][kind];
    var c = cvs(640, 220), g = g2(c);
    g.fillStyle = "#FFFFFF"; rr(g, 0, 0, 640, 220, 28); g.fill();
    g.strokeStyle = data.accent; g.lineWidth = 8; rr(g, 6, 6, 628, 208, 24); g.stroke();
    // 左侧色块徽标
    g.fillStyle = data.accent; rr(g, 24, 28, 126, 164, 20); g.fill();
    g.fillStyle = "#FFFFFF"; g.font = "700 42px " + FONT; g.textAlign = "center"; g.textBaseline = "middle";
    g.fillText(data.badge, 87, 112);
    // 右侧文字
    g.textAlign = "left";
    g.fillStyle = "#08244E"; g.font = "700 54px " + FONT;
    g.fillText(data.title, 180, 82);
    g.fillStyle = "#516377"; g.font = "500 30px " + FONT;
    g.fillText(data.sub, 180, 152);
    T[key] = tex(c);
    return T[key];
  }

  function texCoupon(title, sub, tag, accent) {
    var key = "cp_" + title;
    if (T[key]) return T[key];
    var c = cvs(820, 340), g = g2(c);
    g.fillStyle = "#FFFFFF"; rr(g, 0, 0, 820, 340, 28); g.fill();
    g.strokeStyle = accent; g.lineWidth = 8; rr(g, 6, 6, 808, 328, 24); g.stroke();
    g.fillStyle = accent; rr(g, 14, 14, 210, 312, 18); g.fill();
    g.fillStyle = "#FFFFFF"; g.font = "700 42px " + FONT; g.textAlign = "center"; g.textBaseline = "middle";
    g.fillText(tag, 119, 134);
    g.fillStyle = "rgba(255,255,255,0.85)"; g.font = "600 26px " + FONT;
    g.fillText("定向下发", 119, 206);
    g.textAlign = "left";
    g.fillStyle = "#013285"; g.font = "700 66px " + FONT;
    g.fillText(title, 260, 126);
    g.fillStyle = "#4D6073"; g.font = "600 34px " + FONT;
    g.fillText(sub, 260, 224);
    T[key] = tex(c);
    return T[key];
  }

  /* ========== 2. 几何工具 ========== */
  function roundedRectShape(w, h, r) {
    r = Math.min(r, w / 2 - 0.0002, h / 2 - 0.0002);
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
    bev = bev === undefined ? Math.min(0.012, r * 0.55) : bev;
    var shape = roundedRectShape(w - 2 * bev, h - 2 * bev, Math.max(0.002, r - bev));
    var geo = new THREE.ExtrudeGeometry(shape, {
      depth: Math.max(0.004, d - 2 * bev),
      bevelEnabled: bev > 0.0005,
      bevelThickness: bev, bevelSize: bev, bevelSegments: 3,
      curveSegments: 10, steps: 1
    });
    geo.center();
    geo.computeVertexNormals();
    return geo;
  }

  /* ========== 3. PBR 材质库 ========== */
  function M(opt) { return new THREE.MeshPhysicalMaterial(opt); }
  function plastic(color, rough) {
    return M({ color: color, roughness: rough === undefined ? 0.24 : rough, metalness: 0.02, clearcoat: 0.92, clearcoatRoughness: 0.12, envMapIntensity: 1.25 });
  }
  function metal(color, rough) {
    return M({ color: color, roughness: rough === undefined ? 0.24 : rough, metalness: 0.95, envMapIntensity: 1.45 });
  }
  function goldMat(rough) {
    return M({ color: 0xD6AE60, roughness: rough === undefined ? 0.24 : rough, metalness: 0.92, clearcoat: 0.5, clearcoatRoughness: 0.16, envMapIntensity: 1.55 });
  }
  function soft(color, rough) {
    return M({ color: color, roughness: rough === undefined ? 0.65 : rough, metalness: 0.0, envMapIntensity: 0.8 });
  }
  function glassMat(tint, opacity) {
    return M({ color: tint || 0xD4E8FA, roughness: 0.05, metalness: 0.05, transparent: true, opacity: opacity === undefined ? 0.22 : opacity, envMapIntensity: 1.5, clearcoat: 1.0, clearcoatRoughness: 0.04, side: THREE.DoubleSide, depthWrite: false });
  }

  /* ========== 4. 精雕工业部件 ========== */

  /* 4.1 摄影棚级多阶底座（带拉丝金饰环） */
  function makePedestal(r, h) {
    var g = new THREE.Group();
    var pts = [
      new THREE.Vector2(0.001, 0),
      new THREE.Vector2(r * 1.02, 0),
      new THREE.Vector2(r * 1.02, h * 0.24),
      new THREE.Vector2(r * 0.97, h * 0.34),
      new THREE.Vector2(r * 0.97, h * 0.88),
      new THREE.Vector2(r * 0.93, h),
      new THREE.Vector2(0.001, h)
    ];
    var body = new THREE.Mesh(new THREE.LatheGeometry(pts, 96),
      M({ color: 0xFFFFFF, roughness: 0.36, metalness: 0.02, clearcoat: 0.45, clearcoatRoughness: 0.28, envMapIntensity: 0.9 }));
    body.castShadow = true; body.receiveShadow = true;
    g.add(body);
    // 镶嵌金圈
    var ring = new THREE.Mesh(new THREE.TorusGeometry(r * 0.968, 0.011, 16, 96), goldMat(0.22));
    ring.rotation.x = Math.PI / 2;
    ring.position.y = h * 0.86;
    g.add(ring);
    // 底部柔和接触阴影
    g.add(makeContactShadow(r * 2.55, r * 2.55, 0.36));
    g.userData.topY = h;
    return g;
  }

  /* 4.2 精密瓶盖（真实防盗环 + 连接桥 + 96齿滚花 + 沉顶凹槽 + 可选空腔内码） */
  function makeCap(r, h, showInner) {
    var g = new THREE.Group();
    var pts = showInner ? [
      new THREE.Vector2(r * 0.84, h * 0.16), // 空腔内壁底（保留真实中空内凹，清晰展示内码）
      new THREE.Vector2(r * 0.84, 0.004),
      new THREE.Vector2(r * 1.03, 0.012),
      new THREE.Vector2(r * 1.03, h * 0.16),
      new THREE.Vector2(r * 0.94, h * 0.19),
      new THREE.Vector2(r * 0.94, h * 0.24),
      new THREE.Vector2(r * 1.01, h * 0.27),
      new THREE.Vector2(r * 1.0, h * 0.88),
      new THREE.Vector2(r * 0.96, h * 0.96),
      new THREE.Vector2(r * 0.88, h),
      new THREE.Vector2(0.001, h)
    ] : [
      new THREE.Vector2(0.001, 0.004),
      new THREE.Vector2(r * 0.88, 0.004),
      new THREE.Vector2(r * 1.03, 0.012), // 防盗环下沿
      new THREE.Vector2(r * 1.03, h * 0.16),
      new THREE.Vector2(r * 0.94, h * 0.19), // 防盗槽凹进
      new THREE.Vector2(r * 0.94, h * 0.24),
      new THREE.Vector2(r * 1.01, h * 0.27), // 主盖裙边
      new THREE.Vector2(r * 1.0, h * 0.88),
      new THREE.Vector2(r * 0.96, h * 0.96),
      new THREE.Vector2(r * 0.88, h),        // 顶缘倒角
      new THREE.Vector2(r * 0.82, h),
      new THREE.Vector2(r * 0.80, h - 0.014),// 沉顶凹台
      new THREE.Vector2(0.001, h - 0.014)
    ];
    var capGeo = new THREE.LatheGeometry(pts, 192);
    // 滚花区实体几何起伏
    var pos = capGeo.attributes.position;
    for (var i = 0; i < pos.count; i++) {
      var x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
      var rr0 = Math.sqrt(x * x + z * z);
      if (rr0 < r * 0.92) continue;
      if (y > h * 0.28 && y < h * 0.87) {
        var ang = Math.atan2(z, x);
        var k = 1 + Math.cos(ang * 72) * 0.014;
        pos.setX(i, x * k); pos.setZ(i, z * k);
      }
    }
    capGeo.computeVertexNormals();
    var bodyMat = plastic(0x0944A6, 0.2);
    bodyMat.normalMap = texKnurl();
    bodyMat.normalScale = new THREE.Vector2(0.85, 0.35);
    var body = new THREE.Mesh(capGeo, bodyMat);
    body.castShadow = true; body.receiveShadow = true;
    g.add(body);

    // 防盗环微小连接桥（12 枚高光桥点）
    var bridgeMat = plastic(0x0D54C4, 0.25);
    for (var b = 0; b < 12; b++) {
      var a = (b / 12) * Math.PI * 2;
      var br = new THREE.Mesh(new THREE.BoxGeometry(0.012, h * 0.08, 0.012), bridgeMat);
      br.position.set(Math.cos(a) * r * 0.97, h * 0.215, Math.sin(a) * r * 0.97);
      g.add(br);
    }

    // 顶面印刷标（精准贴合在沉顶凹台内）
    var top = new THREE.Mesh(new THREE.CircleGeometry(r * 0.81, 96),
      M({ map: texCapTop(), roughness: 0.3, metalness: 0.04, clearcoat: 0.7, clearcoatRoughness: 0.16 }));
    top.rotation.x = -Math.PI / 2;
    top.position.y = h - 0.011;
    top.receiveShadow = true;
    g.add(top);

    // 若需要展示「瓶盖内码」（翻开的中空瓶盖内部 + 亮白高精度内码）
    if (showInner) {
      var innerRim = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.84, r * 0.84, h * 0.72, 64, 1, true),
        M({ color: 0xE6EEF8, roughness: 0.4, metalness: 0.05, side: THREE.BackSide }));
      innerRim.position.y = h * 0.42;
      g.add(innerRim);
      var innerDisc = new THREE.Mesh(new THREE.CircleGeometry(r * 0.83, 64),
        M({ map: texCapInner(), roughness: 0.22, emissive: 0xFFFFFF, emissiveMap: texCapInner(), emissiveIntensity: 0.35 }));
      innerDisc.rotation.x = Math.PI / 2;
      innerDisc.position.y = h * 0.18;
      g.add(innerDisc);
    }
    g.userData.topY = h;
    return g;
  }

  /* 4.3 精密易拉罐（缩口颈肩 + 卷边沉盖 + 刻痕口 + 铆钉 + 立体镂空拉环） */
  function makeCan(r, h) {
    var g = new THREE.Group();
    var bodyH = h * 0.84;
    var baseH = h * 0.06;

    // 底部银色缩口底座
    var botPts = [
      new THREE.Vector2(0.001, 0.01),
      new THREE.Vector2(r * 0.74, 0.01),
      new THREE.Vector2(r * 0.82, 0.0),
      new THREE.Vector2(r * 0.90, baseH * 0.45),
      new THREE.Vector2(r, baseH)
    ];
    var botMesh = new THREE.Mesh(new THREE.LatheGeometry(botPts, 72), metal(0xD3DCE6, 0.24));
    botMesh.castShadow = true; botMesh.receiveShadow = true;
    g.add(botMesh);

    // 罐身圆柱（u=0.5 默认正对 +Z，微旋正对相机）
    var bodyGeo = new THREE.CylinderGeometry(r, r, bodyH, 84, 1, true);
    var body = new THREE.Mesh(bodyGeo,
      M({ map: texCanLabel(), roughness: 0.24, metalness: 0.44, clearcoat: 0.72, clearcoatRoughness: 0.14, envMapIntensity: 1.35 }));
    body.position.y = baseH + bodyH / 2;
    body.rotation.y = 0.08;
    body.castShadow = true; body.receiveShadow = true;
    g.add(body);

    // 顶部铝制缩口肩部 + 卷边 + 沉盖
    var neckY = baseH + bodyH;
    var topPts = [
      new THREE.Vector2(r, neckY),
      new THREE.Vector2(r * 0.96, neckY + h * 0.045),
      new THREE.Vector2(r * 0.87, neckY + h * 0.09),
      new THREE.Vector2(r * 0.89, h),
      new THREE.Vector2(r * 0.83, h),
      new THREE.Vector2(r * 0.81, h - 0.022),
      new THREE.Vector2(0.001, h - 0.022)
    ];
    var topMesh = new THREE.Mesh(new THREE.LatheGeometry(topPts, 84), metal(0xDCE4ED, 0.2));
    topMesh.castShadow = true; topMesh.receiveShadow = true;
    g.add(topMesh);

    // 罐盖刻痕开口（深色凹线椭圆）
    var score = new THREE.Mesh(new THREE.RingGeometry(r * 0.21, r * 0.24, 32), metal(0x8D99A8, 0.4));
    score.rotation.x = -Math.PI / 2;
    score.position.set(0, h - 0.02, r * 0.30);
    g.add(score);

    // 中央铝铆钉
    var rivet = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.075, r * 0.09, 0.018, 24), metal(0xEFF4FA, 0.16));
    rivet.position.set(0, h - 0.013, 0);
    g.add(rivet);

    // 立体拉环组件（绕铆钉可掀开动画）
    var tabGroup = new THREE.Group();
    tabGroup.position.set(0, h - 0.012, 0);
    var tabShape = new THREE.Shape();
    var tw = r * 0.34, tl = r * 0.72;
    tabShape.moveTo(-tw * 0.45, -tl * 0.25);
    tabShape.quadraticCurveTo(-tw * 0.55, tl * 0.35, 0, tl * 0.62);
    tabShape.quadraticCurveTo(tw * 0.55, tl * 0.35, tw * 0.45, -tl * 0.25);
    tabShape.quadraticCurveTo(0, -tl * 0.42, -tw * 0.45, -tl * 0.25);
    var hole = new THREE.Path();
    hole.absellipse(0, tl * 0.22, tw * 0.28, tl * 0.22, 0, Math.PI * 2, true, 0);
    tabShape.holes.push(hole);
    var tabGeo = new THREE.ExtrudeGeometry(tabShape, { depth: 0.012, bevelEnabled: true, bevelThickness: 0.004, bevelSize: 0.004, bevelSegments: 2 });
    tabGeo.rotateX(-Math.PI / 2);
    var tabMesh = new THREE.Mesh(tabGeo, metal(0xE8EEF5, 0.18));
    tabMesh.castShadow = true;
    tabGroup.add(tabMesh);
    g.add(tabGroup);

    g.userData.tab = tabGroup;
    g.userData.topY = h;
    return g;
  }

  /* 4.4 精雕瓦楞纸箱（无胶带遮挡二维码 + 3D 顶盖封条 + 法线纹理 + 可选开箱态） */
  function makeCarton(size, openFlaps) {
    var g = new THREE.Group();
    var w = size, h = size * 0.84, d = size * 0.88;
    var nMap = texCartonNormal();

    var bodyMat = M({ map: texCarton(2), normalMap: nMap, normalScale: new THREE.Vector2(0.35, 0.35), roughness: 0.82, metalness: 0.0, envMapIntensity: 0.55 });
    var body = new THREE.Mesh(roundedBox(w, h, d, size * 0.032, size * 0.01), bodyMat);
    body.castShadow = true; body.receiveShadow = true;
    g.add(body);

    // 正面外箱码印刷面（干净完整，绝无胶带遮挡！）
    var frontMat = M({ map: texCarton(0), normalMap: nMap, normalScale: new THREE.Vector2(0.18, 0.18), roughness: 0.72, metalness: 0.0, envMapIntensity: 0.55 });
    var faceF = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.94, h * 0.92), frontMat);
    faceF.position.set(0, 0, d / 2 + 0.002);
    g.add(faceF);

    // 两侧品牌印刷面
    var sideMat = M({ map: texCarton(1), normalMap: nMap, normalScale: new THREE.Vector2(0.22, 0.22), roughness: 0.78, metalness: 0.0, envMapIntensity: 0.55 });
    [-1, 1].forEach(function (sd) {
      var faceS = new THREE.Mesh(new THREE.PlaneGeometry(d * 0.92, h * 0.92), sideMat);
      faceS.rotation.y = sd * Math.PI / 2;
      faceS.position.set(sd * (w / 2 + 0.002), 0, 0);
      g.add(faceS);
    });

    if (openFlaps) {
      // 翻开的顶盖（展示「箱内码」）
      var innerWell = new THREE.Mesh(new THREE.BoxGeometry(w * 0.9, 0.02, d * 0.86), M({ color: 0x6E4F30, roughness: 0.9 }));
      innerWell.position.set(0, h / 2 - 0.005, 0);
      g.add(innerWell);
      // 翻起的后盖板，内侧印有高清箱内码
      var backFlap = new THREE.Group();
      backFlap.position.set(0, h / 2, -d / 2 + 0.01);
      backFlap.rotation.x = -0.35; // 向后微张，正面朝向镜头
      var flapSlab = new THREE.Mesh(roundedBox(w * 0.96, d * 0.58, 0.016, 0.01, 0.004), bodyMat);
      flapSlab.position.set(0, d * 0.29, 0);
      flapSlab.castShadow = true;
      backFlap.add(flapSlab);
      var innerCode = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.86, d * 0.52),
        M({ map: texCarton(3), roughness: 0.4, emissive: 0xFFFFFF, emissiveMap: texCarton(3), emissiveIntensity: 0.2 }));
      innerCode.position.set(0, d * 0.29, 0.011);
      backFlap.add(innerCode);
      g.add(backFlap);
      // 左右小侧翼
      [-1, 1].forEach(function (sd) {
        var sf = new THREE.Mesh(roundedBox(0.016, d * 0.34, d * 0.84, 0.008, 0.003), bodyMat);
        sf.position.set(sd * (w / 2 + 0.04), h / 2 + d * 0.13, 0);
        sf.rotation.z = -sd * 0.42;
        g.add(sf);
      });
    } else {
      // 仅在箱顶封口处贴半透明米金封箱胶带 + 微深翻盖缝
      var seam = new THREE.Mesh(new THREE.BoxGeometry(w * 0.98, 0.004, 0.008), M({ color: 0x7A5734, roughness: 0.9 }));
      seam.position.set(0, h / 2 + 0.001, 0);
      g.add(seam);
      var topTape = new THREE.Mesh(new THREE.BoxGeometry(w * 0.99, 0.005, d * 0.16),
        M({ color: 0xEEDDC0, roughness: 0.34, metalness: 0.02, transparent: true, opacity: 0.82, clearcoat: 0.5 }));
      topTape.position.set(0, h / 2 + 0.003, 0);
      g.add(topTape);
    }
    g.userData.h = h;
    return g;
  }

  /* 4.5 工业级标准木托盘（9块垫墩 + 7条顶板 + 托盘码标牌 + 精准 topY） */
  function makePallet(scale) {
    var g = new THREE.Group();
    var wm = M({ map: texWood(), normalMap: texWoodNormal(), normalScale: new THREE.Vector2(0.45, 0.45), roughness: 0.76, metalness: 0.0, envMapIntensity: 0.55 });
    var wmDark = M({ map: texWood(), color: 0xE6D3BC, roughness: 0.82, metalness: 0.0 });
    var W = 1.38, D = 1.24;
    // 3 条底板
    for (var b = 0; b < 3; b++) {
      var bot = new THREE.Mesh(roundedBox(W, 0.028, 0.16, 0.008, 0.004), wmDark);
      bot.position.set(0, 0.014, -0.48 + b * 0.48);
      bot.castShadow = true; bot.receiveShadow = true;
      g.add(bot);
    }
    // 9 块标准垫墩
    for (var ix = -1; ix <= 1; ix++) {
      for (var iz = -1; iz <= 1; iz++) {
        var blk = new THREE.Mesh(roundedBox(0.15, 0.095, 0.15, 0.01, 0.004), wmDark);
        blk.position.set(ix * 0.56, 0.028 + 0.0475, iz * 0.48);
        blk.castShadow = true; blk.receiveShadow = true;
        g.add(blk);
      }
    }
    // 3 条纵梁
    for (var st = -1; st <= 1; st++) {
      var str = new THREE.Mesh(roundedBox(0.14, 0.028, D, 0.008, 0.004), wm);
      str.position.set(st * 0.56, 0.123 + 0.014, 0);
      str.castShadow = true; str.receiveShadow = true;
      g.add(str);
    }
    // 6 条顶面铺板
    for (var i = 0; i < 6; i++) {
      var slat = new THREE.Mesh(roundedBox(W, 0.032, 0.165, 0.008, 0.004), wm);
      slat.position.set(0, 0.151 + 0.016, -0.525 + i * 0.21);
      slat.castShadow = true; slat.receiveShadow = true;
      g.add(slat);
    }
    // 前沿托盘码热敏标签板
    var lbl = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.18),
      M({ map: texPalletLabel(), roughness: 0.35, metalness: 0.02 }));
    lbl.position.set(0, 0.095, D / 2 + 0.004);
    g.add(lbl);

    var sc = scale || 1;
    g.scale.setScalar(sc);
    g.userData.topY = 0.183 * sc;
    return g;
  }

  /* 4.6 精致车轮（胎纹 + 深凹合金轮毂 + 6枚螺栓） */
  function makeWheel(r, w) {
    var g = new THREE.Group();
    var tireMat = M({ color: 0x1A1E25, roughness: 0.88, metalness: 0.02, envMapIntensity: 0.4 });
    var tire = new THREE.Mesh(new THREE.CylinderGeometry(r, r, w, 44), tireMat);
    tire.rotation.x = Math.PI / 2;
    tire.castShadow = true;
    g.add(tire);
    // 胎肩倒角环
    [-1, 1].forEach(function (sd) {
      var shoulder = new THREE.Mesh(new THREE.TorusGeometry(r * 0.88, r * 0.12, 12, 44), tireMat);
      shoulder.position.z = sd * (w * 0.42);
      g.add(shoulder);
    });
    // 合金轮辋
    var rim = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.58, r * 0.58, w * 1.03, 36), metal(0xCFD7E0, 0.25));
    rim.rotation.x = Math.PI / 2;
    g.add(rim);
    var innerRim = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.44, r * 0.44, w * 1.05, 32), metal(0x3D4652, 0.45));
    innerRim.rotation.x = Math.PI / 2;
    g.add(innerRim);
    var hub = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.18, r * 0.18, w * 1.12, 24), metal(0xB8C3CF, 0.28));
    hub.rotation.x = Math.PI / 2;
    g.add(hub);
    for (var i = 0; i < 6; i++) {
      var a = (i / 6) * Math.PI * 2;
      var lug = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.036, r * 0.036, w * 1.11, 10), metal(0xE8EEF5, 0.2));
      lug.rotation.x = Math.PI / 2;
      lug.position.set(Math.cos(a) * r * 0.31, Math.sin(a) * r * 0.31, 0);
      g.add(lug);
    }
    return g;
  }

  /* 4.7 旗舰冷链物流卡车（修正轮眉朝向 + 冷链机组 + 精致车头灯组与后视镜） */
  function makeTruck() {
    var g = new THREE.Group();
    var bodyPaint = M({ color: 0xFFFFFF, roughness: 0.22, metalness: 0.06, clearcoat: 0.92, clearcoatRoughness: 0.1, envMapIntensity: 1.2 });
    var cargoPaint = M({ color: 0xF7FAFE, roughness: 0.28, metalness: 0.05, clearcoat: 0.72, clearcoatRoughness: 0.16, envMapIntensity: 1.1 });
    var navyTrim = plastic(0x013895, 0.3);
    var darkTrim = M({ color: 0x26313E, roughness: 0.52, metalness: 0.32 });

    // 冷藏货箱
    var cargo = new THREE.Mesh(roundedBox(3.12, 1.62, 1.88, 0.05, 0.022), cargoPaint);
    cargo.position.set(0.72, 1.44, 0);
    cargo.castShadow = true; cargo.receiveShadow = true;
    g.add(cargo);
    // 顶部铝包边
    var roofRim = new THREE.Mesh(roundedBox(3.16, 0.06, 1.92, 0.02, 0.008), metal(0xDCE5EE, 0.32));
    roofRim.position.set(0.72, 2.26, 0);
    g.add(roofRim);
    // 下裙边蓝金护板
    var skirt = new THREE.Mesh(roundedBox(3.12, 0.14, 1.89, 0.02, 0.008), navyTrim);
    skirt.position.set(0.72, 0.67, 0);
    g.add(skirt);
    // 冷链制冷机组（位于货箱前额顶部）
    var fridge = new THREE.Mesh(roundedBox(0.38, 0.42, 1.24, 0.06, 0.018), bodyPaint);
    fridge.position.set(-0.98, 2.02, 0);
    fridge.castShadow = true;
    g.add(fridge);
    var fridgeGrille = new THREE.Mesh(roundedBox(0.05, 0.24, 0.92, 0.02, 0.006), darkTrim);
    fridgeGrille.position.set(-1.17, 2.02, 0);
    g.add(fridgeGrille);
    var fridgeLed = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.05, 0.16), M({ color: 0x38BDF8, emissive: 0x0EA5E9, emissiveIntensity: 2.2 }));
    fridgeLed.position.set(-1.19, 2.16, 0.36);
    g.add(fridgeLed);

    // 货箱两侧品牌涂装
    [1, -1].forEach(function (sd) {
      var panel = new THREE.Mesh(new THREE.PlaneGeometry(2.96, 1.32),
        M({ map: texTruckSide(), roughness: 0.28, metalness: 0.04, clearcoat: 0.65, envMapIntensity: 1.0 }));
      panel.position.set(0.72, 1.48, sd * 0.946);
      if (sd < 0) panel.rotation.y = Math.PI;
      g.add(panel);
    });

    // 驾驶室
    var cab = new THREE.Mesh(roundedBox(1.36, 1.42, 1.82, 0.14, 0.035), bodyPaint);
    cab.position.set(-1.62, 1.26, 0);
    cab.castShadow = true; cab.receiveShadow = true;
    g.add(cab);
    // 顶部空气导流罩
    var aero = new THREE.Mesh(roundedBox(0.92, 0.28, 1.66, 0.09, 0.024), bodyPaint);
    aero.position.set(-1.54, 2.06, 0);
    aero.rotation.z = 0.16;
    aero.castShadow = true;
    g.add(aero);

    // 前挡风玻璃（内嵌深色窗框 + 反光玻璃 + 双雨刷）
    var windFrame = new THREE.Mesh(roundedBox(0.1, 0.64, 1.64, 0.04, 0.01), darkTrim);
    windFrame.position.set(-2.24, 1.56, 0);
    windFrame.rotation.z = -0.16;
    g.add(windFrame);
    var windGlass = new THREE.Mesh(roundedBox(0.06, 0.56, 1.54, 0.03, 0.008),
      M({ color: 0x1D3550, roughness: 0.06, metalness: 0.2, clearcoat: 1.0, clearcoatRoughness: 0.04, envMapIntensity: 1.8 }));
    windGlass.position.set(-2.27, 1.56, 0);
    windGlass.rotation.z = -0.16;
    g.add(windGlass);
    // 双雨刷
    [-0.36, 0.22].forEach(function (wz) {
      var wiper = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.02, 0.44), darkTrim);
      wiper.position.set(-2.31, 1.32, wz);
      wiper.rotation.x = 0.14;
      g.add(wiper);
    });

    // 前脸进气格栅 + 品牌镀铬条 + LED 车灯
    var grille = new THREE.Mesh(roundedBox(0.08, 0.34, 1.22, 0.03, 0.008), darkTrim);
    grille.position.set(-2.3, 0.96, 0);
    g.add(grille);
    for (var gb = 0; gb < 3; gb++) {
      var bar = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.026, 1.12), metal(0xDCE4EC, 0.22));
      bar.position.set(-2.34, 0.87 + gb * 0.09, 0);
      g.add(bar);
    }
    var bumper = new THREE.Mesh(roundedBox(0.22, 0.24, 1.84, 0.05, 0.016), M({ color: 0xEEF3F8, roughness: 0.36, metalness: 0.15 }));
    bumper.position.set(-2.32, 0.62, 0);
    bumper.castShadow = true;
    g.add(bumper);
    [0.68, -0.68].forEach(function (zd) {
      var lamp = new THREE.Mesh(roundedBox(0.06, 0.15, 0.32, 0.025, 0.008),
        M({ color: 0xFFFBE8, emissive: 0xFFE9A8, emissiveIntensity: 2.2, roughness: 0.14 }));
      lamp.position.set(-2.31, 0.88, zd);
      g.add(lamp);
      var turn = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, 0.18),
        M({ color: 0xFFA726, emissive: 0xF59E0B, emissiveIntensity: 1.2, roughness: 0.2 }));
      turn.position.set(-2.32, 0.65, zd);
      g.add(turn);
    });

    // 侧窗、车门把手与双臂后视镜
    [1, -1].forEach(function (sd) {
      var sFrame = new THREE.Mesh(roundedBox(0.76, 0.52, 0.03, 0.04, 0.006), darkTrim);
      sFrame.position.set(-1.72, 1.56, sd * 0.91);
      g.add(sFrame);
      var sWin = new THREE.Mesh(new THREE.PlaneGeometry(0.66, 0.42),
        M({ color: 0x203954, roughness: 0.08, metalness: 0.25, clearcoat: 1.0, envMapIntensity: 1.7 }));
      sWin.position.set(-1.72, 1.56, sd * 0.928);
      if (sd < 0) sWin.rotation.y = Math.PI;
      g.add(sWin);
      var handle = new THREE.Mesh(roundedBox(0.18, 0.045, 0.04, 0.01, 0.004), metal(0xCFD7E0, 0.25));
      handle.position.set(-1.38, 1.18, sd * 0.92);
      g.add(handle);
      // 后视镜支架 + 镜体
      var arm = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.24, 10), darkTrim);
      arm.rotation.x = Math.PI / 2;
      arm.position.set(-2.06, 1.62, sd * 1.02);
      g.add(arm);
      var mir = new THREE.Mesh(roundedBox(0.11, 0.28, 0.06, 0.02, 0.008), darkTrim);
      mir.position.set(-2.08, 1.56, sd * 1.13);
      g.add(mir);
    });

    // 尾部双开门 + 锁杆 + LED 尾灯
    [0.45, -0.45].forEach(function (zd) {
      var dr = new THREE.Mesh(roundedBox(0.05, 1.48, 0.88, 0.015, 0.006), cargoPaint);
      dr.position.set(2.28, 1.44, zd);
      g.add(dr);
      var lock = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 1.36, 12), metal(0xB9C4CE, 0.3));
      lock.position.set(2.32, 1.44, zd * 0.5);
      g.add(lock);
      var tail = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.1, 0.28),
        M({ color: 0xEF4444, emissive: 0xDC2626, emissiveIntensity: 1.6, roughness: 0.2 }));
      tail.position.set(2.30, 0.66, zd * 1.4);
      g.add(tail);
    });

    // 底盘大梁 + 油箱 + 精准轮拱与四轮
    var chassis = new THREE.Mesh(roundedBox(4.2, 0.16, 1.18, 0.03, 0.01), darkTrim);
    chassis.position.set(-0.08, 0.54, 0);
    g.add(chassis);
    var tank = new THREE.Mesh(roundedBox(0.72, 0.28, 0.34, 0.06, 0.014), metal(0x9BA7B4, 0.34));
    tank.position.set(-0.22, 0.48, 0.72);
    g.add(tank);

    // 修正后的轮拱与车轮：TorusGeometry 默认在 XY 平面，无需旋转 Y 即可完美贴合车轮正上方！
    [[1.46, 1], [1.46, -1], [-1.62, 1], [-1.62, -1]].forEach(function (w) {
      var wh = makeWheel(0.42, 0.26);
      wh.position.set(w[0], 0.42, w[1] * 0.82);
      g.add(wh);
      // 轮眉精准沿 X-Y 平面包覆车轮上半圆
      var arch = new THREE.Mesh(new THREE.TorusGeometry(0.47, 0.048, 12, 32, Math.PI), darkTrim);
      arch.position.set(w[0], 0.42, w[1] * 0.91);
      g.add(arch);
    });
    return g;
  }

  /* 4.8 现代乳品智能工厂（不锈钢储奶罐 + 玻璃办公翼 + 装车月台 + 敞开卷帘门） */
  function makeFactory(scaleFactor) {
    var g = new THREE.Group();
    var wallMat = M({ color: 0xF9FBFD, roughness: 0.54, metalness: 0.04, envMapIntensity: 0.9 });
    var trimMat = M({ color: 0xE2EAF3, roughness: 0.5, metalness: 0.12 });
    var blueMat = plastic(0x013895, 0.35);

    // 混凝土月台基座
    var plinth = new THREE.Mesh(roundedBox(3.4, 0.16, 2.25, 0.03, 0.01), M({ color: 0xDCE5EF, roughness: 0.7 }));
    plinth.position.set(0, 0.08, 0); plinth.castShadow = true; plinth.receiveShadow = true;
    g.add(plinth);

    // 主车间厂房
    var hall = new THREE.Mesh(roundedBox(2.45, 1.38, 1.92, 0.04, 0.016), wallMat);
    hall.position.set(0.32, 0.85, -0.05); hall.castShadow = true; hall.receiveShadow = true;
    g.add(hall);
    // 顶部现代锯齿天窗檐口 + 蓝金女儿墙
    var fascia = new THREE.Mesh(roundedBox(2.56, 0.14, 2.02, 0.02, 0.008), blueMat);
    fascia.position.set(0.32, 1.60, -0.05); fascia.castShadow = true;
    g.add(fascia);
    var goldLine = new THREE.Mesh(new THREE.BoxGeometry(2.58, 0.026, 2.04), goldMat(0.24));
    goldLine.position.set(0.32, 1.52, -0.05);
    g.add(goldLine);
    // 锯齿采光天窗
    for (var s = 0; s < 3; s++) {
      var saw = new THREE.Mesh(roundedBox(0.62, 0.22, 1.66, 0.02, 0.006), trimMat);
      saw.position.set(-0.34 + s * 0.68, 1.72, -0.05);
      saw.rotation.z = 0.22;
      g.add(saw);
    }

    // 左侧两座高光不锈钢储奶罐（Silo）+ 顶部连接管桥
    [-1.24, -1.70].forEach(function (sx) {
      var silo = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.21, 1.52, 36), metal(0xDCE4ED, 0.18));
      silo.position.set(sx, 0.92, -0.35); silo.castShadow = true; silo.receiveShadow = true;
      g.add(silo);
      var cone = new THREE.Mesh(new THREE.ConeGeometry(0.215, 0.18, 36), metal(0xE8EFF6, 0.18));
      cone.position.set(sx, 1.77, -0.35);
      g.add(cone);
      var band = new THREE.Mesh(new THREE.TorusGeometry(0.212, 0.012, 10, 36), blueMat);
      band.rotation.x = Math.PI / 2; band.position.set(sx, 1.32, -0.35);
      g.add(band);
    });
    var pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 1.1, 16), metal(0xCFD8E2, 0.22));
    pipe.rotation.z = Math.PI / 2;
    pipe.position.set(-1.18, 1.48, -0.35);
    g.add(pipe);

    // 前立面控制室玻璃幕墙
    var glassBg = new THREE.Mesh(new THREE.PlaneGeometry(1.12, 0.56),
      M({ color: 0x1D4886, roughness: 0.12, metalness: 0.35, emissive: 0x3B82F6, emissiveIntensity: 0.18, clearcoat: 1.0 }));
    glassBg.position.set(-0.22, 1.04, 0.922);
    g.add(glassBg);
    for (var m = 0; m < 4; m++) {
      var mull = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.58, 0.025), metal(0xDCE4ED, 0.28));
      mull.position.set(-0.78 + m * 0.37, 1.04, 0.928);
      g.add(mull);
    }

    // 右侧敞开式发货月台卷帘门（带暖色内部灯光与装车雨棚）
    var bayFrame = new THREE.Mesh(roundedBox(0.88, 0.84, 0.08, 0.02, 0.006), blueMat);
    bayFrame.position.set(0.92, 0.58, 0.91);
    g.add(bayFrame);
    var bayInner = new THREE.Mesh(new THREE.PlaneGeometry(0.76, 0.74),
      M({ color: 0xFFECC6, emissive: 0xFFD995, emissiveIntensity: 0.45, roughness: 0.8 }));
    bayInner.position.set(0.92, 0.56, 0.955);
    g.add(bayInner);
    // 卷帘门顶部半收叶片
    for (var sl = 0; sl < 3; sl++) {
      var slat = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.055, 0.02), metal(0xCBD5E1, 0.35));
      slat.position.set(0.92, 0.88 - sl * 0.062, 0.962);
      g.add(slat);
    }
    var dockCanopy = new THREE.Mesh(roundedBox(1.06, 0.06, 0.46, 0.015, 0.006), trimMat);
    dockCanopy.position.set(0.92, 1.04, 1.12);
    dockCanopy.castShadow = true;
    g.add(dockCanopy);

    // 建筑立面主招牌（平贴女儿墙上方，绝不遮挡其他元素）
    var signBoard = new THREE.Mesh(roundedBox(2.26, 0.46, 0.08, 0.02, 0.006), blueMat);
    signBoard.position.set(0.32, 1.94, 0.86);
    signBoard.castShadow = true;
    g.add(signBoard);
    var signFace = new THREE.Mesh(new THREE.PlaneGeometry(2.18, 0.42),
      M({ map: texFactorySign(), roughness: 0.3, emissive: 0xFFFFFF, emissiveMap: texFactorySign(), emissiveIntensity: 0.16 }));
    signFace.position.set(0.32, 1.94, 0.905);
    g.add(signFace);

    if (scaleFactor) g.scale.setScalar(scaleFactor);
    return g;
  }

  /* 4.9 区域经销商仓储中心（区别于零售门店：敞开式物流卸货月台 + 内部立体货架纸箱） */
  function makeDistHub(scaleFactor) {
    var g = new THREE.Group();
    var wall = M({ color: 0xFAFBFD, roughness: 0.52, metalness: 0.03, envMapIntensity: 0.9 });
    var navy = plastic(0x01358C, 0.34);

    var plinth = new THREE.Mesh(roundedBox(2.96, 0.14, 1.96, 0.03, 0.01), M({ color: 0xDCE4EE, roughness: 0.7 }));
    plinth.position.y = 0.07; plinth.receiveShadow = true; plinth.castShadow = true;
    g.add(plinth);
    var body = new THREE.Mesh(roundedBox(2.8, 1.56, 1.76, 0.05, 0.016), wall);
    body.position.y = 0.92; body.castShadow = true; body.receiveShadow = true;
    g.add(body);
    var roof = new THREE.Mesh(roundedBox(2.94, 0.12, 1.9, 0.03, 0.01), navy);
    roof.position.y = 1.74; roof.castShadow = true;
    g.add(roof);
    var goldTrim = new THREE.Mesh(new THREE.BoxGeometry(2.95, 0.028, 1.91), goldMat(0.24));
    goldTrim.position.y = 1.66;
    g.add(goldTrim);

    // 招牌
    var sign = new THREE.Mesh(new THREE.PlaneGeometry(2.44, 0.56),
      M({ map: texSign("区域经销商", "扫码签收入库 · 向下级发货", true, false), roughness: 0.3, clearcoat: 0.5 }));
    sign.position.set(0, 1.38, 0.89);
    g.add(sign);

    // 左侧办公玻璃门
    var door = new THREE.Mesh(roundedBox(0.56, 0.98, 0.05, 0.02, 0.006), navy);
    door.position.set(-0.92, 0.62, 0.87);
    g.add(door);
    var dGlass = new THREE.Mesh(new THREE.PlaneGeometry(0.36, 0.56),
      M({ color: 0x1D4886, roughness: 0.1, metalness: 0.3, clearcoat: 1.0 }));
    dGlass.position.set(-0.92, 0.74, 0.90);
    g.add(dGlass);
    var handle = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.2, 12), goldMat(0.22));
    handle.position.set(-0.71, 0.62, 0.91);
    g.add(handle);

    // 右侧宽大敞开卸货仓门（内含可见的 3D 货架与堆码纸箱！）
    var bayBack = new THREE.Mesh(new THREE.PlaneGeometry(1.42, 0.88),
      M({ color: 0xEFE7D8, emissive: 0xFFE9C2, emissiveIntensity: 0.22, roughness: 0.85 }));
    bayBack.position.set(0.42, 0.58, 0.885);
    g.add(bayBack);
    // 货架立柱与层板
    var rackMat = metal(0x2F4766, 0.4);
    for (var rx = 0; rx < 3; rx++) {
      var post = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.84, 0.03), rackMat);
      post.position.set(-0.18 + rx * 0.6, 0.56, 0.90);
      g.add(post);
    }
    var shelf = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.026, 0.04), M({ color: 0xD97706, roughness: 0.5 }));
    shelf.position.set(0.42, 0.54, 0.90);
    g.add(shelf);
    // 货架上的迷你纸箱
    var miniBoxMat = M({ color: 0xC89F72, roughness: 0.8 });
    for (var mb = 0; mb < 6; mb++) {
      var bx = -0.02 + (mb % 3) * 0.42 + (mb > 2 ? 0.04 : 0);
      var by = mb < 3 ? 0.30 : 0.68;
      var box = new THREE.Mesh(roundedBox(0.26, 0.22, 0.14, 0.01, 0.004), miniBoxMat);
      box.position.set(bx, by, 0.88);
      g.add(box);
    }
    // 卷帘门框与雨棚
    var canopy = new THREE.Mesh(roundedBox(1.62, 0.06, 0.44, 0.015, 0.006), M({ color: 0xE6EEF7, roughness: 0.45 }));
    canopy.position.set(0.42, 1.05, 1.06); canopy.rotation.x = 0.12; canopy.castShadow = true;
    g.add(canopy);

    if (scaleFactor) g.scale.setScalar(scaleFactor);
    return g;
  }

  /* 4.10 精品零售终端门店（真实 3D 透明橱窗冷柜 + 内部陈列奶瓶 + 立体条纹遮阳篷） */
  function makeStore(scaleFactor) {
    var g = new THREE.Group();
    var wall = M({ color: 0xFCFDFD, roughness: 0.52, metalness: 0.02, envMapIntensity: 0.9 });
    var navy = plastic(0x013895, 0.3);

    var plinth = new THREE.Mesh(roundedBox(3.08, 0.12, 1.88, 0.03, 0.01), M({ color: 0xE1E9F2, roughness: 0.68 }));
    plinth.position.y = 0.06; plinth.receiveShadow = true; plinth.castShadow = true;
    g.add(plinth);
    var body = new THREE.Mesh(roundedBox(2.9, 1.72, 1.66, 0.05, 0.016), wall);
    body.position.y = 0.94; body.castShadow = true; body.receiveShadow = true;
    g.add(body);
    var cornice = new THREE.Mesh(roundedBox(3.04, 0.1, 1.8, 0.03, 0.01), M({ color: 0xE8F0F8, roughness: 0.5 }));
    cornice.position.y = 1.84; cornice.castShadow = true;
    g.add(cornice);

    // 品牌灯箱招牌
    var signBox = new THREE.Mesh(roundedBox(2.6, 0.58, 0.12, 0.02, 0.008), navy);
    signBox.position.set(0, 1.44, 0.84); signBox.castShadow = true;
    g.add(signBox);
    var sign = new THREE.Mesh(new THREE.PlaneGeometry(2.5, 0.52),
      M({ map: texSign("鲜奶坊", "社区冷链 · 零售终端", true, false), roughness: 0.28, emissive: 0xFFFFFF, emissiveMap: texSign("鲜奶坊", "社区冷链 · 零售终端", true, false), emissiveIntensity: 0.18 }));
    sign.position.set(0, 1.44, 0.905);
    g.add(sign);

    // 暖光灯带
    var strip = new THREE.Mesh(new THREE.BoxGeometry(2.56, 0.024, 0.024),
      M({ color: 0xFFF6DF, emissive: 0xFFE6AC, emissiveIntensity: 2.5 }));
    strip.position.set(0, 1.12, 0.89);
    g.add(strip);

    // 真实 3D 橱窗陈列冷柜（凹陷空间 + 3层货架 + 迷你蓝盖奶瓶 + 前置反光玻璃）
    var winBack = new THREE.Mesh(new THREE.PlaneGeometry(1.36, 0.88),
      M({ color: 0xFFF5E0, emissive: 0xFFE8B8, emissiveIntensity: 0.42, roughness: 0.7 }));
    winBack.position.set(0.56, 0.64, 0.84);
    g.add(winBack);
    for (var sh = 0; sh < 3; sh++) {
      var sy = 0.34 + sh * 0.25;
      var shBar = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.022, 0.08), M({ color: 0xFFFFFF, roughness: 0.3 }));
      shBar.position.set(0.56, sy, 0.86);
      g.add(shBar);
      for (var bt = 0; bt < 6; bt++) {
        var bx = 0.04 + bt * 0.205;
        var btl = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.036, 0.13, 12),
          M({ color: bt % 2 ? 0xFFFFFF : 0xDCEBFF, roughness: 0.22, clearcoat: 0.8 }));
        btl.position.set(bx, sy + 0.075, 0.865);
        g.add(btl);
        var bcap = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.025, 12), navy);
        bcap.position.set(bx, sy + 0.148, 0.865);
        g.add(bcap);
      }
    }
    var wGlass = new THREE.Mesh(new THREE.PlaneGeometry(1.38, 0.90), glassMat(0xDFF0FF, 0.18));
    wGlass.position.set(0.56, 0.64, 0.91);
    g.add(wGlass);
    var fMat = metal(0xDCE5EE, 0.32);
    [[0.56, 1.09, 1.44, 0.045], [0.56, 0.19, 1.44, 0.045], [-0.14, 0.64, 0.045, 0.94], [1.26, 0.64, 0.045, 0.94], [0.56, 0.64, 0.03, 0.90]].forEach(function (f) {
      var fr = new THREE.Mesh(roundedBox(f[2], f[3], 0.05, 0.01, 0.004), fMat);
      fr.position.set(f[0], f[1], 0.905);
      g.add(fr);
    });

    // 入口门
    var door = new THREE.Mesh(roundedBox(0.64, 1.02, 0.06, 0.02, 0.006), navy);
    door.position.set(-0.84, 0.63, 0.84); door.castShadow = true;
    g.add(door);
    var dWin = new THREE.Mesh(new THREE.PlaneGeometry(0.38, 0.56),
      M({ color: 0xFFEBC2, emissive: 0xFFD992, emissiveIntensity: 0.35, roughness: 0.2, clearcoat: 0.9 }));
    dWin.position.set(-0.84, 0.74, 0.875);
    g.add(dWin);
    var handle = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.24, 14), goldMat(0.2));
    handle.position.set(-0.58, 0.64, 0.89);
    g.add(handle);

    // 蓝白条纹遮阳篷
    var awning = new THREE.Group();
    var slatA = M({ color: 0x0948A8, roughness: 0.46 });
    var slatB = M({ color: 0xFFFFFF, roughness: 0.52 });
    var NS = 11, sw = 2.96 / NS;
    for (var i = 0; i < NS; i++) {
      var slat = new THREE.Mesh(roundedBox(sw * 0.98, 0.04, 0.56, 0.01, 0.004), i % 2 ? slatB : slatA);
      slat.position.set(-1.48 + sw * (i + 0.5), 0, 0.28);
      slat.castShadow = true;
      awning.add(slat);
    }
    var valance = new THREE.Mesh(roundedBox(2.96, 0.10, 0.03, 0.008, 0.003), slatA);
    valance.position.set(0, -0.06, 0.55);
    awning.add(valance);
    awning.position.set(0, 1.18, 0.84);
    awning.rotation.x = 0.20;
    g.add(awning);

    // 门口小绿植装饰
    var pot = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.08, 0.18, 18), M({ color: 0xCBD5E1, roughness: 0.6 }));
    pot.position.set(-1.32, 0.21, 0.96); g.add(pot);
    var bush = new THREE.Mesh(new THREE.SphereGeometry(0.14, 18, 14), soft(0x3E7B52, 0.72));
    bush.position.set(-1.32, 0.36, 0.96); bush.castShadow = true; g.add(bush);

    if (scaleFactor) g.scale.setScalar(scaleFactor);
    return g;
  }

  /* 4.11 现代轻奢现饮终端 BAR（深蓝灰 + 拉丝黄铜 + 暖光吊灯吧台 + 户外高脚饮品桌） */
  function makeBar(scaleFactor) {
    var g = new THREE.Group();
    var darkWall = M({ color: 0x182234, roughness: 0.42, metalness: 0.18, envMapIntensity: 1.0 });
    var brass = goldMat(0.24);

    var plinth = new THREE.Mesh(roundedBox(3.04, 0.12, 1.84, 0.03, 0.01), M({ color: 0x2A3548, roughness: 0.6 }));
    plinth.position.y = 0.06; plinth.receiveShadow = true; plinth.castShadow = true;
    g.add(plinth);
    var body = new THREE.Mesh(roundedBox(2.86, 1.72, 1.64, 0.05, 0.016), darkWall);
    body.position.y = 0.94; body.castShadow = true; body.receiveShadow = true;
    g.add(body);
    var cornice = new THREE.Mesh(roundedBox(2.98, 0.09, 1.76, 0.03, 0.01), M({ color: 0x0F1726, roughness: 0.4, metalness: 0.25 }));
    cornice.position.y = 1.84; g.add(cornice);
    var brassLine = new THREE.Mesh(new THREE.BoxGeometry(2.99, 0.03, 1.77), brass);
    brassLine.position.y = 1.78; g.add(brassLine);

    // 发光 BAR 招牌
    var sign = new THREE.Mesh(new THREE.PlaneGeometry(2.5, 0.52),
      M({ map: texSign("BAR", "现饮终端 · 餐饮 / 酒吧", false, true), roughness: 0.26, emissive: 0xFFFFFF, emissiveMap: texSign("BAR", "现饮终端 · 餐饮 / 酒吧", false, true), emissiveIntensity: 0.45 }));
    sign.position.set(0, 1.44, 0.835);
    g.add(sign);

    // 真实 3D 暖光吧台橱窗（吊灯 + 木吧台 + 背柜饮品瓶）
    var winBack = new THREE.Mesh(new THREE.PlaneGeometry(1.42, 0.88),
      M({ color: 0x3D2A1C, emissive: 0xB87333, emissiveIntensity: 0.32, roughness: 0.7 }));
    winBack.position.set(0.50, 0.64, 0.83);
    g.add(winBack);
    // 暖光吊灯 3 盏
    for (var l = 0; l < 3; l++) {
      var lx = 0.08 + l * 0.42;
      var cord = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.18, 8), brass);
      cord.position.set(lx, 0.99, 0.86); g.add(cord);
      var bulb = new THREE.Mesh(new THREE.SphereGeometry(0.048, 16, 12),
        M({ color: 0xFFF3D1, emissive: 0xFFB84D, emissiveIntensity: 2.6, roughness: 0.15 }));
      bulb.position.set(lx, 0.88, 0.86); g.add(bulb);
    }
    // 吧台台面 + 瓶罐陈列
    var counter = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.24, 0.1), M({ color: 0x5C3A21, roughness: 0.5 }));
    counter.position.set(0.50, 0.34, 0.86); g.add(counter);
    for (var b = 0; b < 5; b++) {
      var canM = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.12, 12), plastic(b % 2 ? 0x0A4BA8 : 0xD6AE60, 0.2));
      canM.position.set(0.02 + b * 0.24, 0.52, 0.86); g.add(canM);
    }
    var wGlass = new THREE.Mesh(new THREE.PlaneGeometry(1.44, 0.90), glassMat(0xFFEBD0, 0.16));
    wGlass.position.set(0.50, 0.64, 0.90); g.add(wGlass);
    // 黄铜窗框
    [[0.50, 1.09, 1.5, 0.04], [0.50, 0.19, 1.5, 0.04], [-0.23, 0.64, 0.04, 0.94], [1.23, 0.64, 0.04, 0.94]].forEach(function (f) {
      var fr = new THREE.Mesh(roundedBox(f[2], f[3], 0.05, 0.01, 0.004), brass);
      fr.position.set(f[0], f[1], 0.895); g.add(fr);
    });

    // 入口门
    var door = new THREE.Mesh(roundedBox(0.62, 1.02, 0.06, 0.02, 0.006), M({ color: 0x223048, roughness: 0.38, metalness: 0.28 }));
    door.position.set(-0.84, 0.63, 0.83); g.add(door);
    var handle = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.26, 14), brass);
    handle.position.set(-0.59, 0.64, 0.88); g.add(handle);

    // 户外高脚圆桌 + 易拉罐
    var tBase = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 0.03, 20), brass);
    tBase.position.set(1.26, 0.08, 1.12); g.add(tBase);
    var tLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.56, 14), brass);
    tLeg.position.set(1.26, 0.36, 1.12); g.add(tLeg);
    var tTop = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.032, 28), M({ color: 0x253247, roughness: 0.3, clearcoat: 0.7 }));
    tTop.position.set(1.26, 0.64, 1.12); tTop.castShadow = true; g.add(tTop);
    var bCan = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.11, 14), plastic(0x0A4BA8, 0.2));
    bCan.position.set(1.22, 0.71, 1.10); g.add(bCan);

    if (scaleFactor) g.scale.setScalar(scaleFactor);
    return g;
  }

  /* 4.12 旗舰智能手机（金属倒角中框 + 高清发光屏 + 可选激光扫描光锥） */
  function makePhone(uiMode, withBeam) {
    var g = new THREE.Group();
    var frame = new THREE.Mesh(roundedBox(0.76, 1.54, 0.078, 0.11, 0.018), metal(0x222B38, 0.26));
    frame.castShadow = true;
    g.add(frame);
    var bezel = new THREE.Mesh(roundedBox(0.72, 1.50, 0.084, 0.095, 0.012), M({ color: 0x060A10, roughness: 0.14, metalness: 0.25 }));
    g.add(bezel);
    var uiTex = texPhoneUI(uiMode || "scan");
    var scr = new THREE.Mesh(new THREE.PlaneGeometry(0.66, 1.42),
      M({ map: uiTex, roughness: 0.18, emissive: 0xFFFFFF, emissiveMap: uiTex, emissiveIntensity: 0.45, clearcoat: 0.8 }));
    scr.position.z = 0.044;
    g.add(scr);
    // 灵动岛
    var island = new THREE.Mesh(roundedBox(0.18, 0.042, 0.01, 0.02, 0.004), M({ color: 0x05080D, roughness: 0.2 }));
    island.position.set(0, 0.65, 0.046);
    g.add(island);
    // 金属侧键
    var btn = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.2, 0.028), metal(0x9AA5B2, 0.28));
    btn.position.set(0.386, 0.18, 0);
    g.add(btn);

    if (withBeam) {
      var cone = new THREE.Mesh(new THREE.ConeGeometry(0.46, 1.12, 32, 1, true),
        M({ color: 0x60A5FA, emissive: 0x3B82F6, emissiveIntensity: 1.0, transparent: true, opacity: 0.16, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending }));
      cone.rotation.x = Math.PI / 2;
      cone.position.set(0, 0, -0.60);
      g.add(cone);
      g.userData.scanCone = cone;
    }
    return g;
  }

  /* 4.13 精雕 CNC 铝合金笔记本（真实键盘纹理 + 金属倒角 + 1600px 营销云看板） */
  function makeLaptop() {
    var g = new THREE.Group();
    var alu = metal(0xDCE3EB, 0.26);
    var base = new THREE.Mesh(roundedBox(2.16, 0.072, 1.42, 0.06, 0.014), alu);
    base.position.y = 0.036; base.castShadow = true; base.receiveShadow = true;
    g.add(base);
    // 键盘槽 + 真实键帽贴图
    var kb = new THREE.Mesh(new THREE.PlaneGeometry(1.88, 0.78),
      M({ map: texKeyboard(), roughness: 0.48, metalness: 0.15, emissive: 0x60A5FA, emissiveIntensity: 0.04 }));
    kb.rotation.x = -Math.PI / 2;
    kb.position.set(0, 0.074, -0.18);
    g.add(kb);
    // 玻璃触控板
    var tp = new THREE.Mesh(roundedBox(0.62, 0.008, 0.36, 0.02, 0.003), metal(0xC7D0DA, 0.22));
    tp.position.set(0, 0.072, 0.44);
    g.add(tp);
    // 屏幕翻盖组件
    var lid = new THREE.Group();
    var lidBody = new THREE.Mesh(roundedBox(2.16, 1.36, 0.056, 0.055, 0.012), alu);
    lidBody.position.y = 0.68; lidBody.castShadow = true;
    lid.add(lidBody);
    var bezel = new THREE.Mesh(new THREE.PlaneGeometry(2.06, 1.26), M({ color: 0x0A0E14, roughness: 0.25 }));
    bezel.position.set(0, 0.68, 0.030);
    lid.add(bezel);
    var dashTex = texDash();
    var scr = new THREE.Mesh(new THREE.PlaneGeometry(1.96, 1.18),
      M({ map: dashTex, roughness: 0.18, emissive: 0xFFFFFF, emissiveMap: dashTex, emissiveIntensity: 0.56, clearcoat: 0.6 }));
    scr.position.set(0, 0.68, 0.032);
    lid.add(scr);
    // 顶部摄像头微点
    var cam = new THREE.Mesh(new THREE.CircleGeometry(0.016, 16), M({ color: 0x1E293B, roughness: 0.1 }));
    cam.position.set(0, 1.29, 0.033);
    lid.add(cam);
    lid.position.set(0, 0.03, -0.69);
    lid.rotation.x = -0.20;
    g.add(lid);
    var hinge = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 1.36, 20), metal(0x64748B, 0.35));
    hinge.rotation.z = Math.PI / 2;
    hinge.position.set(0, 0.06, -0.67);
    g.add(hinge);
    g.userData.lid = lid;
    return g;
  }

  /* 4.14 精致设计师风格立体角色模型（平滑车削身材 + 差异化着装 + 持机扫码姿态） */
  function makeFigure(kind, holdPhone) {
    var pal = {
      manager:  { coat: 0x16345E, inner: 0xFFFFFF, pant: 0x1F2D42, skin: 0xF0CCB0, hair: 0x1E1916, accent: 0xD6AE60 },
      consumer: { coat: 0xC96F42, inner: 0xFAF3E6, pant: 0x2F3D4F, skin: 0xF3D1B6, hair: 0x2A201A, accent: 0xF0D290 },
      promoter: { coat: 0x0A4EB2, inner: 0xFFFFFF, pant: 0x1E2A3A, skin: 0xF1CDB2, hair: 0x221B17, accent: 0xE8C27A },
      dealer:   { coat: 0x2A4A6E, inner: 0xE2ECF6, pant: 0x1E2938, skin: 0xECC6A8, hair: 0x1B1714, accent: 0xD6AE60 }
    }[kind] || { coat: 0x16345E, inner: 0xFFFFFF, pant: 0x1F2D42, skin: 0xF0CCB0, hair: 0x1E1916, accent: 0xD6AE60 };

    var g = new THREE.Group();
    var coatM = M({ color: pal.coat, roughness: 0.56, clearcoat: 0.12 });
    var innerM = soft(pal.inner, 0.6);
    var pantM = soft(pal.pant, 0.64);
    var skinM = M({ color: pal.skin, roughness: 0.46, clearcoat: 0.08 });
    var hairM = M({ color: pal.hair, roughness: 0.55, clearcoat: 0.15 });
    var shoeM = M({ color: 0x181E26, roughness: 0.42, clearcoat: 0.25 });

    // 平滑车削躯干（肩宽腰收，告别方木块！）
    var torsoPts = [
      new THREE.Vector2(0.001, 0.0),
      new THREE.Vector2(0.092, 0.0),
      new THREE.Vector2(0.088, 0.08),
      new THREE.Vector2(0.108, 0.24),
      new THREE.Vector2(0.114, 0.31),
      new THREE.Vector2(0.072, 0.34),
      new THREE.Vector2(0.001, 0.34)
    ];
    var torso = new THREE.Mesh(new THREE.LatheGeometry(torsoPts, 28), coatM);
    torso.scale.set(1.04, 1.0, 0.68);
    torso.position.y = 0.44;
    torso.castShadow = true;
    g.add(torso);

    // 衬衫内领 & 领带 / 工牌挂绳
    var shirt = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.06, 0.1, 18), innerM);
    shirt.position.set(0, 0.72, 0.025);
    g.add(shirt);
    if (kind === "promoter") {
      // 促销员胸前品牌工牌 + 金色挂绳
      var badge = new THREE.Mesh(roundedBox(0.056, 0.072, 0.012, 0.008, 0.003), goldMat(0.25));
      badge.position.set(0.036, 0.62, 0.076);
      g.add(badge);
    } else {
      var tie = new THREE.Mesh(roundedBox(0.028, 0.15, 0.014, 0.006, 0.003), M({ color: pal.accent, roughness: 0.38, metalness: 0.2 }));
      tie.position.set(0, 0.62, 0.074);
      g.add(tie);
    }

    // 双腿与圆润鞋履（CapsuleGeometry 流畅过渡）
    [-1, 1].forEach(function (sd) {
      var leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.042, 0.33, 8, 16), pantM);
      leg.position.set(sd * 0.052, 0.24, 0);
      leg.castShadow = true;
      g.add(leg);
      var shoe = new THREE.Mesh(roundedBox(0.076, 0.048, 0.145, 0.024, 0.01), shoeM);
      shoe.position.set(sd * 0.052, 0.026, 0.028);
      shoe.castShadow = true;
      g.add(shoe);
    });

    // 左臂自然垂落
    var armL = new THREE.Mesh(new THREE.CapsuleGeometry(0.033, 0.24, 8, 14), coatM);
    armL.position.set(-0.132, 0.60, 0.01);
    armL.rotation.z = -0.14;
    armL.castShadow = true;
    g.add(armL);
    var handL = new THREE.Mesh(new THREE.SphereGeometry(0.033, 14, 12), skinM);
    handL.position.set(-0.154, 0.45, 0.02);
    g.add(handL);

    // 右臂：若持手机扫码则优雅前伸，手持迷你亮屏手机！
    if (holdPhone) {
      var armR = new THREE.Mesh(new THREE.CapsuleGeometry(0.033, 0.22, 8, 14), coatM);
      armR.position.set(0.128, 0.62, 0.09);
      armR.rotation.x = -1.05;
      armR.rotation.z = 0.12;
      armR.castShadow = true;
      g.add(armR);
      var handR = new THREE.Mesh(new THREE.SphereGeometry(0.033, 14, 12), skinM);
      handR.position.set(0.135, 0.62, 0.22);
      g.add(handR);
      var miniPhone = new THREE.Mesh(roundedBox(0.075, 0.135, 0.014, 0.012, 0.004), metal(0x1E293B, 0.25));
      miniPhone.position.set(0.135, 0.65, 0.245);
      miniPhone.rotation.x = -0.35;
      g.add(miniPhone);
      var miniScr = new THREE.Mesh(new THREE.PlaneGeometry(0.064, 0.12),
        M({ color: 0x93C5FD, emissive: 0x3B82F6, emissiveIntensity: 0.9 }));
      miniScr.position.set(0.135, 0.652, 0.236);
      miniScr.rotation.x = -0.35; miniScr.rotation.y = Math.PI;
      g.add(miniScr);
    } else {
      var armR2 = new THREE.Mesh(new THREE.CapsuleGeometry(0.033, 0.24, 8, 14), coatM);
      armR2.position.set(0.132, 0.60, 0.01);
      armR2.rotation.z = 0.14;
      armR2.castShadow = true;
      g.add(armR2);
      var handR2 = new THREE.Mesh(new THREE.SphereGeometry(0.033, 14, 12), skinM);
      handR2.position.set(0.154, 0.45, 0.02);
      g.add(handR2);
    }

    // 颈部 + 圆润头部 + 柔和立体发型
    var neck = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.038, 0.06, 16), skinM);
    neck.position.y = 0.79;
    g.add(neck);
    var head = new THREE.Mesh(new THREE.SphereGeometry(0.088, 32, 24), skinM);
    head.position.y = 0.885; head.castShadow = true;
    g.add(head);
    var hair = new THREE.Mesh(new THREE.SphereGeometry(0.094, 32, 20, 0, Math.PI * 2, 0, Math.PI * 0.56), hairM);
    hair.position.set(0, 0.896, -0.008);
    hair.rotation.x = -0.18;
    g.add(hair);
    // 接地微影
    g.add(makeContactShadow(0.46, 0.46, 0.28));
    return g;
  }

  /* 4.15 轻奢礼盒（分体盒盖 + 缎带 + 立体蝴蝶结） */
  function makeGift(size, accentColor) {
    var g = new THREE.Group();
    var boxMat = M({ color: accentColor || 0xD5AC5C, roughness: 0.24, metalness: 0.72, clearcoat: 0.65, clearcoatRoughness: 0.16, envMapIntensity: 1.5 });
    var ribMat = M({ color: 0xFFFFFF, roughness: 0.34, metalness: 0.08, clearcoat: 0.5 });
    var h = size * 0.82;
    var base = new THREE.Mesh(roundedBox(size, h * 0.78, size, size * 0.06, size * 0.015), boxMat);
    base.position.y = h * 0.39; base.castShadow = true; base.receiveShadow = true;
    g.add(base);
    var lid = new THREE.Mesh(roundedBox(size * 1.06, h * 0.26, size * 1.06, size * 0.06, size * 0.015), boxMat);
    lid.position.y = h * 0.88; lid.castShadow = true;
    g.add(lid);
    var r1 = new THREE.Mesh(roundedBox(size * 0.14, h * 1.03, size * 1.07, 0.006, 0.002), ribMat);
    r1.position.y = h * 0.51; g.add(r1);
    var r2 = new THREE.Mesh(roundedBox(size * 1.07, h * 1.03, size * 0.14, 0.006, 0.002), ribMat);
    r2.position.y = h * 0.51; g.add(r2);
    var bow = new THREE.Mesh(new THREE.TorusKnotGeometry(size * 0.13, size * 0.032, 64, 12, 2, 3), ribMat);
    bow.position.y = h * 1.08; bow.castShadow = true;
    g.add(bow);
    return g;
  }

  /* 4.16 接地接触阴影贴片 */
  function makeContactShadow(w, d, opacity) {
    if (!T.shadow) {
      var c = cvs(256, 256), g = g2(c);
      var grd = g.createRadialGradient(128, 128, 6, 128, 128, 124);
      grd.addColorStop(0, "rgba(48,36,22,0.44)");
      grd.addColorStop(0.45, "rgba(48,36,22,0.16)");
      grd.addColorStop(0.75, "rgba(48,36,22,0.04)");
      grd.addColorStop(1, "rgba(48,36,22,0)");
      g.fillStyle = grd; g.fillRect(0, 0, 256, 256);
      T.shadow = tex(c);
    }
    var m = new THREE.Mesh(new THREE.PlaneGeometry(w, d),
      new THREE.MeshBasicMaterial({ map: T.shadow, transparent: true, opacity: opacity === undefined ? 0.5 : opacity, depthWrite: false }));
    m.rotation.x = -Math.PI / 2;
    m.position.y = 0.004;
    return m;
  }

  /* 4.17 优雅曲线数据光弧（3D TubeGeometry + 流动能量光珠 + 立体方向箭头） */
  function makeFlowArc(pStart, pEnd, arcHeight, colorHex) {
    var g = new THREE.Group();
    var mid = new THREE.Vector3().addVectors(pStart, pEnd).multiplyScalar(0.5);
    mid.y += arcHeight;
    var curve = new THREE.QuadraticBezierCurve3(pStart.clone(), mid, pEnd.clone());
    var col = colorHex || 0xD6AE60;
    var tubeGeo = new THREE.TubeGeometry(curve, 44, 0.012, 10, false);
    var tubeMat = M({ color: col, roughness: 0.2, metalness: 0.85, emissive: col, emissiveIntensity: 0.42, transparent: true, opacity: 0.92 });
    var tube = new THREE.Mesh(tubeGeo, tubeMat);
    g.add(tube);

    // 终点立体箭头
    var dir = curve.getTangent(0.98).normalize();
    var arrow = new THREE.Mesh(new THREE.ConeGeometry(0.042, 0.11, 18), tubeMat);
    arrow.position.copy(pEnd);
    arrow.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
    g.add(arrow);

    // 2 颗流动光珠
    var pulses = [];
    for (var i = 0; i < 2; i++) {
      var orb = new THREE.Mesh(new THREE.SphereGeometry(0.032, 16, 12),
        M({ color: 0xFFF7DC, emissive: col, emissiveIntensity: 2.2, roughness: 0.1 }));
      g.add(orb);
      pulses.push(orb);
    }

    g.userData.curve = curve;
    g.userData.pulses = pulses;
    g.userData.tube = tube;
    g.userData.arrow = arrow;
    g.userData.update = function (prog, tm) {
      var p = Math.max(0, Math.min(1, prog));
      g.visible = p > 0.01;
      tubeMat.opacity = p * 0.92;
      arrow.visible = p > 0.72;
      pulses.forEach(function (orb, idx) {
        var u = ((tm * 0.45 + idx * 0.5) % 1);
        orb.position.copy(curve.getPoint(u));
        orb.visible = p > 0.35;
        orb.scale.setScalar(0.75 + Math.sin(u * Math.PI) * 0.45);
      });
    };
    return g;
  }

  /* 4.18 扫描光环 */
  function makeScanRing(radius, colorHex) {
    var g = new THREE.Group();
    var col = colorHex || 0xD6AE60;
    var ring = new THREE.Mesh(new THREE.TorusGeometry(radius, 0.013, 14, 96),
      M({ color: col, roughness: 0.18, metalness: 0.9, emissive: col, emissiveIntensity: 0.75, transparent: true, opacity: 0.95 }));
    ring.rotation.x = Math.PI / 2;
    g.add(ring);
    var disc = new THREE.Mesh(new THREE.CircleGeometry(radius, 64),
      M({ color: 0x60A5FA, transparent: true, opacity: 0.14, emissive: 0x3B82F6, emissiveIntensity: 0.5, side: THREE.DoubleSide, depthWrite: false }));
    disc.rotation.x = -Math.PI / 2;
    g.add(disc);
    g.userData.ring = ring;
    g.userData.disc = disc;
    return g;
  }

  /* 4.19 建筑级精雕 3D 标注牌（含纤细金色牵引针 + 锚点圆环，绝不浮空杂乱） */
  function makeCallout(text, sub, w, pinLen) {
    var g = new THREE.Group();
    var c = cvs(1024, sub ? 276 : 204), ctx = g2(c);
    var H = c.height;
    ctx.clearRect(0, 0, 1024, H);
    // 柔阴影
    ctx.fillStyle = "rgba(8,26,64,0.16)";
    rr(ctx, 14, 16, 996, H - 24, 30); ctx.fill();
    // 深蓝磨砂底卡
    var bg = ctx.createLinearGradient(0, 0, 1024, H);
    bg.addColorStop(0, "rgba(1,44,118,0.96)"); bg.addColorStop(1, "rgba(9,68,162,0.94)");
    ctx.fillStyle = bg;
    rr(ctx, 8, 8, 1004, H - 24, 28); ctx.fill();
    // 金色精描边 + 左侧金饰条
    ctx.strokeStyle = "rgba(232,196,120,0.92)"; ctx.lineWidth = 6;
    rr(ctx, 8, 8, 1004, H - 24, 28); ctx.stroke();
    ctx.fillStyle = "#E8C478";
    rr(ctx, 28, 34, 14, H - 76, 7); ctx.fill();

    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "700 " + (sub ? "94px " : "100px ") + FONT;
    ctx.fillText(text, 526, sub ? 98 : H / 2 - 2);
    if (sub) {
      ctx.fillStyle = "#F0CE86";
      ctx.font = "600 48px " + FONT;
      ctx.fillText(sub, 526, 194);
    }
    var t = tex(c);
    var pw = w || 0.92, ph = pw * (H / 1024);
    var mat = new THREE.MeshBasicMaterial({ map: t, transparent: true, side: THREE.DoubleSide, depthWrite: false });
    var plaque = new THREE.Mesh(new THREE.PlaneGeometry(pw, ph), mat);
    plaque.position.y = (pinLen || 0.36) + ph / 2;
    BILLBOARDS.push(plaque);
    g.add(plaque);

    if (pinLen && pinLen > 0.02) {
      var stemMat = M({ color: 0xD6AE60, roughness: 0.25, metalness: 0.9, transparent: true, opacity: 0.88 });
      var stem = new THREE.Mesh(new THREE.CylinderGeometry(0.0055, 0.0055, pinLen, 8), stemMat);
      stem.position.y = pinLen / 2;
      g.add(stem);
      var dot = new THREE.Mesh(new THREE.SphereGeometry(0.022, 14, 10),
        M({ color: 0xF0CE86, emissive: 0xD6AE60, emissiveIntensity: 0.9, transparent: true, opacity: 0.95 }));
      g.add(dot);
      g.userData.stemMat = stemMat;
      g.userData.dotMat = dot.material;
    }
    g.userData.plaque = plaque;
    g.userData.mat = mat;
    g.userData.setOpacity = function (op) {
      mat.opacity = op;
      if (g.userData.stemMat) g.userData.stemMat.opacity = op * 0.85;
      if (g.userData.dotMat) g.userData.dotMat.opacity = op * 0.95;
      g.visible = op > 0.02;
    };
    return g;
  }

  /* 4.20 3D 实体浮空卡片（带金属厚度框与高清正反面） */
  function makeFloatCard(w, h, texMap, borderCol) {
    var g = new THREE.Group();
    var rim = new THREE.Mesh(roundedBox(w + 0.03, h + 0.03, 0.024, 0.035, 0.008),
      M({ color: borderCol || 0xD6AE60, roughness: 0.26, metalness: 0.72, transparent: true, opacity: 1 }));
    rim.castShadow = true;
    g.add(rim);
    var faceMat = M({ map: texMap, roughness: 0.32, metalness: 0.02, emissive: 0xFFFFFF, emissiveMap: texMap, emissiveIntensity: 0.24, transparent: true, opacity: 1 });
    var face = new THREE.Mesh(new THREE.PlaneGeometry(w, h), faceMat);
    face.position.z = 0.014;
    g.add(face);
    g.userData.setOpacity = function (op) {
      rim.material.opacity = op;
      faceMat.opacity = op;
      g.visible = op > 0.02;
    };
    return g;
  }

  function makeSparkles(count, spread) {
    var geo = new THREE.BufferGeometry();
    var pos = new Float32Array(count * 3);
    var R = rnd(4242);
    for (var i = 0; i < count; i++) {
      pos[i * 3] = (R() - 0.5) * spread;
      pos[i * 3 + 1] = R() * spread * 0.45 + 0.15;
      pos[i * 3 + 2] = (R() - 0.5) * spread * 0.7;
    }
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    return new THREE.Points(geo, new THREE.PointsMaterial({ color: 0xE8C27A, size: 0.032, transparent: true, opacity: 0.65, depthWrite: false, sizeAttenuation: true }));
  }

  /* ========== 5. 场景装配与渲染管线 ========== */
  window.P05Factory = function build() {
    var host = document.getElementById("p05-stage");
    if (!host) return null;
    var W = host.clientWidth || 1150, H = host.clientHeight || 566;
    var renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch (e) { return null; }
    MAX_ANISO = Math.min(16, renderer.capabilities.getMaxAnisotropy ? renderer.capabilities.getMaxAnisotropy() : 8);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(W, H, false);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.96;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block;cursor:grab";
    host.appendChild(renderer.domElement);

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(28, W / H, 0.1, 100);

    // 摄影棚高动态 HDRI 环境反射贴图
    var pmrem = new THREE.PMREMGenerator(renderer);
    (function () {
      var envScene = new THREE.Scene();
      var c = cvs(32, 256), gg = g2(c);
      var lg = gg.createLinearGradient(0, 0, 0, 256);
      lg.addColorStop(0.0, "#FFFFFF");
      lg.addColorStop(0.35, "#FFFDF8");
      lg.addColorStop(0.50, "#F3ECE0");
      lg.addColorStop(0.72, "#E3D8C6");
      lg.addColorStop(1.0, "#C4B7A3");
      gg.fillStyle = lg; gg.fillRect(0, 0, 32, 256);
      var t = tex(c); t.mapping = THREE.EquirectangularReflectionMapping;
      envScene.add(new THREE.Mesh(new THREE.SphereGeometry(40, 32, 32), new THREE.MeshBasicMaterial({ map: t, side: THREE.BackSide })));
      // 三块高反差影棚柔光箱，赋予金属/塑料精致高光带
      var softTop = new THREE.Mesh(new THREE.PlaneGeometry(22, 10), new THREE.MeshBasicMaterial({ color: 0xFFFFFF }));
      softTop.position.set(2, 16, 10); softTop.lookAt(0, 0, 0); envScene.add(softTop);
      var softWarm = new THREE.Mesh(new THREE.PlaneGeometry(12, 10), new THREE.MeshBasicMaterial({ color: 0xFFF0D0 }));
      softWarm.position.set(-16, 9, 4); softWarm.lookAt(0, 0, 0); envScene.add(softWarm);
      var softCool = new THREE.Mesh(new THREE.PlaneGeometry(14, 8), new THREE.MeshBasicMaterial({ color: 0xD2E8FF }));
      softCool.position.set(12, 6, -15); softCool.lookAt(0, 0, 0); envScene.add(softCool);
      scene.environment = pmrem.fromScene(envScene, 0.025).texture;
      if ("environmentIntensity" in scene) scene.environmentIntensity = 0.72;
      pmrem.dispose();
    })();

    // 三点影棚布光 + 真实阴影投射
    var key = new THREE.DirectionalLight(0xFFFDF8, 2.75);
    key.position.set(4.8, 8.2, 5.6);
    key.castShadow = true;
    key.shadow.mapSize.set(2048, 2048);
    key.shadow.camera.near = 1; key.shadow.camera.far = 26;
    key.shadow.camera.left = -5.6; key.shadow.camera.right = 5.6;
    key.shadow.camera.top = 5.0; key.shadow.camera.bottom = -5.0;
    key.shadow.bias = -0.00035; key.shadow.normalBias = 0.02;
    key.shadow.radius = 3.5;
    key.shadow.camera.updateProjectionMatrix();
    scene.add(key);

    var fill = new THREE.DirectionalLight(0xDCEBFF, 0.72);
    fill.position.set(-6.2, 4.2, 4.6);
    scene.add(fill);

    var rim = new THREE.DirectionalLight(0xFFEBC8, 1.05);
    rim.position.set(-1.8, 5.2, -6.8);
    scene.add(rim);

    scene.add(new THREE.HemisphereLight(0xFFFFFF, 0xD8CCB8, 0.34));

    // 纯透明真实阴影接收面（保留纯纸白背景，同时呈现所有 3D 物件的真实柔和落地阴影！）
    var shadowCatcher = new THREE.Mesh(
      new THREE.PlaneGeometry(24, 18),
      new THREE.ShadowMaterial({ color: 0x3A2B1A, opacity: 0.16 })
    );
    shadowCatcher.rotation.x = -Math.PI / 2;
    shadowCatcher.position.y = 0.001;
    shadowCatcher.receiveShadow = true;
    scene.add(shadowCatcher);

    /* ---------- 镜头 1：赋码与关联（瓶盖/拉环内外码 → 箱码 → 托盘码） ---------- */
    var s0 = new THREE.Group(); scene.add(s0);
    // 两座精雕底座严格错开，零穿插！
    var pedA = makePedestal(0.42, 0.14); pedA.position.set(-1.72, 0, 0.22); s0.add(pedA);
    var pedB = makePedestal(0.42, 0.14); pedB.position.set(-0.62, 0, 0.22); s0.add(pedB);
    var cap0 = makeCap(0.28, 0.40, false); cap0.position.set(-1.72, pedA.userData.topY, 0.22); s0.add(cap0);
    var can0 = makeCan(0.26, 0.80); can0.position.set(-0.62, pedB.userData.topY, 0.22); s0.add(can0);

    // 瓶盖外码激光贴片（严格匹配顶面沉台尺寸 0.26×0.26）
    var qrTexCap = (function () { var c = cvs(512, 512), g = g2(c); g.clearRect(0, 0, 512, 512); drawLaserQR(g, 16, 16, 480, { seed: 7717 }); return tex(c); })();
    var qrMat0 = M({ map: qrTexCap, transparent: true, opacity: 0, roughness: 0.24, side: THREE.DoubleSide, clearcoat: 0.8 });
    var qrCap0 = new THREE.Mesh(new THREE.PlaneGeometry(0.26, 0.26), qrMat0);
    qrCap0.rotation.x = -Math.PI / 2;
    qrCap0.position.set(-1.72, 1.05, 0.22);
    s0.add(qrCap0);

    // 拉环内码激光贴片
    var qrTexCan = (function () { var c = cvs(512, 512), g = g2(c); g.clearRect(0, 0, 512, 512); drawLaserQR(g, 16, 16, 480, { seed: 8823, border: "#0A4BA8" }); return tex(c); })();
    var qrMat1 = M({ map: qrTexCan, transparent: true, opacity: 0, roughness: 0.24, side: THREE.DoubleSide, clearcoat: 0.8 });
    var qrCan0 = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 0.24), qrMat1);
    qrCan0.rotation.x = -Math.PI / 2;
    qrCan0.position.set(-0.62, 1.28, 0.22);
    s0.add(qrCan0);

    var scan0 = makeScanRing(0.46, 0xD6AE60); scan0.position.set(-1.72, 0.16, 0.22); s0.add(scan0);

    // 中间单箱（箱码）
    var carton0 = makeCarton(0.56, false);
    carton0.position.set(0.62, carton0.userData.h / 2, 0.08);
    carton0.rotation.y = -0.26;
    s0.add(carton0);

    // 右侧标准托盘 + 4 箱整齐堆码（精准落于 pallet0.userData.topY，零下陷！）
    var pallet0 = makePallet(0.95);
    pallet0.position.set(2.05, 0, -0.02);
    pallet0.rotation.y = -0.18;
    s0.add(pallet0);
    var pBoxes = [];
    var pBoxSize = 0.48, pBoxH = pBoxSize * 0.84, pTop = pallet0.userData.topY;
    var pOffsets = [
      [-0.27, pTop + pBoxH / 2, 0.22],
      [0.27, pTop + pBoxH / 2, 0.22],
      [-0.27, pTop + pBoxH / 2, -0.24],
      [0.0, pTop + pBoxH * 1.5 + 0.002, 0.0]
    ];
    for (var pb = 0; pb < pOffsets.length; pb++) {
      var b = makeCarton(pBoxSize, false);
      b.position.set(pOffsets[pb][0], pOffsets[pb][1], pOffsets[pb][2]);
      b.userData.targetY = pOffsets[pb][1];
      b.visible = false;
      pallet0.add(b);
      pBoxes.push(b);
    }

    // 三级关联曲线光弧（瓶盖 → 箱码 → 托盘码）
    var arc0a = makeFlowArc(new THREE.Vector3(-1.72, 0.56, 0.22), new THREE.Vector3(0.62, 0.50, 0.08), 0.58, 0xD6AE60);
    var arc0b = makeFlowArc(new THREE.Vector3(0.62, 0.50, 0.08), new THREE.Vector3(2.05, 0.98, -0.02), 0.52, 0x3B82F6);
    s0.add(arc0a); s0.add(arc0b);

    // 4 枚带牵引针的精雕 3D 标注牌
    var chipCap = makeCallout("瓶盖内外码", "外码关联 · 内码营销", 0.92, 0.34); chipCap.position.set(-1.72, 0.56, 0.22); s0.add(chipCap);
    var chipCan = makeCallout("拉环内外码", "一罐一码 · 精准赋码", 0.92, 0.30); chipCan.position.set(-0.62, 0.96, 0.22); s0.add(chipCan);
    var chipBox = makeCallout("箱码", "采集关联外码", 0.72, 0.34); chipBox.position.set(0.62, 0.50, 0.08); s0.add(chipBox);
    var chipPal = makeCallout("托盘码", "三级包装关联", 0.78, 0.28); chipPal.position.set(2.05, 1.02, -0.02); s0.add(chipPal);

    /* ---------- 镜头 2：工厂发货（瓶码/箱码 ↔ 发货信息） ---------- */
    var s1 = new THREE.Group(); s1.visible = false; scene.add(s1);
    var factory1 = makeFactory(0.86); factory1.position.set(-2.55, 0, -0.55); factory1.rotation.y = 0.14; s1.add(factory1);

    // 装车托盘与纸箱（保留底盘与待装箱体，清晰呈现装车过程）
    var pallet1 = makePallet(0.82); pallet1.position.set(-0.42, 0, 0.72); s1.add(pallet1);
    var stayBox1 = makeCarton(0.42, false);
    stayBox1.position.set(-0.62, pallet1.userData.topY + stayBox1.userData.h / 2, 0.76);
    s1.add(stayBox1);
    var load1 = [];
    var lBoxSize = 0.42, lBoxH = lBoxSize * 0.84, lTop = pallet1.userData.topY;
    var lPos = [
      [0.20, lTop + lBoxH / 2, 0.12],
      [-0.18, lTop + lBoxH / 2, -0.18],
      [0.0, lTop + lBoxH * 1.5 + 0.002, 0.0]
    ];
    for (var l1 = 0; l1 < lPos.length; l1++) {
      var lb = makeCarton(lBoxSize, false);
      lb.position.set(-0.42 + lPos[l1][0], lPos[l1][1], 0.72 + lPos[l1][2]);
      lb.userData.sx = lb.position.x; lb.userData.sy = lb.position.y; lb.userData.sz = lb.position.z;
      s1.add(lb); load1.push(lb);
    }

    var truck1 = makeTruck(); truck1.scale.setScalar(0.92); truck1.position.set(1.76, 0, -0.15); truck1.rotation.y = -0.22; s1.add(truck1);

    // 优雅弯曲装车流向弧（月台托盘 → 冷链车厢）
    var arc1 = makeFlowArc(new THREE.Vector3(-0.35, 0.62, 0.65), new THREE.Vector3(1.15, 0.96, 0.18), 0.52, 0xD6AE60);
    s1.add(arc1);

    // 3D 浮空发货单（置于工厂与卡车之间的开阔居中区域，远离顶部导轨，零重叠！）
    var doc1 = makeFloatCard(1.22, 0.78, texShipDoc(), 0xD6AE60);
    doc1.position.set(-0.28, 1.88, 0.32);
    doc1.rotation.y = 0.08;
    s1.add(doc1);

    // 数据关联细光弧（发货单 ↔ 托盘）
    var arc1d = makeFlowArc(new THREE.Vector3(-0.42, 0.66, 0.70), new THREE.Vector3(-0.32, 1.46, 0.35), 0.16, 0x3B82F6);
    s1.add(arc1d);

    /* ---------- 镜头 3：经销商扫码签收 → 向下级渠道发货 ---------- */
    var s2 = new THREE.Group(); s2.visible = false; scene.add(s2);
    var dist2 = makeDistHub(0.86); dist2.position.set(-2.22, 0, -0.45); dist2.rotation.y = 0.18; s2.add(dist2);
    var figD = makeFigure("dealer", true); figD.position.set(-0.98, 0, 0.78); figD.rotation.y = 0.68; s2.add(figD);

    // 待签收入库箱（置放于托盘上）
    var palIn2 = makePallet(0.68); palIn2.position.set(-0.18, 0, 0.78); s2.add(palIn2);
    var carton2 = makeCarton(0.54, false);
    carton2.position.set(-0.18, palIn2.userData.topY + carton2.userData.h / 2, 0.78);
    carton2.rotation.y = 0.18;
    s2.add(carton2);

    // 悬浮扫码手机 + 蓝金激光扫描光束
    var phone2 = makePhone("dealer", true);
    phone2.position.set(0.72, 1.08, 0.62);
    phone2.rotation.set(-0.10, -0.40, 0.04);
    phone2.scale.setScalar(0.001);
    s2.add(phone2);
    var tick2 = makeScanRing(0.38, 0x22C55E);
    tick2.position.set(-0.18, palIn2.userData.topY + 0.02, 0.78);
    tick2.visible = false;
    s2.add(tick2);

    // 向下级渠道发货（托盘多箱 + 曲线金色物流弧）
    var outGroup2 = new THREE.Group();
    outGroup2.position.set(2.15, 0, 0.22);
    var palOut2 = makePallet(0.72); outGroup2.add(palOut2);
    var ob1 = makeCarton(0.42, false); ob1.position.set(-0.18, palOut2.userData.topY + ob1.userData.h / 2, 0.04); outGroup2.add(ob1);
    var ob2 = makeCarton(0.42, false); ob2.position.set(0.24, palOut2.userData.topY + ob2.userData.h / 2, -0.08); ob2.rotation.y = -0.15; outGroup2.add(ob2);
    var ob3 = makeCarton(0.40, false); ob3.position.set(0.02, palOut2.userData.topY + ob1.userData.h + ob3.userData.h / 2, -0.02); outGroup2.add(ob3);
    outGroup2.visible = false;
    s2.add(outGroup2);

    var arc2 = makeFlowArc(new THREE.Vector3(0.22, 0.65, 0.74), new THREE.Vector3(1.88, 0.68, 0.28), 0.56, 0xD6AE60);
    s2.add(arc2);

    var plateD2 = makeCallout("经销商扫码签收", "完成渠道入库核验", 0.96, 0.34); plateD2.position.set(-0.22, 0.94, 0.76); s2.add(plateD2);
    var plateOut2 = makeCallout("向下级渠道发货", "形成完整流转轨迹", 0.96, 0.32); plateOut2.position.set(2.15, 0.92, 0.22); s2.add(plateOut2);

    /* ---------- 镜头 4：三端扫码（店长扫箱内码 / 消费者扫瓶盖内码 / 促销员注册审核后扫码） ---------- */
    var s3 = new THREE.Group(); s3.visible = false; scene.add(s3);
    var roles3 = [];
    var roleMeta3 = [
      { title: "店长", sub: "扫箱内码领奖", kind: "manager", x: -2.28 },
      { title: "消费者", sub: "扫瓶盖内码领奖", kind: "consumer", x: -0.45 },
      { title: "促销员", sub: "注册审核后扫码", kind: "promoter", x: 1.38 }
    ];
    for (var i3 = 0; i3 < 3; i3++) {
      var rm = roleMeta3[i3];
      var grp3 = new THREE.Group();
      grp3.position.set(rm.x, 0, 0.15);

      // 精雕底座（放置于工位左侧，人物站右侧面向底座，绝不遮挡！）
      var ped3 = makePedestal(0.44, 0.13);
      ped3.position.set(-0.20, 0, 0);
      grp3.add(ped3);

      var obj3;
      if (i3 === 0) {
        // 店长：打开箱盖露出高清「箱内码」的纸箱
        obj3 = makeCarton(0.42, true);
        obj3.position.set(-0.20, ped3.userData.topY + obj3.userData.h / 2, 0);
        obj3.rotation.y = 0.16;
      } else if (i3 === 1) {
        // 消费者：向镜头翻开露出亮白「瓶盖内码」的精致瓶盖！
        obj3 = makeCap(0.24, 0.30, true);
        obj3.position.set(-0.20, ped3.userData.topY + 0.23, 0.02);
        obj3.rotation.x = -Math.PI * 0.62;
        obj3.rotation.z = 0.08;
      } else {
        // 促销员：翻开展示亮白内码的瓶盖
        obj3 = makeCap(0.22, 0.28, true);
        obj3.position.set(-0.20, ped3.userData.topY + 0.22, 0.02);
        obj3.rotation.x = -Math.PI * 0.62;
        obj3.rotation.z = -0.06;
      }
      grp3.add(obj3);

      // 柔和扫描光柱
      var beam3 = new THREE.Mesh(
        new THREE.CylinderGeometry(0.12, 0.28, 0.92, 28, 1, true),
        M({ color: 0x60A5FA, emissive: 0x3B82F6, emissiveIntensity: 0.95, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending })
      );
      beam3.position.set(-0.20, 0.70, 0);
      grp3.add(beam3);

      // 角色人物（立于底座右前方，持手机面向底座扫码，与礼盒零穿插）
      var fig3 = makeFigure(rm.kind, true);
      fig3.position.set(0.38, 0, 0.30);
      fig3.rotation.y = -0.78;
      grp3.add(fig3);

      // 奖品礼盒（置于底座左前方地面，与人物完全分离）
      var gift3 = makeGift(0.27, i3 === 1 ? 0xD5AC5C : (i3 === 0 ? 0x0B4EB2 : 0xC9953D));
      gift3.position.set(-0.54, 0, 0.42);
      gift3.visible = false;
      grp3.add(gift3);

      // 精雕标注牌（高居正上方，统一高度，绝不遮挡右侧认证卡）
      var chip3 = makeCallout(rm.title, rm.sub, 0.90, 0.34);
      chip3.position.set(0.0, 0.96, 0.02);
      grp3.add(chip3);

      s3.add(grp3);
      roles3.push({ g: grp3, obj: obj3, beam: beam3, gift: gift3, chip: chip3 });
    }

    // 促销员「注册 → 审核生效」3D 浮空认证卡（独立展示于右侧开阔区，零遮挡、绝不裁边！）
    var regCard = makeFloatCard(1.18, 0.80, texRegCard(), 0x0A4BA8);
    regCard.position.set(2.68, 1.05, 0.05);
    regCard.rotation.y = -0.24;
    regCard.scale.setScalar(0.001);
    s3.add(regCard);
    var arcReg = makeFlowArc(new THREE.Vector3(2.12, 0.98, 0.12), new THREE.Vector3(1.52, 0.64, 0.24), 0.24, 0x22C55E);
    s3.add(arcReg);

    /* ---------- 镜头 5：活动配置（四维度实体卡片 + 纤维光弧 + 双活动券 + 营销云工作站） ---------- */
    var s4 = new THREE.Group(); s4.visible = false; scene.add(s4);
    var laptop4 = makeLaptop(); laptop4.position.set(0, 0, 0.18); s4.add(laptop4);

    var dims4 = [], dimArcs4 = [];
    var dimX = [-1.72, -0.58, 0.58, 1.72];
    var dimY = [1.66, 1.82, 1.82, 1.66];
    var dimCol = [0x013895, 0xBE9748, 0x0A66C2, 0xB87A2B];
    for (var d4 = 0; d4 < 4; d4++) {
      var dm = makeFloatCard(0.86, 0.30, texDimCard(d4), dimCol[d4]);
      dm.position.set(dimX[d4], dimY[d4], -0.22);
      dm.rotation.y = (1.5 - d4) * 0.08;
      dm.userData.baseY = dimY[d4];
      dm.userData.setOpacity(0);
      s4.add(dm);
      dims4.push(dm);

      // 纤维光弧精准汇入笔记本屏幕顶沿，绝不遮挡看板画面！
      var da = makeFlowArc(
        new THREE.Vector3(dimX[d4], dimY[d4] - 0.16, -0.22),
        new THREE.Vector3(dimX[d4] * 0.42, 1.36, -0.44),
        0.10, dimCol[d4]
      );
      s4.add(da);
      dimArcs4.push(da);
    }

    var cardA4 = makeFloatCard(1.06, 0.44, texCoupon("满 99 减 20", "零售终端 · 商超 / 鲜奶吧", "零售活动", "#BE9748"), 0xBE9748);
    cardA4.position.set(-1.78, 0.88, 0.56);
    cardA4.rotation.y = 0.28;
    cardA4.userData.setOpacity(0);
    s4.add(cardA4);

    var cardB4 = makeFloatCard(1.06, 0.44, texCoupon("扫码赢红包", "现饮终端 · 餐饮 / BAR", "现饮活动", "#0A4BA8"), 0x0A4BA8);
    cardB4.position.set(1.78, 0.88, 0.56);
    cardB4.rotation.y = -0.28;
    cardB4.userData.setOpacity(0);
    s4.add(cardB4);

    var arcC4a = makeFlowArc(new THREE.Vector3(-1.05, 0.76, -0.05), new THREE.Vector3(-1.32, 0.86, 0.48), 0.18, 0xBE9748);
    var arcC4b = makeFlowArc(new THREE.Vector3(1.05, 0.76, -0.05), new THREE.Vector3(1.32, 0.86, 0.48), 0.18, 0x0A4BA8);
    s4.add(arcC4a); s4.add(arcC4b);

    /* ---------- 镜头 6：终端落地（零售终端 + 现饮终端 双生态微缩场景，零穿插！） ---------- */
    var s5 = new THREE.Group(); s5.visible = false; scene.add(s5);
    var store5 = makeStore(0.84); store5.position.set(-1.95, 0, -0.45); store5.rotation.y = 0.16; s5.add(store5);
    var bar5 = makeBar(0.84); bar5.position.set(1.95, 0, -0.45); bar5.rotation.y = -0.16; s5.add(bar5);

    // 左侧零售终端人物（店长 + 消费者）与礼盒分立左右，绝不穿插！
    var figA = makeFigure("manager", false); figA.position.set(-2.46, 0, 0.88); figA.rotation.y = 0.42; s5.add(figA);
    var figB = makeFigure("consumer", true); figB.position.set(-1.58, 0, 0.96); figB.rotation.y = -0.16; s5.add(figB);
    var gift5a = makeGift(0.32, 0xD5AC5C); gift5a.position.set(-2.02, 0, 1.18); s5.add(gift5a);
    var gift5b = makeGift(0.24, 0x0B4EB2); gift5b.position.set(-1.12, 0, 1.08); s5.add(gift5b);

    // 右侧现饮终端人物（消费者 + 促销员）与礼盒分立，绝不穿插！
    var figE = makeFigure("consumer", true); figE.position.set(1.48, 0, 0.96); figE.rotation.y = 0.22; s5.add(figE);
    var figC = makeFigure("promoter", true); figC.position.set(2.34, 0, 0.88); figC.rotation.y = -0.45; s5.add(figC);
    var gift5c = makeGift(0.32, 0xD5AC5C); gift5c.position.set(1.92, 0, 1.18); s5.add(gift5c);
    var gift5d = makeGift(0.24, 0x0B4EB2); gift5d.position.set(1.06, 0, 1.08); s5.add(gift5d);

    var plateR = makeCallout("零售终端", "店长 + 消费者 · 满赠/返利", 1.16, 0.34); plateR.position.set(-1.95, 1.62, -0.18); s5.add(plateR);
    var plateB = makeCallout("现饮终端", "促销员 + 消费者 · 扫码抽奖", 1.16, 0.34); plateB.position.set(1.95, 1.62, -0.18); s5.add(plateB);

    // 连接两大终端生态的优雅金色弧线 + 地面扩散光波
    var arc5 = makeFlowArc(new THREE.Vector3(-0.72, 0.62, 0.42), new THREE.Vector3(0.72, 0.62, 0.42), 0.38, 0xD6AE60);
    s5.add(arc5);
    var ripple5 = makeScanRing(0.72, 0xD6AE60); ripple5.position.set(0, 0.015, 0.72); s5.add(ripple5);
    var spark5 = makeSparkles(70, 5.2); spark5.position.y = 0.25; s5.add(spark5);

    var shots = [s0, s1, s2, s3, s4, s5];

    // 黄金构图机位（留出顶部导轨净空，确保每镜饱满、无裁切）
    var CAMS = [
      { pos: [0.35, 2.38, 5.85], target: [0.22, 0.62, 0.05] },
      { pos: [1.45, 2.68, 8.75], target: [-0.08, 1.02, 0.0] },
      { pos: [1.15, 2.28, 6.85], target: [0.05, 0.88, 0.15] },
      { pos: [0.35, 2.38, 7.25], target: [0.10, 0.84, 0.0] },
      { pos: [0.20, 2.28, 6.28], target: [0.0, 0.96, 0.06] },
      { pos: [0.05, 2.42, 7.35], target: [0.0, 0.96, 0.18] }
    ];

    /* ========== 6. 交互式视角拖拽与平滑阻尼 ========== */
    var orbitYaw = 0, orbitPitch = 0, targetYaw = 0, targetPitch = 0;
    var dragging = false, lastX = 0, lastY = 0;
    var dom = renderer.domElement;

    dom.addEventListener("pointerdown", function (e) {
      dragging = true;
      lastX = e.clientX; lastY = e.clientY;
      dom.style.cursor = "grabbing";
      if (dom.setPointerCapture) try { dom.setPointerCapture(e.pointerId); } catch (_) { }
      e.stopPropagation();
    });
    dom.addEventListener("pointermove", function (e) {
      if (!dragging) return;
      var dx = e.clientX - lastX, dy = e.clientY - lastY;
      lastX = e.clientX; lastY = e.clientY;
      targetYaw = Math.max(-0.48, Math.min(0.48, targetYaw - dx * 0.0042));
      targetPitch = Math.max(-0.18, Math.min(0.26, targetPitch + dy * 0.0032));
      e.stopPropagation();
    });
    function endDrag(e) {
      if (!dragging) return;
      dragging = false;
      dom.style.cursor = "grab";
      if (e) e.stopPropagation();
    }
    dom.addEventListener("pointerup", endDrag);
    dom.addEventListener("pointercancel", endDrag);
    dom.addEventListener("dblclick", function (e) {
      targetYaw = 0; targetPitch = 0;
      e.stopPropagation();
    });
    dom.addEventListener("click", function (e) { e.stopPropagation(); });

    /* ========== 7. 分镜动画调度 ========== */
    var camTarget = new THREE.Vector3(0, 0.8, 0);
    var SHOT_MS = 3400;
    var cur = 0, phase = 0, idleT = 0, t0 = 0, rafId = 0, running = false;

    function ease(x) { return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; }
    function easeOutBack(x) {
      var c1 = 1.4, c3 = c1 + 1;
      return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
    }
    function clamp01(x) { return Math.max(0, Math.min(1, x)); }

    function setShot(i) {
      cur = i;
      shots.forEach(function (s, k) { s.visible = k === i; });
    }

    function updateShot(i, t, tm) {
      var flowTime = tm !== undefined ? tm : t * 3.4;
      if (i === 0) {
        // 瓶盖外码旋落贴合顶面凹台（微高于凹台避免 Z-fighting）
        var d0 = clamp01((t - 0.06) / 0.24), e0 = ease(d0);
        qrCap0.position.y = 1.05 - e0 * (1.05 - (pedA.userData.topY + 0.40 - 0.002));
        qrMat0.opacity = clamp01(d0 * 2.8);
        qrCap0.rotation.z = (1 - e0) * 0.65;
        // 拉环掀开 + 拉环内码旋落
        var d1 = clamp01((t - 0.22) / 0.24), e1 = ease(d1);
        qrCan0.position.y = 1.32 - e1 * (1.32 - (pedB.userData.topY + 0.80 + 0.025));
        qrMat1.opacity = clamp01(d1 * 2.8);
        qrCan0.rotation.z = (1 - e1) * -0.55;
        can0.userData.tab.rotation.x = -e1 * 0.42;

        // 扫描光环扩散
        var r0 = clamp01((t - 0.34) / 0.32);
        scan0.visible = r0 > 0 && r0 < 1;
        scan0.scale.setScalar(0.55 + ease(r0) * 1.45);
        scan0.userData.ring.material.opacity = (1 - r0) * 0.9;
        scan0.userData.disc.material.opacity = (1 - r0) * 0.14;

        // 标注牌依次点亮
        chipCap.userData.setOpacity(clamp01((t - 0.08) * 3.2));
        chipCan.userData.setOpacity(clamp01((t - 0.22) * 3.2));

        // 箱码纸箱弹入
        var ct0 = clamp01((t - 0.42) / 0.22);
        carton0.visible = ct0 > 0;
        var sc0 = ct0 > 0 ? Math.max(0.001, easeOutBack(ct0)) : 0.001;
        carton0.scale.setScalar(sc0);
        carton0.position.y = (carton0.userData.h / 2) * sc0;
        chipBox.userData.setOpacity(clamp01((ct0 - 0.35) * 2.6));

        // 托盘与 4 箱码放
        var pt0 = clamp01((t - 0.56) / 0.22);
        pallet0.visible = pt0 > 0;
        pallet0.scale.setScalar(0.95 * (0.001 + ease(pt0) * 0.999));
        pBoxes.forEach(function (b, k) {
          var bt = clamp01((t - 0.60 - k * 0.05) / 0.20), eb = ease(bt);
          b.visible = bt > 0;
          b.scale.setScalar(0.001 + eb * 0.999);
          b.position.y = b.userData.targetY + (1 - eb) * 0.36;
        });
        chipPal.userData.setOpacity(clamp01((pt0 - 0.45) * 2.6));

        // 三级关联曲线光弧
        arc0a.userData.update(clamp01((t - 0.70) / 0.18), flowTime);
        arc0b.userData.update(clamp01((t - 0.80) / 0.16), flowTime);
      } else if (i === 1) {
        // 工厂发货：托盘箱体弧线装入冷链车厢 + 发货单浮现
        var lt = clamp01((t - 0.12) / 0.52);
        load1.forEach(function (b, k) {
          var bt = clamp01((lt - k * 0.14) / 0.44), e = ease(bt);
          b.position.x = b.userData.sx + (1.38 - b.userData.sx) * e;
          b.position.y = b.userData.sy + Math.sin(e * Math.PI) * 0.72 + e * 0.42;
          b.position.z = b.userData.sz + (-0.18 - b.userData.sz) * e;
          b.scale.setScalar(1 - e * 0.28);
          b.rotation.y = e * 0.4;
          b.visible = e < 0.94;
        });
        pallet1.visible = true;
        arc1.userData.update(clamp01((t - 0.10) / 0.28), flowTime);
        var dt1 = clamp01((t - 0.48) / 0.26);
        doc1.userData.setOpacity(dt1);
        doc1.position.y = 1.72 + ease(dt1) * 0.16;
        arc1d.userData.update(clamp01((t - 0.54) / 0.24), flowTime);
        truck1.position.x = 1.76 + Math.sin(flowTime * 1.4) * 0.015;
      } else if (i === 2) {
        // 经销商扫码签收 → 向下级渠道发货
        var ph = clamp01((t - 0.08) / 0.24);
        phone2.scale.setScalar(0.001 + 0.64 * easeOutBack(ph));
        if (phone2.userData.scanCone) {
          phone2.userData.scanCone.material.opacity = ph > 0.5 ? 0.16 + Math.sin(flowTime * 5) * 0.05 : 0;
        }
        var tk = clamp01((t - 0.34) / 0.28);
        tick2.visible = tk > 0 && tk < 1;
        tick2.scale.setScalar(0.5 + ease(tk) * 1.3);
        tick2.userData.ring.material.opacity = (1 - tk) * 0.92;
        tick2.userData.disc.material.opacity = (1 - tk) * 0.14;
        plateD2.userData.setOpacity(clamp01((t - 0.18) * 3.0));

        arc2.userData.update(clamp01((t - 0.48) / 0.24), flowTime);
        var ot = clamp01((t - 0.56) / 0.30), eo = ease(ot);
        outGroup2.visible = ot > 0;
        outGroup2.scale.setScalar(0.001 + eo * 0.999);
        outGroup2.position.x = 1.75 + eo * 0.40;
        plateOut2.userData.setOpacity(clamp01((t - 0.70) * 3.0));
      } else if (i === 3) {
        // 三端扫码：店长 / 消费者 / 促销员（注册审核生效）
        roles3.forEach(function (r, k) {
          var at = clamp01((t - 0.14 - k * 0.20) / 0.28);
          r.beam.material.opacity = at > 0 ? (at < 0.85 ? Math.sin(at / 0.85 * Math.PI) * 0.42 : 0.12) : 0;
          var bt = clamp01((t - 0.34 - k * 0.18) / 0.26);
          r.gift.visible = bt > 0;
          var sg = bt > 0 ? Math.max(0.001, easeOutBack(bt)) : 0.001;
          r.gift.scale.setScalar(sg);
          r.gift.position.y = Math.sin(clamp01(bt * 1.2) * Math.PI) * 0.16;
          r.gift.rotation.y = (1 - bt) * 1.0 + k * 0.28;
          r.chip.userData.setOpacity(clamp01((t - 0.10 - k * 0.14) * 3.0));
        });
        var rg = clamp01((t - 0.14) / 0.26);
        regCard.scale.setScalar(0.001 + easeOutBack(rg) * 0.999);
        regCard.userData.setOpacity(clamp01(rg * 2.5));
        arcReg.userData.update(clamp01((t - 0.32) / 0.24), flowTime);
      } else if (i === 4) {
        // 市场部四维配置：笔记本展开 + 4张实体维度卡 + 纤维光弧 + 两张终端券
        var lid = ease(clamp01((t - 0.04) / 0.26));
        laptop4.userData.lid.rotation.x = -1.25 + lid * 1.05;
        dims4.forEach(function (dm, k) {
          var dt2 = clamp01((t - 0.26 - k * 0.09) / 0.22);
          dm.userData.setOpacity(dt2);
          dm.position.y = dm.userData.baseY - 0.18 + ease(dt2) * 0.18;
          dimArcs4[k].userData.update(clamp01((t - 0.34 - k * 0.08) / 0.20), flowTime);
        });
        var ca = clamp01((t - 0.60) / 0.22), cb = clamp01((t - 0.68) / 0.22);
        cardA4.userData.setOpacity(ca); cardB4.userData.setOpacity(cb);
        cardA4.position.y = 0.74 + ease(ca) * 0.18;
        cardB4.position.y = 0.74 + ease(cb) * 0.18;
        arcC4a.userData.update(ca, flowTime);
        arcC4b.userData.update(cb, flowTime);
      } else {
        // 终端落地：零售终端 & 现饮终端
        plateR.userData.setOpacity(clamp01((t - 0.12) * 3.0));
        plateB.userData.setOpacity(clamp01((t - 0.22) * 3.0));
        [gift5a, gift5b, gift5c, gift5d].forEach(function (gf, k) {
          var gt = clamp01((t - 0.28 - k * 0.09) / 0.26);
          gf.visible = gt > 0;
          gf.scale.setScalar(gt > 0 ? Math.max(0.001, easeOutBack(gt)) : 0.001);
          gf.position.y = Math.sin(clamp01(gt * 1.2) * Math.PI) * 0.18;
          gf.rotation.y = (1 - gt) * 1.1 + k * 0.35;
        });
        arc5.userData.update(clamp01((t - 0.42) / 0.26), flowTime);
        var rp = clamp01(t / 0.92);
        ripple5.scale.setScalar(0.35 + rp * 1.75);
        ripple5.userData.ring.material.opacity = Math.max(0, 1 - rp) * 0.85;
        ripple5.userData.disc.material.opacity = Math.max(0, 1 - rp) * 0.12;
        spark5.material.opacity = 0.34 + Math.sin(flowTime * 2.2) * 0.12;
      }
    }

    function computeCam(i, lerpAmt) {
      var c = CAMS[i];
      orbitYaw += (targetYaw - orbitYaw) * (lerpAmt ? 0.12 : 1);
      orbitPitch += (targetPitch - orbitPitch) * (lerpAmt ? 0.12 : 1);
      var tgt = new THREE.Vector3(c.target[0], c.target[1], c.target[2]);
      var off = new THREE.Vector3(c.pos[0] - c.target[0], c.pos[1] - c.target[1], c.pos[2] - c.target[2]);
      // 围绕 target 做温和球面轨道旋转
      var rXZ = Math.sqrt(off.x * off.x + off.z * off.z);
      var baseYaw = Math.atan2(off.x, off.z);
      var basePitch = Math.atan2(off.y, rXZ);
      var dist = off.length();
      var yaw = baseYaw + orbitYaw;
      var pitch = Math.max(0.08, Math.min(0.68, basePitch + orbitPitch));
      var desired = new THREE.Vector3(
        tgt.x + dist * Math.cos(pitch) * Math.sin(yaw),
        tgt.y + dist * Math.sin(pitch),
        tgt.z + dist * Math.cos(pitch) * Math.cos(yaw)
      );
      if (lerpAmt) {
        camera.position.lerp(desired, lerpAmt);
        camTarget.lerp(tgt, lerpAmt);
      } else {
        camera.position.copy(desired);
        camTarget.copy(tgt);
      }
      camera.lookAt(camTarget);
    }

    function render() {
      for (var bi = 0; bi < BILLBOARDS.length; bi++) {
        var bb = BILLBOARDS[bi];
        if (bb.parent && bb.parent.visible) {
          bb.quaternion.copy(camera.quaternion);
        }
      }
      renderer.render(scene, camera);
    }

    function idle(i, tm) {
      if (i === 0) {
        cap0.rotation.y = Math.sin(tm * 0.6) * 0.12;
        can0.rotation.y = Math.sin(tm * 0.5 + 0.8) * 0.12;
        arc0a.userData.update(1, tm);
        arc0b.userData.update(1, tm);
      } else if (i === 1) {
        doc1.position.y = 1.88 + Math.sin(tm * 1.1) * 0.022;
        arc1.userData.update(1, tm);
        arc1d.userData.update(1, tm);
      } else if (i === 2) {
        phone2.position.y = 1.08 + Math.sin(tm * 1.3) * 0.022;
        arc2.userData.update(1, tm);
      } else if (i === 3) {
        roles3.forEach(function (r, k) {
          r.gift.position.y = Math.sin(tm * 1.4 + k) * 0.012;
        });
        regCard.position.y = 1.05 + Math.sin(tm * 1.1) * 0.02;
        arcReg.userData.update(1, tm);
      } else if (i === 4) {
        dims4.forEach(function (dm, k) {
          dm.position.y = dm.userData.baseY + Math.sin(tm * 1.2 + k * 0.7) * 0.018;
          dimArcs4[k].userData.update(1, tm);
        });
        arcC4a.userData.update(1, tm);
        arcC4b.userData.update(1, tm);
      } else {
        arc5.userData.update(1, tm);
        spark5.material.opacity = 0.34 + Math.sin(tm * 1.6) * 0.1;
      }
    }

    function playShot(i, cb) {
      if (i < 0 || i >= shots.length) i = 0;
      running = false;
      if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
      cur = i;
      phase = 0;
      idleT = 0;
      targetYaw = 0; targetPitch = 0;
      orbitYaw = 0; orbitPitch = 0;
      setShot(i);
      window.__P05CUR = i;
      computeCam(i, 0);
      updateShot(i, 0, 0);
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
      idleT += dt * 0.001;
      if (phase < 1) {
        phase = Math.min(1, phase + dt / SHOT_MS);
        updateShot(cur, phase, idleT);
        if (phase >= 1) { updateShot(cur, 1, idleT); }
      } else {
        idle(cur, idleT);
      }
      computeCam(cur, 0.09);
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
      targetYaw = 0; targetPitch = 0; orbitYaw = 0; orbitPitch = 0;
      setShot(0);
      updateShot(0, 0.96, 1.8);
      computeCam(0, 0);
      render();
    }
    function renderShot(i, t) {
      stop();
      targetYaw = 0; targetPitch = 0; orbitYaw = 0; orbitPitch = 0;
      setShot(i);
      updateShot(i, t, 1.8);
      computeCam(i, 0);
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
