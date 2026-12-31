'use strict';
(() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const palettes = ['gold', 'blue', 'green', 'yellow'];
  const paletteBtn = $('.palette-trigger'), palettePanel = $('#palette-panel');
  function palette(value, save = true) {
    const key = palettes.includes(value) ? value : 'gold';
    document.documentElement.dataset.palette = key;
    $$('[data-color]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.color === key)));
    if (save) try { localStorage.setItem('spw-palette', key); } catch {}
  }
  try { palette(localStorage.getItem('spw-palette'), false); } catch { palette('gold', false); }
  function closePalette() { palettePanel.hidden = true; paletteBtn.setAttribute('aria-expanded', 'false'); }
  paletteBtn.addEventListener('click', () => { palettePanel.hidden = !palettePanel.hidden; paletteBtn.setAttribute('aria-expanded', String(!palettePanel.hidden)); });
  $$('[data-color]').forEach(b => b.addEventListener('click', () => { palette(b.dataset.color); closePalette(); paletteBtn.focus(); }));
  document.addEventListener('click', e => { if (!e.target.closest('.palette-menu')) closePalette(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !palettePanel.hidden) { closePalette(); paletteBtn.focus(); } });

  // Samples are fictional, and their controls never contact a real recipient.
  const products = Object.freeze({
    card: {title: 'بطاقة أعمال رقمية', price: 29},
    menu: {title: 'منيو إلكتروني', price: 59},
    catalog: {title: 'كتالوج خدمات', price: 79},
    profile: {title: 'صفحة تعريفية', price: 99}
  });
  const dialog = $('#demo-dialog'), orderDialog = $('#order-dialog');
  const content = $('#demo-content'), feedback = $('#demo-feedback');
  let selected = 'card', previousFocus = null;
  const demos = {
    card: () => `<div class="client-demo card-demo">
      <div class="card-cover"><img src="assets/designer.webp" alt="استديو تصميم داخلي"></div>
      <div class="card-demo-body"><img class="real-avatar" src="assets/designer.webp" alt="صورة تعريفية توضيحية">
      <h2>سارة أحمد</h2><p class="subtle">تصميم داخلي واستشارات ديكور</p>
      <div class="client-actions"><button class="client-action" data-sim="contact">اتصال</button><button class="client-action secondary" data-sim="whatsapp">واتساب</button></div>
      <div class="demo-links"><button data-card-tab="portfolio">أعمالي <span>↗</span></button><button data-card-tab="location">الموقع الجغرافي <span>↗</span></button><button data-card-tab="social">إنستغرام <span>↗</span></button></div><div class="demo-extra" id="card-details" aria-live="polite"></div></div></div>`,
    menu: () => `<div class="client-demo menu-demo">
      <div class="menu-demo-top"><b>مِذاق</b><span>قائمة الطعام · مثال للمطعم</span></div>
      <div class="menu-demo-banner"><img src="assets/restaurant.webp" alt="طبق أرز ودجاج مشوي"><div><small>أطباق محضّرة بعناية</small><h2>نكهاتنا الأصيلة.</h2></div></div>
      <div class="demo-filters" role="group" aria-label="أقسام الطعام"><button data-menu-filter="all" aria-pressed="true">الكل</button><button data-menu-filter="mains" aria-pressed="false">الأطباق</button><button data-menu-filter="drinks" aria-pressed="false">المشروبات</button></div>
      <div class="menu-items"><article class="menu-item" data-menu-kind="mains"><img src="assets/restaurant.webp" alt=""><div><strong>كبسة الدجاج</strong><p>أرز بالبهارات ودجاج مشوي</p></div><b>45 ر.س</b></article><article class="menu-item" data-menu-kind="mains"><div><strong>سلطة الموسم</strong><p>خضار طازجة وتتبيلة المطعم</p></div><b>22 ر.س</b></article><article class="menu-item" data-menu-kind="drinks"><div><strong>قهوة مختصة</strong><p>تحضير حسب الطلب</p></div><b>18 ر.س</b></article></div></div>`,
    catalog: () => `<div class="client-demo salon-demo">
      <div class="salon-demo-banner"><img src="assets/salon.webp" alt="مركز عناية بتصميم حديث"><div><span>لَمسة</span><h2>لحظة من العناية.</h2></div></div>
      <div class="service-list" role="group" aria-label="اختر خدمة"><h3>خدماتنا</h3>
      <button class="service-choice" data-service="قص وتصفيف الشعر" data-service-price="35" aria-pressed="false"><span>قص وتصفيف الشعر</span><b>35 ر.س</b></button>
      <button class="service-choice" data-service="العناية بالبشرة" data-service-price="80" aria-pressed="false"><span>العناية بالبشرة</span><b>80 ر.س</b></button>
      <button class="service-choice" data-service="باقة العناية" data-service-price="120" aria-pressed="false"><span>باقة العناية</span><b>120 ر.س</b></button>
      <button class="client-action full" data-sim="service" disabled>اختر خدمة أولاً</button></div></div>`,
    profile: () => `<div class="client-demo profile-demo">
      <div class="profile-demo-top"><b>مَدار.</b><span>للتصميم والبناء</span></div><div class="profile-demo-hero"><div><small>نصمم المستقبل</small><h2>نبني<br>بأفقٍ أوسع.</h2><button class="client-action" data-profile-tab="projects">استكشف أعمالنا</button></div><img src="assets/architecture.webp" alt="واجهة معمارية حديثة"></div>
      <div class="profile-tabs" role="group" aria-label="أقسام نموذج الشركة"><button data-profile-tab="services" aria-pressed="true">الخدمات</button><button data-profile-tab="projects" aria-pressed="false">المشاريع</button><button data-profile-tab="contact" aria-pressed="false">تواصل</button></div>
      <div class="profile-content" id="profile-content" aria-live="polite"><h3>خدمات نصممها وفق رؤيتك</h3><p>التصميم المعماري · تنفيذ المشاريع · التشطيبات والصيانة.</p></div></div>`
  };
  function showFeedback(message) { feedback.textContent = message; feedback.hidden = false; }
  function openDemo(key) {
    if (!Object.hasOwn(products, key)) return;
    previousFocus = document.activeElement;
    selected = key; $('#demo-title').textContent = products[key].title; $('#demo-price').textContent = products[key].price;
    feedback.hidden = true; feedback.textContent = ''; content.innerHTML = demos[key]();
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
    $('.close', dialog).focus();
  }
  $$('[data-demo]').forEach(b => b.addEventListener('click', () => openDemo(b.dataset.demo)));
  $$('[data-close]').forEach(b => b.addEventListener('click', () => document.getElementById(b.dataset.close).close()));
  [dialog, orderDialog].forEach(d => { d.addEventListener('click', e => { if (e.target === d) { const r=d.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) d.close(); } }); });
  dialog.addEventListener('close', () => { if (!orderDialog.open) previousFocus?.focus(); });
  orderDialog.addEventListener('close', () => previousFocus?.focus());
  const cardTabs = {
    portfolio: '<p class="subtle">مثال لأحد مشاريع التصميم الداخلي.</p><img src="assets/salon.webp" alt="مساحة داخلية بتصميم عصري">',
    location: '<p class="subtle">هنا يظهر عنوان النشاط ورابط الخرائط بعد إضافة الموقع الحقيقي.</p>',
    social: '<p class="subtle">يفتح هذا الرابط حساب إنستغرام الخاص بالنشاط بعد التخصيص.</p>'
  };
  const profileTabs = {
    services: '<h3>خدمات نصممها وفق رؤيتك</h3><p>التصميم المعماري · تنفيذ المشاريع · التشطيبات والصيانة.</p>',
    projects: '<h3>من أعمالنا</h3><p>تصميم معماري سكني معاصر — صورة توضيحية لمحتوى معرض الأعمال.</p><img src="assets/architecture.webp" alt="نموذج مشروع معماري">',
    contact: '<h3>لنبدأ مشروعك</h3><p>بيانات التواصل الفعلية تُضاف عند تخصيص واجهتك.</p><button class="client-action" data-sim="consult">معاينة طلب استشارة</button>'
  };
  content.addEventListener('click', event => {
    const b = event.target.closest('button');
    if (!b) return;
    if (b.dataset.menuFilter) {
      const kind = b.dataset.menuFilter;
      $$('[data-menu-filter]', content).forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      $$('[data-menu-kind]', content).forEach(x => { x.hidden = kind !== 'all' && x.dataset.menuKind !== kind; });
    } else if (b.dataset.cardTab && Object.hasOwn(cardTabs, b.dataset.cardTab)) {
      $('#card-details', content).innerHTML = cardTabs[b.dataset.cardTab];
    } else if (b.dataset.service) {
      $$('[data-service]', content).forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      const action = $('[data-sim="service"]', content);
      action.disabled = false; action.textContent = 'معاينة الطلب — ' + b.dataset.servicePrice + ' ر.س';
      action.dataset.chosen = b.dataset.service; action.dataset.amount = b.dataset.servicePrice;
      feedback.hidden = true;
    } else if (b.dataset.profileTab && Object.hasOwn(profileTabs, b.dataset.profileTab)) {
      const key = b.dataset.profileTab;
      $$('.profile-tabs button', content).forEach(x => x.setAttribute('aria-pressed', String(x.dataset.profileTab === key)));
      $('#profile-content', content).innerHTML = profileTabs[key];
    } else if (b.dataset.sim) {
      const messages = {contact:'محاكاة: في نسختك الفعلية يفتح زر الاتصال رقم نشاطك. لم يبدأ اتصال.',whatsapp:'محاكاة: يفتح زر واتساب رقم نشاطك بعد التخصيص. لم تُرسل رسالة.',consult:'محاكاة: يفتح العميل نموذج الاستشارة أو وسيلة التواصل الخاصة بنشاطك.'};
      showFeedback(b.dataset.sim === 'service' ? 'طلب تجريبي: ' + b.dataset.chosen + ' — ' + b.dataset.amount + ' ر.س. لم تُرسل أي رسالة.' : messages[b.dataset.sim] || 'هذه معاينة تجريبية.');
      feedback.scrollIntoView({block:'nearest',behavior:'instant'});
    }
  });
  $('#customize').addEventListener('click', () => {
    const product = products[selected]; $('#order-summary').replaceChildren();
    const title = document.createElement('span'), price = document.createElement('b');
    title.textContent = product.title; price.textContent = product.price + ' ر.س';
    $('#order-summary').append(title,price); $('#order-form').reset(); $('#order-result').textContent = '';
    dialog.close(); orderDialog.showModal();
  });
  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(text); return; }
    const el = document.createElement('textarea');el.value=text;el.setAttribute('readonly','');el.style.position='fixed';el.style.opacity='0';orderDialog.append(el);el.select();
    const ok=document.execCommand('copy');el.remove();if(!ok)throw new Error('copy blocked');
  }
  $('#order-form').addEventListener('submit', async e => {
    e.preventDefault(); const product = products[selected], name = $('#business-name').value.trim(), notes = $('#business-notes').value.trim();
    const msg = ['مرحباً SAEED PRO WEB، أرغب في تخصيص '+product.title+'.','السعر المعروض: '+product.price+' ر.س.',name?'اسم النشاط: '+name:'',notes?'تفاصيل التخصيص: '+notes:''].filter(Boolean).join('\n');
    try { await copyText(msg); $('#order-result').textContent = 'تم نسخ الطلب. لم يُرسل إلى أي جهة.'; }
    catch { $('#order-result').textContent = 'تعذر النسخ تلقائيًا؛ يمكنك تحديد النص أدناه ونسخه.'; const box=document.createElement('textarea');box.readOnly=true;box.value=msg;box.rows=5;box.setAttribute('aria-label','نص الطلب');$('#order-result').replaceChildren(document.createTextNode('تعذر النسخ تلقائيًا؛ حدد النص وانسخه.'),box);box.select(); }
  });
})();
