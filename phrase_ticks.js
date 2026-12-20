/* Phrase ticks for the conversation menus.
   Tap a phrase when you use it: it gets a tick.
   Use every phrase on one card and the card says "Bingo!". */
(function () {
  var groups = document.querySelectorAll('.ph');
  if (!groups.length) return;

  var css = document.createElement('style');
  css.textContent =
    '.ph span{cursor:pointer;user-select:none;transition:background .15s}' +
    '.ph span:hover{border-color:#3d5a80}' +
    '.ph span.done{background:#eef3ea;border-color:#6f8f5f;color:#4d6b40}' +
    '.ph span.done::before{content:"\\2713\\00a0";font-weight:700}' +
    '.ptk-note{border:1px solid #d9cfba;background:#fbf8f1;border-radius:10px;padding:10px 14px;margin:0 0 16px;' +
      'font:16px/1.45 Georgia,serif;color:#2a2824;display:flex;flex-wrap:wrap;gap:6px 16px;align-items:center}' +
    '.ptk-note b{color:#3d5a80}' +
    '.ptk-count{color:#6f8f5f;font-weight:700}' +
    '.ptk-clear{font:14px Georgia,serif;background:#fff;border:1px solid #d9cfba;border-radius:999px;padding:3px 12px;cursor:pointer;color:#2a2824}' +
    '.ptk-bingo{margin-top:8px;font:700 15px Georgia,serif;color:#b4472f;display:none}' +
    '.ptk-bingo.show{display:block}' +
    '.ptk-mean{margin-top:10px}.ptk-mean summary{cursor:pointer;font:600 15px Georgia,serif;color:#3d5a80}' +
    '.ptk-mean ul{margin:8px 0 0;padding-left:18px}.ptk-mean li{margin:0 0 8px;font:15px/1.45 Georgia,serif;color:#2a2824}' +
    '.ptk-mean .ex{display:block;color:#6b665c;font-style:italic}';
  document.head.appendChild(css);

  var note = document.createElement('div');
  note.className = 'ptk-note';
  note.innerHTML = '<span><b>Phrase bingo:</b> when you use a phrase, tap it to tick it. ' +
    'Can you use every phrase on one card?</span>' +
    '<span class="ptk-count">Phrases used: 0</span>' +
    '<button type="button" class="ptk-clear">Clear the ticks</button>';
  var first = groups[0].closest('.grid') || groups[0].closest('article') || groups[0];
  first.parentNode.insertBefore(note, first);
  var count = note.querySelector('.ptk-count');

  function update() {
    var n = document.querySelectorAll('.ph span.done').length;
    count.textContent = 'Phrases used: ' + n;
    groups.forEach(function (g) {
      var all = g.querySelectorAll('span').length;
      var done = g.querySelectorAll('span.done').length;
      g._bingo.classList.toggle('show', all > 0 && done === all);
    });
  }

  groups.forEach(function (g) {
    var b = document.createElement('div');
    b.className = 'ptk-bingo';
    b.textContent = 'Bingo! You used every phrase on this card.';
    g.parentNode.insertBefore(b, g.nextSibling);
    g._bingo = b;
    var withM = g.querySelectorAll('span[data-m]');
    if (withM.length) {
      var d = document.createElement('details');
      d.className = 'ptk-mean';
      var sm = document.createElement('summary');
      sm.textContent = 'What do these phrases mean?';
      d.appendChild(sm);
      var ul = document.createElement('ul');
      withM.forEach(function (s) {
        var li = document.createElement('li');
        var bb = document.createElement('b'); bb.textContent = s.textContent;
        li.appendChild(bb);
        li.appendChild(document.createTextNode(': ' + s.getAttribute('data-m')));
        if (s.getAttribute('data-ex')) {
          var ex = document.createElement('span'); ex.className = 'ex';
          ex.textContent = 'For example: ' + s.getAttribute('data-ex'); li.appendChild(ex);
        }
        ul.appendChild(li);
      });
      d.appendChild(ul);
      b.parentNode.insertBefore(d, b.nextSibling);
    }
    g.querySelectorAll('span').forEach(function (s) {
      s.setAttribute('role', 'button');
      s.setAttribute('tabindex', '0');
      s.title = 'Tap when you use this phrase';
      function flip() { s.classList.toggle('done'); update(); }
      s.addEventListener('click', flip);
      s.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); }
      });
    });
  });

  note.querySelector('.ptk-clear').addEventListener('click', function () {
    document.querySelectorAll('.ph span.done').forEach(function (s) { s.classList.remove('done'); });
    update();
  });
})();
