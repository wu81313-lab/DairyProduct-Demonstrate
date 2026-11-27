/* ============================================================
   逐页动效：数字滚动、矢量路径绘制、进度填充、视频生命周期
   ============================================================ */
(function () {
  "use strict";

  var timers = [];

  function clearTimers() {
    timers.forEach(function (id) { clearTimeout(id); });
    timers = [];
  }

  function countUp(el) {
    var target = parseFloat(el.dataset.countTo);
    if (isNaN(target)) return;
    var decimals = Number(el.dataset.decimals || 0);
    var suffix = el.dataset.suffix || "";
    var prefix = el.dataset.prefix || "";
    var duration = Number(el.dataset.duration || 1200);
    if (el.ownerDocument.defaultView.Deck && el.ownerDocument.defaultView.Deck.reduced()) {
      el.textContent = prefix + target.toFixed(decimals) + suffix;
      return;
    }
    var start = performance.now();
    function step(now) {
      var progress = Math.min(1, (now - start) / duration);
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = prefix + (target * eased).toFixed(decimals) + suffix;
      if (progress < 1) requestAnimationFrame(step);
    }
    el.textContent = prefix + (0).toFixed(decimals) + suffix;
    requestAnimationFrame(step);
  }

  function drawPaths(root) {
    root.querySelectorAll("[data-draw]").forEach(function (path, index) {
      var length = 0;
      try { length = path.getTotalLength(); } catch (e) { length = 0; }
      if (!length) return;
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
    root.querySelectorAll("[data-fill]").forEach(function (bar, index) {
      var value = bar.dataset.fill;
      bar.style.width = "0%";
      var delay = Number(bar.dataset.fillDelay || index * 90);
      timers.push(setTimeout(function () { bar.style.width = value; }, delay));
    });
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
    root.querySelectorAll("[data-count-to]").forEach(function (el) {
      el.textContent = "";
    });
    root.querySelectorAll("[data-fill]").forEach(function (bar) { bar.style.width = "0%"; });
    pauseMedia(root);
  }

  function enter(el) {
    clearTimers();
    drawPaths(el);
    fillBars(el);
    el.querySelectorAll("[data-count-to]").forEach(function (node, index) {
      timers.push(setTimeout(function () { countUp(node); }, 240 + index * 140));
    });
  }

  /* 逐页钩子：键为页码，值为进入时执行的函数 */
  var hooks = {};

  // 覆盖页动效由 CSS 承担，P29 案例视频仅做生命周期管理。
  [3, 4, 5, 6, 7, 9, 10, 13, 14, 16, 17, 19, 20, 21, 24, 26, 27, 28, 29, 31, 32, 33, 34,
   36, 37, 38, 40, 41, 42, 43, 44, 46, 48, 49, 50, 51, 52, 54].forEach(function (page) {
    hooks[page] = function (slide) { enter(slide); };
  });

  window.DECK_MOTION = hooks;
  window.DECK_MOTION.leave = function (slide) {
    reset(slide);
  };
})();
