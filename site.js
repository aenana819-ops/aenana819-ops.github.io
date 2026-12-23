// ===== بيانات التواصل: عدّلها هنا بس (بتظهر في صفحة "تواصل معانا") =====
// whatsapp: رقم دولي من غير + ولا مسافات، مثال: 201001234567
// email: إيميل التواصل. سيب الحقل فاضي لو مش عايز تعرضه.
var SITE = { whatsapp: ' 201132269402', email: 'aenana819@gmail.com' };
// =====================================================================
(function () {
  var html = document.documentElement;
  var btn = document.getElementById('langBtn');
  function applyLang(l) {
    html.lang = l;
    html.dir = (l === 'ar') ? 'rtl' : 'ltr';
    if (btn) btn.textContent = (l === 'ar') ? 'English' : 'العربية';
    var t = document.querySelector('title');
    if (t) { var v = t.getAttribute('data-title-' + l); if (v) document.title = v; }
    var d = document.querySelector('meta[name=description]');
    if (d) { var dv = d.getAttribute('data-' + l); if (dv) d.setAttribute('content', dv); }
    try { localStorage.setItem('lang', l); } catch (e) {}
  }
  var saved = null;
  try { saved = localStorage.getItem('lang'); } catch (e) {}
  applyLang(saved === 'en' || saved === 'ar' ? saved : (html.lang === 'en' ? 'en' : 'ar'));
  if (btn) btn.addEventListener('click', function () { applyLang(html.lang === 'ar' ? 'en' : 'ar'); });
  var menu = document.getElementById('menuBtn'), nav = document.getElementById('nav');
  if (menu && nav) menu.addEventListener('click', function () {
    menu.setAttribute('aria-expanded', nav.classList.toggle('open') ? 'true' : 'false');
  });
  var yr = document.getElementById('yr'); if (yr) yr.textContent = new Date().getFullYear();
  var wa = document.getElementById('waBtn'), mail = document.getElementById('mailBtn'), none = document.getElementById('noContact'), any = false;
  if (wa && SITE.whatsapp) { wa.href = 'https://wa.me/' + String(SITE.whatsapp).replace(/[^0-9]/g, ''); wa.target = '_blank'; wa.rel = 'noopener'; wa.hidden = false; any = true; }
  if (mail && SITE.email) { mail.href = 'mailto:' + SITE.email + '?subject=Clinics%20Hub'; mail.hidden = false; any = true; }
  if (any && none) none.hidden = true;
})();
