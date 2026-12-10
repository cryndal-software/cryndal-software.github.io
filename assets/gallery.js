/* Copyright © 2026 Cryndal Software
   Screenshot viewer: click any picture in a .shots block to open it full size,
   then use the arrows, a swipe or the keyboard to move between the pictures. */
(function () {
  var boxes = document.querySelectorAll('.shots');
  if (!boxes.length) return;

  var lb = document.createElement('div');
  lb.className = 'lightbox';
  lb.setAttribute('role', 'dialog');
  lb.setAttribute('aria-modal', 'true');
  lb.setAttribute('aria-label', 'Screenshot');
  lb.innerHTML =
    '<button type="button" class="lb-close" aria-label="Close">\u00d7</button>' +
    '<button type="button" class="lb-prev" aria-label="Previous screenshot">\u2039</button>' +
    '<img alt="">' +
    '<button type="button" class="lb-next" aria-label="Next screenshot">\u203a</button>' +
    '<div class="lb-count"></div>';
  document.body.appendChild(lb);

  var view = lb.querySelector('img');
  var counter = lb.querySelector('.lb-count');
  var items = [];
  var at = 0;

  function show() {
    var item = items[at];
    view.src = item.currentSrc || item.src;
    view.alt = item.alt || '';
    counter.textContent = at + 1 + ' / ' + items.length;
    [at - 1, at + 1].forEach(function (n) {
      var next = items[(n + items.length) % items.length];
      if (next && next !== item) new Image().src = next.currentSrc || next.src;
    });
  }

  function open(list, index) {
    items = list;
    at = index;
    show();
    lb.classList.add('on');
    document.documentElement.style.overflow = 'hidden';
  }

  function close() {
    lb.classList.remove('on');
    document.documentElement.style.overflow = '';
    view.removeAttribute('src');
  }

  function step(by) {
    if (items.length < 2) return;
    at = (at + by + items.length) % items.length;
    show();
  }

  boxes.forEach(function (box) {
    var list = Array.prototype.slice.call(box.querySelectorAll('img'));
    if (!list.length) return;
    list.forEach(function (img, index) {
      var hit = img.closest('a') || img;
      hit.style.cursor = 'zoom-in';
      hit.addEventListener('click', function (event) {
        event.preventDefault();
        open(list, index);
      });
    });
  });

  lb.querySelector('.lb-close').addEventListener('click', close);
  lb.querySelector('.lb-prev').addEventListener('click', function () { step(-1); });
  lb.querySelector('.lb-next').addEventListener('click', function () { step(1); });
  lb.addEventListener('click', function (event) {
    if (event.target === lb) close();
  });

  document.addEventListener('keydown', function (event) {
    if (!lb.classList.contains('on')) return;
    if (event.key === 'Escape') close();
    else if (event.key === 'ArrowLeft') step(-1);
    else if (event.key === 'ArrowRight') step(1);
  });

  var startX = 0, startY = 0, tracking = false;
  lb.addEventListener('touchstart', function (event) {
    if (event.touches.length !== 1) return;
    startX = event.touches[0].clientX;
    startY = event.touches[0].clientY;
    tracking = true;
  }, { passive: true });
  lb.addEventListener('touchend', function (event) {
    if (!tracking) return;
    tracking = false;
    var touch = event.changedTouches[0];
    var dx = touch.clientX - startX;
    var dy = touch.clientY - startY;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1);
    else if (dy > 90 && Math.abs(dy) > Math.abs(dx)) close();
  }, { passive: true });
})();
