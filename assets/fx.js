// 2027リニューアル 演出（エフェクト）。mock.js（ヘッダー挿入）の後に読み込む
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---- ヒーロー：背景を別レイヤーにしてゆっくり寄せる／見出しを1行ずつ出す ----
  // 旧デザインのまま残すページの本文（.ss27-legacy）には演出をかけない
  var notLegacy = function (el) { return !el.closest('.ss27-legacy'); };
  Array.prototype.filter.call(document.querySelectorAll('.hero, .phero'), notLegacy).forEach(function (h) {
    var bg = document.createElement('div');
    bg.className = 'fx-bg';
    bg.style.backgroundImage = getComputedStyle(h).backgroundImage;
    h.style.backgroundImage = 'none';
    h.insertBefore(bg, h.firstChild);
    var h1 = h.querySelector('h1');
    if (h1) {
      h1.innerHTML = h1.innerHTML.split(/<br\s*\/?>/).map(function (line, i) {
        return '<span class="fx-line"><span style="animation-delay:' + (0.15 + i * 0.12) + 's">' + line + '</span></span>';
      }).join('');
    }
    var delay = 0.5;
    h.querySelectorAll('.kicker, p, .proof, .facts, .btns, .perks, .crumb').forEach(function (el) {
      el.classList.add('fx-intro');
      el.style.animationDelay = (delay += 0.08) + 's';
    });
  });

  // ---- スクロールで表示（よく使う部品に自動で付ける。並んでいる物は少しずつ遅らせる） ----
  var SEL = 'h2.sec, .lead, .cc, .card, .wcard, .coach, .voice, .step, .feat > div, .faq details, .prow, .spec-t, .checks li, .two .img, .cross a, .news li, .guide > div, .mee > div, .combo > div, .pace > div';
  var items = Array.prototype.filter.call(document.querySelectorAll(SEL), notLegacy);
  items.forEach(function (el) {
    el.classList.add('fx-r');
    var sib = Array.prototype.filter.call(el.parentNode.children, function (c) { return c.matches(SEL); });
    var i = sib.indexOf(el);
    if (i > 0) el.style.setProperty('--d', Math.min(i, 8) * 0.07 + 's');
  });
  if (reduce || !('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('fx-in'); });
  } else {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('fx-in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    items.forEach(function (el) { io.observe(el); });
  }

  // ---- スクロール進捗バー・ヘッダーの出し入れ・下層ページの視差 ----
  var bar = document.createElement('div');
  bar.className = 'fx-progress';
  document.body.appendChild(bar);
  var hd = document.querySelector('.hd');
  var pbg = document.querySelector('.phero .fx-bg');
  var lastY = 0, ticking = false;
  function onScroll() {
    var y = window.scrollY, max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = 'scaleX(' + (max > 0 ? y / max : 0) + ')';
    if (hd && !reduce) {
      hd.classList.toggle('fx-solid', y > 10);
      hd.classList.toggle('fx-hide', y > 400 && y > lastY && !document.querySelector('.spnav.open'));
    }
    if (pbg && !reduce) pbg.style.setProperty('--py', y * 0.25 + 'px');
    lastY = y; ticking = false;
  }
  addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });

  // ---- クラスを探す：選んだ目的に合うクラスを強調（並び順は変えない） ----
  var seg = document.querySelector('.seg');
  if (seg) {
    var ind = seg.querySelector('.seg-ind');
    var cards = document.querySelectorAll('.finder .cc');
    function moveInd(b) {
      ind.style.width = b.offsetWidth + 'px';
      ind.style.height = b.offsetHeight + 'px';
      ind.style.transform = 'translate(' + b.offsetLeft + 'px,' + b.offsetTop + 'px)';
    }
    function apply(f) {
      cards.forEach(function (c) {
        var hit = c.dataset.t.split(' ').indexOf(f) >= 0;
        c.classList.toggle('dim', f !== 'all' && !hit);
        c.classList.toggle('pick', f !== 'all' && hit);
      });
      // スマホの横スクロール：各段の最初の該当カードを見せる
      document.querySelectorAll('.finder .ccs').forEach(function (row) {
        var first = row.querySelector('.cc.pick') || row.querySelector('.cc');
        row.scrollTo({ left: first.offsetLeft - row.offsetLeft - 20, behavior: reduce ? 'auto' : 'smooth' });
      });
    }
    seg.querySelectorAll('button').forEach(function (b) {
      b.addEventListener('click', function () {
        seg.querySelectorAll('button').forEach(function (x) { x.classList.toggle('on', x === b); });
        moveInd(b);
        apply(b.dataset.f);
      });
    });
    requestAnimationFrame(function () { moveInd(seg.querySelector('button.on')); });
    addEventListener('resize', function () { moveInd(seg.querySelector('button.on')); });
  }
})();
