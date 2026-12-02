// Work page filters: main category + Digital Marketing sub-filter (artist/company).
(function () {
  var buttons = document.querySelectorAll('.filter-btn[data-filter]');
  var subButtons = document.querySelectorAll('.sub-filter-btn');
  var subRow = document.getElementById('dmSubFilters');
  var cards = document.querySelectorAll('.work-card');
  var countEl = document.getElementById('workCount');
  if (!buttons.length || !cards.length) return;

  var currentCategory = 'all';
  var currentSub = 'all';

  function applyFilters() {
    var shown = 0;
    cards.forEach(function (card) {
      var cat = card.getAttribute('data-category');
      var sub = card.getAttribute('data-sub') || '';
      var show = true;
      if (currentCategory !== 'all' && cat !== currentCategory) show = false;
      if (show && currentCategory === 'digital-marketing' && currentSub !== 'all' && sub !== currentSub) show = false;
      card.classList.toggle('hidden', !show);
      if (show) shown += 1;
    });
    buttons.forEach(function (btn) {
      btn.classList.toggle('active', btn.getAttribute('data-filter') === currentCategory);
    });
    subButtons.forEach(function (btn) {
      btn.classList.toggle('active', btn.getAttribute('data-subfilter') === currentSub);
    });
    if (subRow) subRow.hidden = currentCategory !== 'digital-marketing';
    if (countEl) countEl.textContent = shown + (shown === 1 ? ' piece' : ' pieces');
  }

  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      currentCategory = btn.getAttribute('data-filter');
      if (currentCategory !== 'digital-marketing') currentSub = 'all';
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
