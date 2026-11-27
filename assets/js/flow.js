/* ============================================================
   Flow — 流程动态演示内核
   页面只需在 HTML 里标注，即可获得「节点依次点亮 → 连线绘制 →
   光点沿路径流动」的流程动画。

   标注约定（都在 slide 内）：
     [data-flow]                 流程容器（可多个，互不干扰）
     [data-fs="3"]               节点，按 data-fs 数值从小到大依次点亮
     [data-fp="3"]               SVG 连线，在节点 3 之前绘制出来
     [data-ftrack="3"]           光点在第 3 步移动时经过的路径段
     [data-ftoken]               圆点/图标，沿 data-ftrack 移动
     [data-fhold]                出现后不参与先后，仅随容器一起淡入

   调用：
     Flow.run(slideEl, { step: 420, token: true, hold: 900 })
     Flow.reset(slideEl)
   ============================================================ */
(function () {
  "use strict";

  var NS = "http://www.w3.org/2000/svg";

  function toArray(list) {
    return Array.prototype.slice.call(list);
  }

  function reduced() {
    return window.Deck && window.Deck.reduced && window.Deck.reduced();
  }

  function preparePath(path) {
    var length = 0;
    try { length = path.getTotalLength(); } catch (e) { length = 0; }
    if (!length) return 0;
    path.style.strokeDasharray = length + " " + length;
    path.style.strokeDashoffset = length;
    path.style.opacity = "0";
    return length;
  }

  function drawPath(path, duration) {
    if (!path) return;
    var length = Number(path.dataset.pathLength || 0);
    path.style.transition = "none";
    path.style.opacity = "0";
    path.style.strokeDashoffset = length;
    /* 双帧后启动过渡，确保上一帧样式已生效 */
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        path.style.transition = "stroke-dashoffset " + (duration || 720) + "ms cubic-bezier(.22,.61,.36,1), opacity 220ms linear";
        path.style.opacity = "1";
        path.style.strokeDashoffset = "0";
      });
    });
  }

  function pointAt(path, ratio) {
    try {
      return path.getPointAtLength(path.getTotalLength() * ratio);
    } catch (e) {
      return null;
    }
  }

  function moveToken(token, path, duration, onDone) {
    if (!token || !path) {
      if (onDone) onDone();
      return null;
    }
    var raf = 0;
    var cancelled = false;
    var start = 0;
    function step(now) {
      if (cancelled) return;
      if (!start) start = now;
      var ratio = Math.min(1, (now - start) / duration);
      var eased = ratio < 0.5 ? 2 * ratio * ratio : 1 - Math.pow(-2 * ratio + 2, 2) / 2;
      var point = pointAt(path, eased);
      if (point) {
        token.style.transform = "translate(" + point.x + "px," + point.y + "px)";
        token.style.opacity = ratio > 0.02 && ratio < 0.98 ? "1" : ratio >= 0.98 ? "0" : "0";
      }
      if (ratio < 1) raf = requestAnimationFrame(step);
      else { token.style.opacity = "0"; if (onDone) onDone(); }
    }
    token.style.opacity = "0";
    token.style.transition = "none";
    raf = requestAnimationFrame(step);
    return function () { cancelled = true; cancelAnimationFrame(raf); };
  }

  function run(root, options) {
    if (!root) return function () {};
    var opts = options || {};
    var stepMs = opts.step || 460;
    var pathMs = opts.path || 660;
    var tokenMs = opts.tokenDuration || 820;
    var showToken = opts.token !== false;

    var flows = toArray(root.querySelectorAll("[data-flow]"));
    if (!flows.length) flows = [root];

    var timers = [];
    var cleanups = [];
    var active = true;

    function later(fn, delay) {
      timers.push(setTimeout(function () { if (active) fn(); }, delay));
    }

    reset(root);

    /* 减少动态效果：直接给出终态，不做逐帧动画 */
    if (reduced()) {
      toArray(root.querySelectorAll("[data-fs], [data-fhold]")).forEach(function (el) {
        el.classList.add("is-on");
      });
      toArray(root.querySelectorAll("[data-fp]")).forEach(function (path) {
        var length = preparePath(path);
        path.dataset.pathLength = length;
        path.style.transition = "none";
        path.style.opacity = "1";
        path.style.strokeDashoffset = "0";
        path.dataset.drawn = "1";
      });
      toArray(root.querySelectorAll("[data-ftoken]")).forEach(function (token) {
        token.style.opacity = "0";
      });
      return function () { };
    }

    flows.forEach(function (flow, flowIndex) {
      var nodes = toArray(flow.querySelectorAll("[data-fs]")).sort(function (a, b) {
        return Number(a.dataset.fs) - Number(b.dataset.fs);
      });
      var paths = toArray(flow.querySelectorAll("[data-fp]"));
      var holds = toArray(flow.querySelectorAll("[data-fhold]"));
      var token = flow.querySelector("[data-ftoken]");
      paths.forEach(function (path) {
        var length = preparePath(path);
        path.dataset.pathLength = length;
      });
      var base = (opts.startDelay || 0) + flowIndex * (opts.flowGap || 0);

      holds.forEach(function (el, i) {
        later(function () { el.classList.add("is-on"); }, base + i * 60);
      });

      nodes.forEach(function (node, index) {
        var step = Number(node.dataset.fs) || index + 1;
        var delay = base + (step - 1) * stepMs;
        later(function () {
          paths.forEach(function (path) {
            if (Number(path.dataset.fp) <= step && !path.dataset.drawn) {
              path.dataset.drawn = "1";
              drawPath(path, pathMs);
            }
          });
          node.classList.add("is-on");
        }, delay);
        if (showToken && token) {
          var track = flow.querySelector('[data-ftrack="' + step + '"]');
          if (track) {
            later(function () {
              if (track.dataset.pathLength === undefined) {
                track.dataset.pathLength = preparePath(track);
                track.style.strokeDasharray = "none";
                track.style.strokeDashoffset = "0";
                track.style.opacity = "0";
              }
              var stop = moveToken(token, track, tokenMs);
              if (stop) cleanups.push(stop);
            }, delay + Math.round(stepMs * 0.35));
          }
        }
      });

      /* 全部步骤完成后可选的收尾高亮 */
      if (opts.finish) {
        later(function () { flow.classList.add("is-done"); }, base + nodes.length * stepMs + 240);
      }
    });

    return function () {
      active = false;
      timers.forEach(clearTimeout);
      timers = [];
      cleanups.forEach(function (fn) { if (fn) fn(); });
      cleanups = [];
    };
  }

  function reset(root) {
    if (!root) return;
    toArray(root.querySelectorAll("[data-fs], [data-fhold]")).forEach(function (el) {
      el.classList.remove("is-on");
    });
    toArray(root.querySelectorAll("[data-flow]")).forEach(function (el) {
      el.classList.remove("is-done");
    });
    toArray(root.querySelectorAll("[data-fp]")).forEach(function (path) {
      path.dataset.drawn = "";
      path.style.transition = "none";
      path.style.strokeDashoffset = path.dataset.pathLength || 0;
      path.style.opacity = "0";
    });
    toArray(root.querySelectorAll("[data-ftoken]")).forEach(function (token) {
      token.style.transform = "translate(0,0)";
      token.style.opacity = "0";
    });
  }

  /* 简易计数器，供流程页展示进度（可选） */
  function counter(root, selector) {
    var node = root.querySelector(selector);
    if (!node) return;
    var total = root.querySelectorAll("[data-fs]").length;
    var seen = 0;
    var observer = new MutationObserver(function () {
      seen = root.querySelectorAll("[data-fs].is-on").length;
      node.textContent = seen + "/" + total;
    });
    observer.observe(root, { subtree: true, attributes: true, attributeFilter: ["class"] });
    return function () { observer.disconnect(); };
  }

  window.Flow = { run: run, reset: reset, drawPath: drawPath, moveToken: moveToken, counter: counter };
})();
