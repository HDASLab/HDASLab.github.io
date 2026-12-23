var NAV=[['index.html','Home'],['research.html','Research'],['publications.html','Publications'],['people.html','People'],['teaching.html','Teaching'],['awards.html','Awards'],['news.html','News'],['contact.html','Contact']];
(function(){var ul=document.querySelector('header nav ul'); if(!ul) return; var here=(location.pathname.split('/').pop()||'index.html');
ul.innerHTML=NAV.map(function(n){return '<li><a href="'+n[0]+'"'+(n[0]===here?' class="active"':'')+'>'+n[1]+'</a></li>';}).join('');})();
document.getElementById('year').textContent = new Date().getFullYear();
document.querySelectorAll('.sort button').forEach(function (btn) {
  btn.addEventListener('click', function () {
    var list = document.getElementById(btn.dataset.target);
    var items = Array.from(list.children);
    items.sort(function (a, b) {
      var da = a.querySelector('time').getAttribute('datetime');
      var db = b.querySelector('time').getAttribute('datetime');
      return btn.dataset.sort === 'newest' ? db.localeCompare(da) : da.localeCompare(db);
    });
    items.forEach(function (li) { list.appendChild(li); });
    btn.parentElement.querySelectorAll('button').forEach(function (b) { b.classList.remove('active'); });
    btn.classList.add('active');
  });
});
var more = document.getElementById('load-more');
if (more) more.addEventListener('click', function () {
  Array.from(document.querySelectorAll('#news-list li[hidden]')).slice(0, 5).forEach(function (li) { li.hidden = false; });
  if (document.querySelectorAll('#news-list li[hidden]').length === 0) more.hidden = true;
});
document.querySelectorAll('.filter button').forEach(function (btn) {
  btn.addEventListener('click', function () {
    var k = btn.dataset.kind;
    document.querySelectorAll('#publist li').forEach(function (li) { li.hidden = (k !== 'all' && li.dataset.kind !== k); });
    document.querySelectorAll('#publist .pub-year').forEach(function (h) {
      var ol = h.nextElementSibling;
      h.hidden = !Array.from(ol.children).some(function (li) { return !li.hidden; });
    });
    btn.parentElement.querySelectorAll('button').forEach(function (b) { b.classList.remove('active'); });
    btn.classList.add('active');
  });
});
