(function () {
  var photos = window.PHOTOS, base = window.PHOTO_BASE, label = window.PHOTO_LABEL;
  var root = document.getElementById('gallery');
  if (!root || !photos) return;
  var current = 0;

  root.innerHTML =
    '<div class="gal-bar"><span class="gal-count" id="galCount"></span>' +
    '<button type="button" class="gal-toggle" id="galToggle">Make it grid</button></div>' +
    '<div class="gal-viewer" id="galViewer">' +
      '<button type="button" class="gal-arrow gal-prev" id="galPrev" aria-label="Previous photo">&#10094;</button>' +
      '<img id="galMain" alt="">' +
      '<button type="button" class="gal-arrow gal-next" id="galNext" aria-label="Next photo">&#10095;</button>' +
    '</div>' +
    '<div class="gal-thumbs" id="galThumbs"></div>' +
    '<div class="gallery-grid" id="galGrid" hidden></div>';

  var main = document.getElementById('galMain'), count = document.getElementById('galCount');
  var thumbs = document.getElementById('galThumbs'), grid = document.getElementById('galGrid');
  var viewer = document.getElementById('galViewer'), toggle = document.getElementById('galToggle');
  var tEls = [];

  photos.forEach(function (name, i) {
    var t = document.createElement('img');
    t.src = base + name; t.alt = label + ' thumbnail ' + (i + 1); t.loading = 'lazy';
    t.addEventListener('click', function () { show(i); });
    thumbs.appendChild(t); tEls.push(t);
    var g = document.createElement('img');
    g.src = base + name; g.alt = label + ' photo ' + (i + 1); g.loading = 'lazy';
    g.addEventListener('click', function () { openLightbox(i); });
    grid.appendChild(g);
  });

  function show(i) {
    current = (i + photos.length) % photos.length;
    main.src = base + photos[current];
    main.alt = label + ' photo ' + (current + 1);
    count.textContent = (current + 1) + ' / ' + photos.length;
    tEls.forEach(function (t, k) { t.classList.toggle('on', k === current); });
    var on = tEls[current];
    thumbs.scrollTo({ left: on.offsetLeft - thumbs.clientWidth / 2 + on.clientWidth / 2, behavior: 'smooth' });
  }

  var gridMode = false;
  toggle.addEventListener('click', function () {
    gridMode = !gridMode;
    grid.hidden = !gridMode; viewer.hidden = gridMode; thumbs.hidden = gridMode;
    count.hidden = gridMode;
    toggle.textContent = gridMode ? 'Back to slideshow' : 'Make it grid';
  });
  document.getElementById('galPrev').addEventListener('click', function () { show(current - 1); });
  document.getElementById('galNext').addEventListener('click', function () { show(current + 1); });
  main.addEventListener('click', function () { openLightbox(current); });

  var lb = document.getElementById('lightbox'), lbImg = document.getElementById('lightboxImg');
  var lbCount = document.getElementById('lightboxCount'), lbIdx = 0;
  function lbShow() { lbImg.src = base + photos[lbIdx]; lbCount.textContent = (lbIdx + 1) + ' / ' + photos.length; }
  function openLightbox(i) { lbIdx = i; lbShow(); lb.classList.add('open'); }
  function closeLb() { lb.classList.remove('open'); show(lbIdx); }
  function lbNav(d) { lbIdx = (lbIdx + d + photos.length) % photos.length; lbShow(); }
  document.getElementById('lightboxClose').addEventListener('click', closeLb);
  document.getElementById('lightboxPrev').addEventListener('click', function (e) { e.stopPropagation(); lbNav(-1); });
  document.getElementById('lightboxNext').addEventListener('click', function (e) { e.stopPropagation(); lbNav(1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });
  document.addEventListener('keydown', function (e) {
    if (lb.classList.contains('open')) {
      if (e.key === 'Escape') closeLb();
      if (e.key === 'ArrowLeft') lbNav(-1);
      if (e.key === 'ArrowRight') lbNav(1);
    } else if (!gridMode) {
      if (e.key === 'ArrowLeft') show(current - 1);
      if (e.key === 'ArrowRight') show(current + 1);
    }
  });
  var sx = null;
  viewer.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
  viewer.addEventListener('touchend', function (e) {
    if (sx === null) return; var dx = e.changedTouches[0].clientX - sx; sx = null;
    if (Math.abs(dx) > 40) show(current + (dx < 0 ? 1 : -1));
  });
  show(0);
})();
