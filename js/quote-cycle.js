(function () {
  var HOLD_MS = 10000;

  var cyclers = Array.prototype.slice.call(document.querySelectorAll('.quote-cycler'))
    .map(function (cycler) {
      var slides = Array.prototype.slice.call(cycler.querySelectorAll('.quote-slide'));
      var group = cycler.closest('.quote-cycler-group') || cycler;
      var dotsWrap = group.querySelector('.quote-dots');
      var dots = [];

      if (dotsWrap && slides.length > 1) {
        slides.forEach(function (_, i) {
          var dot = document.createElement('button');
          dot.type = 'button';
          dot.className = 'quote-dot' + (i === 0 ? ' is-active' : '');
          dot.setAttribute('aria-label', 'Show quote ' + (i + 1));
          dotsWrap.appendChild(dot);
          dots.push(dot);
        });
      }

      return {
        group: group,
        slides: slides,
        dots: dots,
        index: 0,
        paused: false
      };
    })
    .filter(function (c) { return c.slides.length > 1; });

  if (!cyclers.length) return;

  function show(c, next) {
    c.slides[c.index].classList.remove('is-active');
    if (c.dots[c.index]) c.dots[c.index].classList.remove('is-active');
    c.index = (next + c.slides.length) % c.slides.length;
    c.slides[c.index].classList.add('is-active');
    if (c.dots[c.index]) c.dots[c.index].classList.add('is-active');
  }

  cyclers.forEach(function (c) {
    c.group.addEventListener('mouseenter', function () { c.paused = true; });
    c.group.addEventListener('mouseleave', function () { c.paused = false; });

    c.dots.forEach(function (dot, i) {
      dot.addEventListener('click', function () { show(c, i); });
    });
  });

  setInterval(function () {
    cyclers.forEach(function (c) {
      if (c.paused) return;
      show(c, c.index + 1);
    });
  }, HOLD_MS);
})();
