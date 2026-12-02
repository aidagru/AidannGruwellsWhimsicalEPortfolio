// Work page category filter. Buttons carry data-filter; cards carry data-category.
(function () {
  var buttons = document.querySelectorAll('.filter-btn');
  var cards = document.querySelectorAll('.work-card');
  var countEl = document.getElementById('workCount');
  if (!buttons.length || !cards.length) return;

  function applyFilter(filter) {
    var shown = 0;
    cards.forEach(function (card) {
      var show = filter === 'all' || card.getAttribute('data-category') === filter;
      card.classList.toggle('hidden', !show);
      if (show) shown += 1;
    });
    buttons.forEach(function (btn) {
      btn.classList.toggle('active', btn.getAttribute('data-filter') === filter);
    });
    if (countEl) countEl.textContent = shown + (shown === 1 ? ' piece' : ' pieces');
  }

  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      applyFilter(btn.getAttribute('data-filter'));
    });
  });
  applyFilter('all');
})();
