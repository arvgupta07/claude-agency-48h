/* Tapri Twelve Café. Prices and the WhatsApp number live in index.html, not here. */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* Status line. Once the café is open, set data-opened="yes" on <html>. */
  function status() {
    if (document.documentElement.dataset.opened !== 'yes') return;
    var h = new Date(Date.now() + 19800000).getUTCHours();   // India time
    $('#status').textContent = h >= 7 && h < 23 ? 'Open now, till 11pm' : 'Closed now, opens 7am';
  }
  status();
  setInterval(status, 60000);

  /* Order builder: writes the WhatsApp message */
  var links = $$('a[data-wa]'), number = links[0].href.match(/wa\.me\/(\d+)/)[1];
  var KEY = 'tapri-order', saved = {};
  try { saved = JSON.parse(sessionStorage.getItem(KEY)) || {}; } catch (e) {}

  var items = $$('.menu li').map(function (li) {
    var it = { name: $('.name', li).textContent.trim(), price: +$('.price', li).textContent.replace(/\D/g, ''), n: 0 };
    it.n = Math.min(Math.max(parseInt(saved[it.name], 10) || 0, 0), 50);
    var box = document.createElement('div');
    box.className = 'step';
    box.innerHTML = '<button type="button" class="add">Add</button><button type="button" class="sym less">\u2212</button><output></output><button type="button" class="sym more">+</button>';
    li.appendChild(box);
    var add = $('.add', box), less = $('.less', box), more = $('.more', box), out = $('output', box);
    add.setAttribute('aria-label', 'Add ' + it.name);
    less.setAttribute('aria-label', 'One less ' + it.name);
    more.setAttribute('aria-label', 'One more ' + it.name);
    it.draw = function () {
      add.hidden = it.n > 0;
      less.hidden = more.hidden = out.hidden = it.n === 0;
      out.textContent = it.n;
    };
    add.onclick = function () { it.n = 1; update(); more.focus({ preventScroll: true }); };
    more.onclick = function () { if (it.n < 50) it.n++; update(); };
    less.onclick = function () { it.n--; update(); if (!it.n) add.focus({ preventScroll: true }); };
    return it;
  });

  function update() {
    var count = 0, total = 0, lines = [], keep = {};
    items.forEach(function (it) {
      it.draw();
      if (!it.n) return;
      count += it.n;
      total += it.n * it.price;
      keep[it.name] = it.n;
      lines.push(it.n + ' x ' + it.name + ' (\u20B9' + it.n * it.price + ')');
    });
    var msg = count
      ? 'Hi Tapri Twelve! I\u2019d like to order:\n\n' + lines.join('\n') + '\n\nTotal: \u20B9' + total
      : 'Hi Tapri Twelve! I\u2019d like to place an order.';
    $('#message').textContent = msg;
    links.forEach(function (a) { a.href = 'https://wa.me/' + number + '?text=' + encodeURIComponent(msg); });
    $('#bar-label').textContent = 'Order on WhatsApp' + (count ? ' \u00B7 \u20B9' + total : '');
    try { sessionStorage.setItem(KEY, JSON.stringify(keep)); } catch (e) {}
  }
  update();

  /* Phone order bar: shown whenever no other order button is on screen */
  if ('IntersectionObserver' in window) {
    var seen = new Set(), bar = $('.bar');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) seen.add(e.target); else seen.delete(e.target); });
      bar.classList.toggle('on', seen.size === 0);
    });
    links.forEach(function (a) { if (!bar.contains(a)) io.observe(a); });
  }
})();
