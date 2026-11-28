/* =====================================================
   pixel.js — Meta Pixel (بكسل فيسبوك)
   ضع رقم البكسل في config.js داخل META_PIXEL_ID. إن تُرك فارغاً لا يحدث شيء.
   الأحداث المرسلة:
     PageView          عند فتح الصفحة
     ViewContent       عند عرض منتج (وعند التنقل بين المنتجات)
     InitiateCheckout  عند الضغط على "اطلب الان"
     Purchase          عند نجاح تسجيل الطلب (يستدعيها ronq.js)
   لا يُرسل الاسم ولا الهاتف ولا العنوان إلى فيسبوك.
   ===================================================== */
(function () {
  const cfg = (typeof STORE_CONFIG !== 'undefined' && STORE_CONFIG) || {};
  const PIXEL_ID = String(cfg.META_PIXEL_ID || '').replace(/\D/g, '');

  window.trackPurchase = function () {};
  if (!PIXEL_ID) return;

  /* كود Meta الأساسي */
  !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
  n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
  n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
  t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
  document,'script','https://connect.facebook.net/en_US/fbevents.js');

  fbq('init', PIXEL_ID);
  fbq('track', 'PageView');

  const $ = s => document.querySelector(s);
  const priceNow = () => {
    const el = $('.alsaer .jaaded .price');
    const n = parseFloat((el ? el.textContent : '').replace(/[^\d.]/g, ''));
    return isNaN(n) ? 0 : n;
  };
  const nameNow = () => { const el = $('.text h1'); return el ? el.textContent.trim() : ''; };
  const slugNow = () => new URLSearchParams(location.search).get('p') || nameNow();

  /* ViewContent: كلما تغيّر اسم المنتج المعروض (أول تحميل أو تنقل) */
  let lastName = '', timer;
  function fireView() {
    const name = nameNow();
    if (!name || name === lastName) return;
    lastName = name;
    fbq('track', 'ViewContent', {
      content_name: name,
      content_ids: [slugNow()],
      content_type: 'product',
      value: priceNow(),
      currency: 'USD'
    });
  }
  const h1 = $('.text h1');
  if (h1) {
    // ننتظر قليلاً حتى تستقر بيانات المنتج (الاسم والسعر يتبدلان معاً)
    new MutationObserver(() => { clearTimeout(timer); timer = setTimeout(fireView, 900); })
      .observe(h1, { childList: true, characterData: true, subtree: true });
    window.addEventListener('load', () => { clearTimeout(timer); timer = setTimeout(fireView, 1500); });
  }

  /* InitiateCheckout: عند فتح نافذة الطلب */
  const orderBtn = $('.text button');
  if (orderBtn) {
    orderBtn.addEventListener('click', () => {
      fbq('track', 'InitiateCheckout', {
        content_name: nameNow(),
        content_ids: [slugNow()],
        content_type: 'product',
        num_items: 1,
        value: priceNow(),
        currency: 'USD'
      });
    });
  }

  /* Purchase: يستدعيها ronq.js بعد نجاح الإرسال إلى الجدول */
  window.trackPurchase = function (order) {
    try {
      fbq('track', 'Purchase', {
        content_name: order.product,
        content_ids: [slugNow()],
        content_type: 'product',
        num_items: order.quantity,
        value: order.totalUsd,
        currency: 'USD'
      });
    } catch (e) { /* التتبع لا يجب أن يعطل الطلب */ }
  };
})();
