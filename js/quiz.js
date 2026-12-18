/* Career quiz: builds the questions, validates answers and scores the result */
(function () {
  'use strict';

  var data = window.PF;
  var form = document.getElementById('quiz-form');
  var holder = document.getElementById('quiz-questions');
  var errorBox = document.getElementById('quiz-error');
  var resultBox = document.getElementById('quiz-result');
  if (!form || !data) return;

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  /* Build every question as a fieldset with labelled radio buttons */
  data.questions.forEach(function (q, i) {
    var set = el('fieldset', 'question');
    set.id = 'question-' + i;
    var legend = el('legend');
    legend.appendChild(el('span', 'qnum', (i + 1) + '.'));
    legend.appendChild(document.createTextNode(' ' + q.text));
    set.appendChild(legend);

    var list = el('div', 'options');
    q.options.forEach(function (opt, j) {
      var label = el('label', 'option');
      var input = document.createElement('input');
      input.type = 'radio';
      input.name = 'q' + i;
      input.value = opt[1];
      input.id = 'q' + i + '-' + j;
      label.appendChild(input);
      label.appendChild(el('span', '', opt[0]));
      list.appendChild(label);
    });
    set.appendChild(list);
    holder.appendChild(set);
  });

  function tally() {
    var scores = { creative: 0, tech: 0, people: 0, business: 0, hands: 0 };
    var missing = [];
    data.questions.forEach(function (q, i) {
      var chosen = form.querySelector('input[name="q' + i + '"]:checked');
      var set = document.getElementById('question-' + i);
      set.classList.toggle('has-error', !chosen);
      if (chosen) scores[chosen.value] += 1;
      else missing.push(i);
    });
    return { scores: scores, missing: missing };
  }

  function showResult(scores) {
    var total = data.questions.length;
    var ranked = Object.keys(scores).sort(function (a, b) { return scores[b] - scores[a]; });
    var first = ranked[0];
    var second = ranked[1];

    resultBox.innerHTML = '';
    resultBox.appendChild(el('h2', '', 'Your routes'));

    [first, second].forEach(function (key, index) {
      if (scores[key] === 0) return;
      var info = data.categories[key];
      var block = el('div', 'top-route');
      block.setAttribute('data-cat', key);
      block.appendChild(el('h3', '', (index === 0 ? 'Strongest match: ' : 'Also a good fit: ') + info.name));
      block.appendChild(el('p', '', info.summary));
      block.appendChild(el('p', 'small', info.study));
      var link = el('a', 'btn ' + (index === 0 ? 'btn-primary' : 'btn-outline'), 'See ' + info.name.toLowerCase() + ' careers');
      link.href = 'careers.html?area=' + key;
      block.appendChild(link);
      resultBox.appendChild(block);
    });

    var heading = el('h3', '', 'How your answers split');
    resultBox.appendChild(heading);
    var list = el('ul', 'bars-list');
    ranked.forEach(function (key) {
      var pct = Math.round((scores[key] / total) * 100);
      var row = el('li', 'bar-row');
      row.setAttribute('data-cat', key);
      row.appendChild(el('span', '', data.categories[key].name));
      var track = el('span', 'bar-track');
      var fill = el('span', 'bar-fill');
      fill.setAttribute('data-width', pct);
      track.appendChild(fill);
      row.appendChild(track);
      row.appendChild(el('span', '', pct + '%'));
      list.appendChild(row);
    });
    resultBox.appendChild(list);
    resultBox.appendChild(el('p', 'small', 'This quiz is a starting point. Interests change, so retake it in a year.'));

    var again = el('button', 'btn btn-outline', 'Retake the quiz');
    again.type = 'button';
    again.addEventListener('click', function () {
      form.reset();
      resultBox.hidden = true;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    resultBox.appendChild(again);

    resultBox.hidden = false;
    resultBox.focus();
    resultBox.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.setTimeout(function () {
      var fills = resultBox.querySelectorAll('.bar-fill');
      for (var k = 0; k < fills.length; k++) fills[k].style.width = fills[k].getAttribute('data-width') + '%';
    }, 50);
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var outcome = tally();
    if (outcome.missing.length) {
      var count = outcome.missing.length;
      errorBox.textContent = count === 1
        ? 'Please answer question ' + (outcome.missing[0] + 1) + '.'
        : 'Please answer the ' + count + ' highlighted questions. The first one is question ' + (outcome.missing[0] + 1) + '.';
      var firstRadio = document.querySelector('#question-' + outcome.missing[0] + ' input');
      if (firstRadio) firstRadio.focus();
      return;
    }
    errorBox.textContent = '';
    showResult(outcome.scores);
  });

  form.addEventListener('change', function () {
    errorBox.textContent = '';
    var sets = form.querySelectorAll('.question.has-error');
    for (var i = 0; i < sets.length; i++) {
      if (sets[i].querySelector('input:checked')) sets[i].classList.remove('has-error');
    }
  });

  form.addEventListener('reset', function () {
    errorBox.textContent = '';
    var sets = form.querySelectorAll('.question.has-error');
    for (var i = 0; i < sets.length; i++) sets[i].classList.remove('has-error');
  });
})();
