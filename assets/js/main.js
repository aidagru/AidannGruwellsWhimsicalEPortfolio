// Work page filters: main category + per-category sub-filters.
// A sub-filter row carries data-for-category; it shows only when its
// category is active. Sub buttons carry data-subfilter; cards carry data-sub.
(function () {
  var buttons = document.querySelectorAll('.filter-btn[data-filter]');
  var subRows = document.querySelectorAll('.sub-filters');
  var subButtons = document.querySelectorAll('.sub-filter-btn');
  var cards = document.querySelectorAll('.work-card');
  var countEl = document.getElementById('workCount');
  if (!buttons.length || !cards.length) return;

  var currentCategory = 'all';
  var currentSub = 'all';

  function activeSubRow() {
    var found = null;
    subRows.forEach(function (row) {
      if (row.getAttribute('data-for-category') === currentCategory) found = row;
    });
    return found;
  }

  function applyFilters() {
    var shown = 0;
    cards.forEach(function (card) {
      var cat = card.getAttribute('data-category');
      var sub = card.getAttribute('data-sub') || '';
      var show = true;
      if (currentCategory !== 'all' && cat !== currentCategory) show = false;
      if (show && currentSub !== 'all' && sub !== currentSub) show = false;
      card.classList.toggle('hidden', !show);
      if (show) shown += 1;
    });
    buttons.forEach(function (btn) {
      btn.classList.toggle('active', btn.getAttribute('data-filter') === currentCategory);
    });
    var row = activeSubRow();
    subRows.forEach(function (r) { r.hidden = r !== row; });
    subButtons.forEach(function (btn) {
      var inActiveRow = row && row.contains(btn);
      btn.classList.toggle('active', inActiveRow && btn.getAttribute('data-subfilter') === currentSub);
    });
    if (countEl) countEl.textContent = shown + (shown === 1 ? ' piece' : ' pieces');
  }

  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      currentCategory = btn.getAttribute('data-filter');
      currentSub = 'all';
      applyFilters();
    });
  });
  subButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      currentSub = btn.getAttribute('data-subfilter');
      applyFilters();
    });
  });
  applyFilters();
})();

// Live clock for the menu bar (early internet desktop vibe).
(function () {
  var clock = document.getElementById('clock');
  if (!clock) return;
  function tick() {
    var now = new Date();
    var h = now.getHours();
    var ampm = h >= 12 ? 'PM' : 'AM';
    h = h % 12;
    if (h === 0) h = 12;
    var m = String(now.getMinutes()).padStart(2, '0');
    var s = String(now.getSeconds()).padStart(2, '0');
    clock.textContent = h + ':' + m + ':' + s + ' ' + ampm;
  }
  tick();
  setInterval(tick, 1000);
})();
