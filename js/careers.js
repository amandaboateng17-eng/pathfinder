/* Careers page: filter by area and search by keyword */
(function () {
  'use strict';

  var data = window.PF;
  var grid = document.getElementById('career-grid');
  var search = document.getElementById('search');
  var count = document.getElementById('result-count');
  var empty = document.getElementById('empty-state');
  var chips = document.querySelectorAll('.chip');
  if (!grid || !data) return;

  var activeFilter = 'all';

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function render() {
    var term = search.value.trim().toLowerCase();
    var matches = data.careers.filter(function (c) {
      var inArea = activeFilter === 'all' || c.cat === activeFilter;
      var haystack = (c.title + ' ' + c.blurb + ' ' + c.subjects).toLowerCase();
      return inArea && (!term || haystack.indexOf(term) !== -1);
    });

    grid.innerHTML = '';
    matches.forEach(function (c) {
      var card = el('article', 'career-card');
      card.setAttribute('data-cat', c.cat);
      card.appendChild(el('span', 'tag', data.categories[c.cat].name));
      card.appendChild(el('h3', '', c.title));
      card.appendChild(el('p', '', c.blurb));
      var subjects = el('p', 'meta');
      subjects.appendChild(el('strong', '', 'Helpful subjects: '));
      subjects.appendChild(document.createTextNode(c.subjects));
      card.appendChild(subjects);
      var study = el('p', 'meta');
      study.appendChild(el('strong', '', 'Typical route: '));
      study.appendChild(document.createTextNode(c.study));
      card.appendChild(study);
      grid.appendChild(card);
    });

    count.textContent = matches.length === 1 ? 'Showing 1 career' : 'Showing ' + matches.length + ' careers';
    empty.hidden = matches.length !== 0;
  }

  function setFilter(value) {
    activeFilter = value;
    chips.forEach(function (chip) {
      var on = chip.getAttribute('data-filter') === value;
      chip.classList.toggle('is-active', on);
      chip.setAttribute('aria-pressed', String(on));
    });
    render();
  }

  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      setFilter(chip.getAttribute('data-filter'));
    });
  });
  search.addEventListener('input', render);

  /* Quiz results link here with ?area=creative etc. */
  var wanted = new URLSearchParams(window.location.search).get('area');
  if (wanted && data.categories[wanted]) setFilter(wanted);
  else render();
})();
