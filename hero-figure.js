/* Hero: stickers saindo da cabeça.
   Quando a página abre, os stickers saem juntos de trás da cabeça da
   ilustração: sobem em curva, abrem em leque e desaceleram até o lugar
   onde já ficam. Também desenha o vapor saindo da xícara de café. */
(function () {
  var hero = document.querySelector('.hero-intro');
  var figure = document.getElementById('heroFigure');
  var stickers = Array.prototype.slice.call(document.querySelectorAll('.hero-sticker'));
  if (!hero || !figure) return;

  var HEAD_X = 0.499, HEAD_Y = 0.20;      // centro da cabeça na ilustração
  var DELAY = 500, DURATION = 2400;
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Vapor do café: três fumacinhas em cima da xícara
  figure.insertAdjacentHTML('beforeend',
    '<svg class="hero-steam" viewBox="0 0 1055 685" aria-hidden="true">' +
    '<path d="M852 513c-12-14 10-26 0-42s10-26 0-40"/>' +
    '<path d="M873 509c-12-14 10-26 0-42s10-26 0-40"/>' +
    '<path d="M894 513c-12-14 10-26 0-42s10-26 0-40"/>' +
    '</svg>');

  // Ponto de uma curva quadrática
  function q(p0, p1, p2, t) {
    var u = 1 - t;
    return [u * u * p0[0] + 2 * u * t * p1[0] + t * t * p2[0],
            u * u * p0[1] + 2 * u * t * p1[1] + t * t * p2[1]];
  }

  function play() {
    hero.classList.remove('is-hidden');
    if (reduced || !stickers.length || !Element.prototype.animate) return;

    var f = figure.getBoundingClientRect();
    var head = [f.left + f.width * HEAD_X, f.top + f.height * HEAD_Y];

    stickers.forEach(function (el) {
      var r = el.getBoundingClientRect();
      var end = [r.left + r.width / 2, r.top + r.height / 2];
      // sobe primeiro e depois abre para o lado
      var ctrl = [head[0] + (end[0] - head[0]) * 0.18,
                  end[1] + (head[1] - end[1]) * 0.05];
      var frames = [], N = 16;
      for (var k = 0; k <= N; k++) {
        var t = k / N, p = q(head, ctrl, end, t);
        frames.push({
          offset: t,
          translate: (p[0] - end[0]) + 'px ' + (p[1] - end[1]) + 'px',
          scale: 0.35 + 0.65 * Math.min(1, t * 1.6)
        });
      }
      el.animate(frames, {
        duration: DURATION, delay: DELAY,
        easing: 'cubic-bezier(.22,.7,.25,1)', fill: 'backwards'
      });
    });
  }

  // Espera a ilustração carregar para medir a posição da cabeça
  var img = figure.querySelector('img');
  if (img.complete) play(); else img.addEventListener('load', play);
  img.addEventListener('error', function () { hero.classList.remove('is-hidden'); });
})();
