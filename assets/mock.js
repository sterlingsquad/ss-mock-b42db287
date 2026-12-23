// 2027リニューアル モック 共通パーツ（ヘッダー・フッター・スマホ下部ボタン）
// 本番ではテーマのメニュー・フッターウィジェットに置き換える
(function () {
  var LIVE = 'https://sterling-squad.com';
  var prod = document.body.dataset.prod || '/';

  var menu = [
    ['長野（長野市）', [
      ['nagano.html', '長野の陸上クラブ（総合）', '小学生〜一般・全クラス'],
      [LIVE + '/project2028', '中学生 長距離クラス', 'PROJECT 2028・全中駅伝へ'],
      ['nagano.html#junior-sprint', '中学生 短距離クラス', '土曜・100m・200m'],
      ['class-start.html', 'ランニングスタートクラス', '初心者〜完走・サブ4.5'],
      ['class-general.html', '一般クラス', 'フルマラソン サブ3〜サブ4']]],
    ['埼玉（彩湖）', [['me-3.html', 'ME-3', 'サブ3.5〜サブ2.5・日曜朝']]],
    ['どこからでも', [
      ['personal.html', '完全個別サポート', '長野・東京・埼玉／オンライン'],
      ['price.html', 'クラス・料金一覧', '全クラスを比較']]]
  ];

  var dd = '', sp = '';
  menu.forEach(function (g) {
    dd += '<b>' + g[0] + '</b>';
    sp += '<b>' + g[0] + '</b>';
    g[1].forEach(function (m) {
      dd += '<a href="' + m[0] + '">' + m[1] + '<small>' + m[2] + '</small></a>';
      sp += '<a href="' + m[0] + '">' + m[1] + '</a>';
    });
    if (g[1].length % 2) dd += '<a></a>';
  });

  var header =
    '<div class="mock-note">モック（確認用）— 本番には未反映｜反映先: <a href="' + LIVE + prod + '" target="_blank">' + LIVE.replace('https://', '') + prod + '</a></div>' +
    '<header class="hd"><div class="wrap">' +
    '<a class="logo" href="index.html"><img src="assets/img/logo-dark.png" alt="Sterling Squad" width="223" height="46"></a>' +
    '<nav class="gnav" aria-label="メインメニュー"><div><a class="top" href="index.html#classes">クラスを探す ▾</a><div class="dd">' + dd + '</div></div>' +
    '<a class="top" href="price.html">料金</a>' +
    '<a class="top" href="coaches.html">コーチ</a>' +
    '<a class="top" href="column.html">コラム</a>' +
    '<a class="top" href="news.html">ニュース</a></nav>' +
    '<a class="btn btn-y cta" href="trial.html">無料体験会に申し込む</a>' +
    '<button class="burger" aria-label="メニュー" aria-expanded="false">☰</button></div></header>' +
    '<nav class="spnav" aria-label="メニュー">' + sp + '<b>そのほか</b><a href="trial.html">体験会・申し込み</a><a href="coaches.html">コーチ紹介</a><a href="column.html">コラム</a><a href="news.html">ニュース</a><a href="application.html">入会申し込み</a><a href="contact.html">お問い合わせ</a><a class="btn btn-y" href="trial.html">無料体験会に申し込む</a></nav>';

  var footer =
    '<footer class="ft"><div class="wrap"><div class="fcols">' +
    '<div><img class="flogo" src="assets/img/logo-light.png" alt="Sterling Squad" width="196" height="40"><p class="base">長野・埼玉・東京のランニングクラブ。運営：株式会社BUENO sports</p><div class="fsns"><a href="https://www.instagram.com/sterlingsquad_running/" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none"/></svg>Instagram</a><a href="https://note.com/sterling_squad" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" fill="currentColor"/><path d="M7.5 17V9.2c0-.7.5-1.2 1.2-1.2h4.6c1.8 0 3.2 1.4 3.2 3.2V17" fill="none" stroke="#0b0b0b" stroke-width="2"/></svg>note</a></div>' +
    '<p class="base"><b style="color:#fff">長野校</b><br>長野運動公園総合運動場（長野市吉田5丁目1-19）<br>BUENO sportsジム（長野市川中島町原1396-4）</p>' +
    '<p class="base"><b style="color:#fff">ME-3（埼玉）</b><br>彩湖・道満グリーンパーク（戸田市重瀬745）</p></div>' +
    '<div><h4>長野のクラス</h4><ul><li><a href="nagano.html">長野の陸上クラブ（総合）</a></li><li><a href="nagano.html#classes">小学生クラス</a></li><li><a href="' + LIVE + '/project2028">中学生 長距離クラス（PROJECT 2028）</a></li><li><a href="nagano.html#junior-sprint">中学生 短距離クラス</a></li><li><a href="class-start.html">ランニングスタートクラス</a></li><li><a href="class-general.html">一般クラス（サブ3〜4）</a></li></ul></div>' +
    '<div><h4>そのほかのサービス</h4><ul><li><a href="me-3.html">ME-3（埼玉・彩湖）</a></li><li><a href="personal.html">完全個別サポート</a></li><li><a href="price.html">クラス・料金一覧</a></li><li><a href="trial.html">体験会・単発レッスン</a></li><li><a href="application.html">入会申し込み</a></li></ul></div>' +
    '<div><h4>Sterling Squadについて</h4><ul><li><a href="coaches.html">コーチ紹介</a></li><li><a href="column.html">コラム</a></li><li><a href="news.html">ニュース</a></li><li><a href="contact.html">お問い合わせ</a></li><li><a href="' + LIVE + '/regulation">クラブ会員規約</a></li><li><a href="' + LIVE + '/me-3-regulation">ME-3 会員規約</a></li><li><a href="' + LIVE + '/privacy-policy">プライバシーポリシー</a></li><li><a href="' + LIVE + '/legal">特定商取引法に基づく表記</a></li></ul></div>' +
    '</div><div class="copy">Copyright © STERLING SQUAD All Rights Reserved.</div></div></footer>' +
    '<div class="mbar"><a class="btn btn-y" href="trial.html">無料体験会</a><a class="btn btn-k" href="index.html#classes">クラスを探す</a></div>';

  // コーチ紹介（<div data-coaches="yz mo ka"> の順で並べる。代表の吉澤が先頭）
  // 写真は crop_coaches.py で同じ構図（頭〜胸のロゴ）に切り抜いた正方形
  var UP = LIVE + '/wp-content/uploads/2026/03/';
  var COACH = {
    yz: ['assets/img/coach-yz.jpg', 'PHYSICAL TRAINER｜代表', '吉澤 和宏',
      ['五輪日本代表選手を担当したフィジカルトレーナー', '青山学院大学（箱根駅伝優勝）・第一生命などを担当', 'NSCA-CPT']],
    mo: ['assets/img/coach-mo.jpg', 'RUNNING COACH', '森田 歩希',
      ['青山学院大学OB・箱根駅伝2区区間賞／3区区間賞（区間新）・4連覇', '中学時代に5000m 14分38秒99（当時の日本中学記録）', '5000m 13分43秒・ハーフ 1時間01分28秒']],
    ka: ['assets/img/coach-ka.jpg', 'PLAYING COACH｜ME-3代表', '金子 元気',
      ['城西大学OB・箱根駅伝／全日本大学駅伝 出走', '10000m 28分54秒・ハーフ 62分16秒', '現役ランナー兼クリエイター']]
  };
  document.querySelectorAll('[data-coaches]').forEach(function (el) {
    var ids = el.dataset.coaches.split(' ');
    el.className = 'cgrid' + (ids.length === 2 ? ' duo' : '');
    el.innerHTML = ids.map(function (k) {
      var c = COACH[k];
      return '<div class="coach"><div class="ph" style="background-image:url(' + c[0] + ');' + (c[4] || '') + '"></div><div class="bd"><div class="role">' + c[1] +
        '</div><h3>' + c[2] + '</h3><ul><li>' + c[3].join('</li><li>') + '</li></ul></div></div>';
    }).join('');
  });

  document.body.insertAdjacentHTML('afterbegin', header);
  document.body.insertAdjacentHTML('beforeend', footer);

  // 見出しなどを文節で改行する（「そのま／ま」のような変な位置で折り返さない）
  // 区切ってよい位置にだけ幅ゼロの空白を入れ、CSSの word-break:keep-all と組み合わせる
  if (window.Intl && Intl.Segmenter) {
    var seg = new Intl.Segmenter('ja', { granularity: 'word' });
    var HIRA = /^[ぁ-ゟ]+$/, KATA = /^[゠-ヿ]+$/;
    var AFTER = /[、。・！？!?）」』／｜,)\s]$/, BEFORE = /^[（「『(]/, NOHEAD = /^[ーぁぃぅぇぉっゃゅょァィゥェォッャュョ、。・！？!?）」』／｜,)〜～]/;
    var ok = function (a, b) {
      if (NOHEAD.test(b) || /[（「『(]$/.test(a)) return false;
      if (AFTER.test(a) || BEFORE.test(b)) return true;
      if (/[ぁ-ゟ]$/.test(a) && !HIRA.test(b)) return true;
      return KATA.test(a) && KATA.test(b) && a.length > 2 && b.length > 2;
    };
    var PHRASE = 'h1,h2,h3,h4,summary,.checks li,.facts b,.for,.nm,.role,.p28 strong,.cross b,.cross small,.btn,.step h3,.feat b,.cc .t,.kicker';
    document.querySelectorAll(PHRASE).forEach(function (el) {
      if (el.closest('.ss27-legacy')) return; // 旧デザインの本文はそのまま
      el.classList.add('phr');
      var w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), n, nodes = [];
      while ((n = w.nextNode())) nodes.push(n);
      nodes.forEach(function (t) {
        var parts = Array.from(seg.segment(t.data), function (s) { return s.segment; });
        // 「｜」の直前では改行しない（行頭に｜が来ないように）
        t.data = parts.map(function (p, i) { return i && ok(parts[i - 1], p) ? '​' + p : p; }).join('').replace(/(\S)\u200b?([｜|])/g, '$1\u2060$2');
      });
    });
  }

  // スマホのメニュー：開いている間はページをスクロールさせない。ボタンは ☰ ⇄ ✕
  var burger = document.querySelector('.burger'), spnav = document.querySelector('.spnav');
  function setNav(open) {
    if (open) {
      // ヘッダーが隠れかけていても必ず出し、その下からメニューを開く
      var hd = document.querySelector('.hd'), note = document.querySelector('.mock-note');
      hd.classList.remove('fx-hide');
      document.documentElement.style.setProperty('--hdb', Math.max(0, note ? note.getBoundingClientRect().bottom : 0) + hd.offsetHeight + 'px');
    }
    spnav.classList.toggle('open', open);
    document.body.classList.toggle('nav-open', open);
    burger.textContent = open ? '✕' : '☰';
    burger.setAttribute('aria-expanded', open);
  }
  burger.addEventListener('click', function () { setNav(!spnav.classList.contains('open')); });
  spnav.addEventListener('click', function (e) { if (e.target.closest('a')) setNav(false); });

  // スマホ（ホバーできない端末）では、コーチの写真が画面の中ほどに来たらカラーにする
  if (window.matchMedia('(hover: none)').matches && 'IntersectionObserver' in window) {
    var cio = new IntersectionObserver(function (es) {
      es.forEach(function (e) { e.target.classList.toggle('fx-color', e.isIntersecting); });
    }, { rootMargin: '-30% 0px -30% 0px' });
    document.querySelectorAll('.coach, .cprof').forEach(function (el) { if (!el.closest('.ss27-legacy')) cio.observe(el); });
  }

  // フォームの条件付き表示（本番は Conditional Fields for CF7 で同じ動きにする）
  // data-show="name=値1|値2"。「;」はまたは、「&」はかつ（例："plan=a|b;plan=c&grade=kid"）
  document.querySelectorAll('[data-show]').forEach(function (el) {
    var form = el.closest('form');
    function hit(cond) {
      var m = cond.split('='), vals = m[1].split('|');
      return Array.prototype.some.call(form.querySelectorAll('[name="' + m[0] + '"]'), function (i) {
        // 「^」で始まる値は前方一致（フォームの値が長い選択肢名そのままのため）
        return (i.type === 'radio' ? i.checked : true) && vals.some(function (x) {
          return x.charAt(0) === '^' ? i.value.indexOf(x.slice(1)) === 0 : x === i.value;
        });
      });
    }
    function upd() {
      el.style.display = el.dataset.show.split(';').some(function (any) { return any.split('&').every(hit); }) ? '' : 'none';
    }
    form.addEventListener('change', upd); upd();
  });

  // メールアドレスの確認欄：一致しなければその場で知らせる（本番はスニペット「メールアドレス一致」が送信時にも同じ文言で止める）
  document.querySelectorAll('input[name="your-email-confirm"]').forEach(function (c) {
    var e = c.form.querySelector('input[name="your-email"]');
    var msg = document.createElement('small');
    msg.className = 'err'; msg.textContent = '確認用のメールアドレスが一致しません。';
    c.insertAdjacentElement('afterend', msg);
    function chk() { msg.style.display = c.value && c.value.trim() !== e.value.trim() ? 'block' : 'none'; }
    c.addEventListener('input', chk); e.addEventListener('input', chk); chk();
  });

  // クラスの絞り込み（トップ）
  document.querySelectorAll('.chips button').forEach(function (b) {
    b.addEventListener('click', function () {
      document.querySelectorAll('.chips button').forEach(function (x) { x.classList.toggle('on', x === b); });
      var f = b.dataset.f;
      document.querySelectorAll('.card[data-t]').forEach(function (c) {
        var hit = c.dataset.t.split(' ').indexOf(f) >= 0;
        c.classList.toggle('dim', f !== 'all' && !hit);
        c.classList.toggle('pick', f !== 'all' && hit);
      });
    });
  });
})();
