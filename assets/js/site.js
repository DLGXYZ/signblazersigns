// Sign Blazer site: small enhancements. The page works without this file.
(function () {
  var now = new Date();

  // Year and years-in-business
  document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = now.getFullYear(); });
  document.querySelectorAll('[data-years]').forEach(function (el) { el.textContent = now.getFullYear() - 1999; });

  // Shop status and "you are here" marker, read from the season chart
  var bars = document.querySelectorAll('.bars li');
  var month = bars[now.getMonth()];
  if (month) {
    month.classList.add('now');
    month.querySelector('.now-mark').textContent = '▼';
    var level = ['slow', 'steady', 'jamn', 'crazy'].filter(function (c) { return month.querySelector('.bar').classList.contains(c); })[0];
    var words = { slow: 'Slow · best prices', steady: 'Steady', jamn: "Jam'n", crazy: 'Crazy' };
    document.querySelectorAll('[data-status]').forEach(function (el) {
      el.className = 'status-pill ' + level;
      el.textContent = words[level];
    });
  }

  // Close the menu after picking a link
  var menu = document.querySelector('.menu');
  if (menu) {
    menu.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { menu.open = false; }); });
    document.addEventListener('click', function (e) { if (!menu.contains(e.target)) menu.open = false; });
  }

  // Gallery filter
  var buttons = document.querySelectorAll('[data-filter]');
  var items = document.querySelectorAll('.board li');
  var more = document.querySelector('[data-more]');
  var PAGE = 16;
  var currentTag = 'all';
  function filter(tag, all) {
    currentTag = tag;
    buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.filter === tag)); });
    var shown = 0, matching = 0;
    items.forEach(function (li) {
      var match = tag === 'all' || li.dataset.tag === tag;
      if (match) matching++;
      li.hidden = !match || (!all && shown >= PAGE);
      if (!li.hidden) shown++;
    });
    if (more) more.hidden = shown >= matching;
  }
  if (more) more.addEventListener('click', function () { filter(currentTag, true); });
  filter('all');
  buttons.forEach(function (b) { b.addEventListener('click', function () { filter(b.dataset.filter); }); });
  document.querySelectorAll('[data-filter-link]').forEach(function (a) {
    a.addEventListener('click', function () { filter(a.dataset.filterLink); });
  });

  // Lightbox with prev/next and arrow keys
  var box = document.querySelector('.lightbox');
  if (box && box.showModal) {
    var img = box.querySelector('img');
    var cap = box.querySelector('p');
    var current = 0;
    function visible() { return Array.prototype.filter.call(items, function (li) { return !li.hidden; }); }
    function show(i) {
      var list = visible();
      current = (i + list.length) % list.length;
      var pin = list[current].querySelector('.pin');
      var thumb = pin.querySelector('img');
      img.src = pin.dataset.full;
      img.alt = thumb.alt;
      cap.textContent = pin.querySelector('.cap').textContent;
    }
    items.forEach(function (li) {
      li.querySelector('.pin').addEventListener('click', function () {
        show(visible().indexOf(li));
        box.showModal();
      });
    });
    box.querySelector('[data-close]').addEventListener('click', function () { box.close(); });
    box.querySelector('[data-prev]').addEventListener('click', function () { show(current - 1); });
    box.querySelector('[data-next]').addEventListener('click', function () { show(current + 1); });
    box.addEventListener('click', function (e) { if (e.target === box) box.close(); });
    box.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') show(current - 1);
      if (e.key === 'ArrowRight') show(current + 1);
    });
  }

  // Quote form: opens the visitor's email app with the details filled in
  var form = document.getElementById('quote-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var d = new FormData(form);
      var body = 'Name: ' + d.get('name') + '\nPhone: ' + d.get('phone') + '\nEmail: ' + d.get('email') +
        '\nJob type: ' + d.get('job') + '\n\n' + d.get('message');
      window.location.href = 'mailto:signblazersigns@gmail.com?subject=' +
        encodeURIComponent('Quote request: ' + d.get('job')) + '&body=' + encodeURIComponent(body);
    });
  }
})();
