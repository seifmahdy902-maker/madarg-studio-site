/* مدارج استوديو v2 — سكريبت صغير: القايمة، القطع المتحركة، فيديوهات القصص (تحميل عند الضغط). */
(function () {
  'use strict';
  var d = document;

  /* القايمة */
  var btn = d.querySelector('.menu-btn'), nav = d.getElementById('nav');
  if (btn && nav) {
    var setOpen = function (o) {
      nav.classList.toggle('open', o);
      btn.setAttribute('aria-expanded', o ? 'true' : 'false');
      btn.setAttribute('aria-label', o ? 'اقفل القايمة' : 'افتح القايمة');
      d.body.style.overflow = o ? 'hidden' : '';
    };
    btn.addEventListener('click', function () { setOpen(btn.getAttribute('aria-expanded') !== 'true'); });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
    d.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') { setOpen(false); btn.focus(); }
    });
    var mq = window.matchMedia('(min-width:901px)');
    var onMq = function () { if (mq.matches) setOpen(false); };
    if (mq.addEventListener) mq.addEventListener('change', onMq);
  }

  /* القطع المتحركة: إيقاف وتشغيل، ووقف لما تطلع من الشاشة، واحترام تقليل الحركة */
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var pieces = d.querySelectorAll('.piece');
  var anims = function (el) { return el.getAnimations ? el.getAnimations({ subtree: true }) : []; };
  pieces.forEach(function (p) {
    var t = p.querySelector('.piece-toggle');
    var hold = parseFloat(p.getAttribute('data-hold') || '3000');
    var userPaused = false;
    var setPaused = function (v) {
      anims(p).forEach(function (a) { try { v ? a.pause() : a.play(); } catch (e) {} });
    };
    if (reduce) {
      userPaused = true;
      anims(p).forEach(function (a) { try { a.pause(); a.currentTime = hold; } catch (e) {} });
      if (t) { t.setAttribute('aria-pressed', 'true'); t.setAttribute('aria-label', 'شغّل الحركة'); }
    }
    if (t) t.addEventListener('click', function () {
      userPaused = !userPaused;
      if (!userPaused) { /* رجوع من الحالة المجمدة: ابدأ من الأول */ anims(p).forEach(function (a) { try { a.currentTime = 0; } catch (e) {} }); }
      setPaused(userPaused);
      t.setAttribute('aria-pressed', userPaused ? 'true' : 'false');
      t.setAttribute('aria-label', userPaused ? 'شغّل الحركة' : 'وقّف الحركة');
    });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (!userPaused) setPaused(!e.isIntersecting); });
      }, { rootMargin: '80px' }).observe(p);
    }
  });

  /* فيديوهات القصص: صورة أولًا، والمشغّل بيتحمّل لما حد يضغط */
  d.querySelectorAll('.story-play').forEach(function (b) {
    b.addEventListener('click', function () {
      var id = b.getAttribute('data-yt');
      if (!/^[A-Za-z0-9_-]{11}$/.test(id)) return;
      var f = d.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0&playsinline=1';
      f.title = b.getAttribute('data-title') || 'فيديو';
      f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      f.setAttribute('allowfullscreen', '');
      b.parentNode.appendChild(f);
      b.remove();
      f.focus();
    });
  });
})();
