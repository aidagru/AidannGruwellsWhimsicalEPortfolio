// Work page: Miniclip-style portal filtering.
// Sidebar category buttons carry data-filter; sub items also carry
// data-subfilter. Cards carry data-category / data-sub. The header
// search (#siteSearch) filters by text and reads ?q= on load.
(function () {
  var catButtons = document.querySelectorAll('.portal-list button[data-filter]');
  var cards = document.querySelectorAll('.work-card');
  var countEl = document.getElementById('workCount');
  var noResults = document.getElementById('noResults');
  var searchInput = document.getElementById('siteSearch');
  var searchForm = document.querySelector('.header-search');
  if (!cards.length) return;

  var currentCategory = 'all';
  var currentSub = 'all';
  var query = '';

  function cardText(card) {
    return (card.textContent || '').toLowerCase();
  }

  function applyFilters() {
    var shown = 0;
    cards.forEach(function (card) {
      var cat = card.getAttribute('data-category');
      var sub = card.getAttribute('data-sub') || '';
      var show = true;
      if (currentCategory !== 'all' && cat !== currentCategory) show = false;
      if (show && currentSub !== 'all' && sub !== currentSub) show = false;
      if (show && query && cardText(card).indexOf(query) === -1) show = false;
      card.classList.toggle('hidden', !show);
      if (show) shown += 1;
    });
    catButtons.forEach(function (btn) {
      var isActive = btn.getAttribute('data-filter') === currentCategory &&
        (btn.getAttribute('data-subfilter') || 'all') === currentSub;
      var li = btn.closest('li');
      if (li) li.classList.toggle('active', isActive);
    });
    if (countEl) countEl.textContent = shown + (shown === 1 ? ' piece' : ' pieces');
    if (noResults) noResults.hidden = shown !== 0;
  }

  catButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      currentCategory = btn.getAttribute('data-filter');
      currentSub = btn.getAttribute('data-subfilter') || 'all';
      query = '';
      if (searchInput) searchInput.value = '';
      applyFilters();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', function () {
      query = searchInput.value.trim().toLowerCase();
      applyFilters();
    });
  }
  if (searchForm) {
    // On the Work page, filter live instead of navigating away.
    searchForm.addEventListener('submit', function (e) { e.preventDefault(); });
  }

  // Pick up a ?q= from the header search on another page.
  try {
    var params = new URLSearchParams(window.location.search);
    var q = params.get('q');
    if (q) {
      query = q.trim().toLowerCase();
      if (searchInput) searchInput.value = q;
    }
  } catch (e) { /* ignore */ }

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
