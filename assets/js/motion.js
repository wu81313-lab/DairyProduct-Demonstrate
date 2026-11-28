/* ============================================================
   逐页高阶动效引擎：
   1) 数字滚动（支持小数、前缀、后缀与缓动）
   2) 矢量路径绘制与进度条动态填充
   3) 卡片鼠标追光香槟金高光（.fx-spot）
   4) 视频生命周期管理
   ============================================================ */
(function () {
  "use strict";

  var timers = [];
  var SPOT_SELECTOR = [
    ".p04-card",
    ".p08-card",
    ".p11-card",
    ".p14-card",
    ".sec-tile",
    ".cmp-col",
    ".end-pillar"
  ].join(",");

  function clearTimers() {
    timers.forEach(function (id) { clearTimeout(id); });
    timers = [];
  }

  function isReduced() {
    return (window.Deck && window.Deck.reduced && window.Deck.reduced()) ||
      document.documentElement.dataset.motion === "off";
  }

  function countUp(el) {
    var target = parseFloat(el.dataset.countTo);
    if (isNaN(target)) return;
    var decimals = Number(el.dataset.decimals || 0);
    var suffix = el.dataset.suffix || "";
    var prefix = el.dataset.prefix || "";
    var comma = el.dataset.comma === "1";
    var duration = Number(el.dataset.duration || 1150);

    function fmt(val) {
      var s = val.toFixed(decimals);
      if (comma) s = s.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
      return prefix + s + suffix;
    }

    if (isReduced()) {
      el.textContent = fmt(target);
      return;
    }
    var start = performance.now();
    function step(now) {
      var progress = Math.min(1, (now - start) / duration);
      var eased = 1 - Math.pow(1 - progress, 4);
      el.textContent = fmt(target * eased);
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = fmt(target);
    }
    el.textContent = fmt(0);
    requestAnimationFrame(step);
  }

  function drawPaths(root) {
    var red = isReduced();
    root.querySelectorAll("[data-draw]").forEach(function (path, index) {
      var length = 0;
      try { length = path.getTotalLength(); } catch (e) { length = 0; }
      if (!length) return;
      if (red) {
        path.style.transition = "none";
        path.style.strokeDasharray = "";
        path.style.strokeDashoffset = "0";
        return;
      }
      path.style.strokeDasharray = length;
      path.style.strokeDashoffset = length;
      path.style.transition = "none";
      var delay = Number(path.dataset.drawDelay || index * 120);
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          path.style.transition = "stroke-dashoffset 1.05s cubic-bezier(.16,1,.3,1) " + delay + "ms";
          path.style.strokeDashoffset = "0";
        });
      });
    });
  }

  function fillBars(root) {
    var red = isReduced();
    root.querySelectorAll("[data-fill]").forEach(function (bar, index) {
      var value = bar.dataset.fill;
      if (red) {
        bar.style.transition = "none";
        bar.style.width = value;
        return;
      }
      bar.style.transition = "none";
      bar.style.width = "0%";
      var delay = Number(bar.dataset.fillDelay || 180 + index * 70);
      timers.push(setTimeout(function () {
        bar.style.transition = "width 1.05s cubic-bezier(.16,1,.3,1)";
        bar.style.width = value;
      }, delay));
    });
  }

  function bindSpotlight(root) {
    var cards = root.querySelectorAll(SPOT_SELECTOR);
    for (var i = 0; i < cards.length; i++) {
      var c = cards[i];
      if (c.dataset.spotBound) continue;
      c.dataset.spotBound = "1";
      c.classList.add("fx-spot");
      (function (card) {
        card.addEventListener("pointermove", function (ev) {
          if (isReduced()) return;
          var r = card.getBoundingClientRect();
          if (!r.width || !r.height) return;
          card.style.setProperty("--mx", ((ev.clientX - r.left) / r.width * 100).toFixed(1) + "%");
          card.style.setProperty("--my", ((ev.clientY - r.top) / r.height * 100).toFixed(1) + "%");
        }, { passive: true });
      })(c);
    }
  }

  function pauseMedia(root) {
    root.querySelectorAll("video").forEach(function (video) {
      try { video.pause(); } catch (e) { /* 忽略 */ }
    });
  }

  function reset(root) {
    clearTimers();
    root.querySelectorAll("[data-draw]").forEach(function (path) {
      path.style.transition = "none";
      path.style.strokeDashoffset = path.style.strokeDasharray || 0;
    });
    root.querySelectorAll("[data-fill]").forEach(function (bar) {
      bar.style.transition = "none";
      bar.style.width = "0%";
    });
    pauseMedia(root);
  }

  function enter(el) {
    clearTimers();
    bindSpotlight(el);
    drawPaths(el);
    fillBars(el);
    var counters = el.querySelectorAll("[data-count-to]");
    counters.forEach(function (node, index) {
      if (isReduced()) {
        countUp(node);
      } else {
        timers.push(setTimeout(function () { countUp(node); }, 200 + index * 130));
      }
    });
  }

  var hooks = {};
  window.DECK_MOTION = hooks;
  window.DECK_MOTION.enter = enter;
  window.DECK_MOTION.leave = function (slide) {
    reset(slide);
  };
})();
