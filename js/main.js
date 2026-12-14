(function () {
  var nav = document.getElementById('nav');
  var menu = document.getElementById('menu');
  var toggle = document.querySelector('.nav-toggle');

  function onScroll() { nav.classList.toggle('solid', window.scrollY > 60); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  toggle.addEventListener('click', function () {
    var open = menu.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
    if (open) nav.classList.add('solid'); else onScroll();
  });
  menu.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') { menu.classList.remove('open'); toggle.setAttribute('aria-expanded', false); }
  });

  document.getElementById('year').textContent = new Date().getFullYear();

  // Fade sections in as they scroll into view
  var targets = document.querySelectorAll('.head, .split > *, .card, .person, .timeline article, .tools a, .gallery a, .strip img, .band .wrap');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { threshold: 0.12 });
    targets.forEach(function (el) { el.classList.add('reveal'); io.observe(el); });
  }

  // Lightbox for gallery photos and workshop posters
  var box = document.getElementById('lightbox');
  var boxImg = box.querySelector('img');
  var boxCap = box.querySelector('p');
  function close() { box.hidden = true; boxImg.src = ''; }
  document.querySelectorAll('.gallery a, a.poster').forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      var img = a.querySelector('img');
      boxImg.src = a.getAttribute('href');
      boxImg.alt = img.alt;
      boxCap.textContent = img.alt;
      box.hidden = false;
    });
  });
  box.addEventListener('click', function (e) { if (e.target !== boxImg) close(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
})();

// Publication tabs
(function () {
  var tabs = document.querySelectorAll('.tabs [role="tab"]');
  tabs.forEach(function (t) {
    t.addEventListener('click', function () {
      tabs.forEach(function (o) {
        var on = o === t;
        o.setAttribute('aria-selected', on);
        document.getElementById(o.getAttribute('aria-controls')).hidden = !on;
      });
    });
  });
})();
