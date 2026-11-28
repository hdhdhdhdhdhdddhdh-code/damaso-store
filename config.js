/* =====================================================
   config.js — إعدادات الربط مع لوحة التحكم (Supabase)
   املأ القيمتين بعد إنشاء المشروع (الخطوات في ملف SETUP.md).
   اتركهما فارغتين = الموقع يعمل كما هو من الملفات (index.html).
   مفتاح anon آمن للنشر في الموقع: الحماية الفعلية بسياسات قاعدة البيانات (supabase-setup.sql).
   ===================================================== */
const STORE_CONFIG = {
  SUPABASE_URL: 'https://piemhgnazwrgavxlxqqd.supabase.co',        // مثل: https://abcdxyz.supabase.co (من مشروع Supabase الخاص بـ DAMASO)
  SUPABASE_ANON_KEY: 'sb_publishable_ZZ5S8E5-iHO-YF4wAQkZjg_fMs1uEY0',   // المفتاح العام (sb_publishable_...)
  META_PIXEL_ID: ''      // رقم Meta Pixel (أرقام فقط، من مدير الأحداث). اتركه فارغاً = لا تتبع
};
