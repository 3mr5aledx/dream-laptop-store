/* ============================================================================
   بيانات منتجات Dream Laptop Store
   ----------------------------------------------------------------------------
   عدّل هذا الملف فقط لإضافة منتج أو تعديله. كل منتج هو سطر واحد داخل القوسين.

   id          : معرف ثابت بالإنجليزي، من غير مسافات (بيتغيرش بعد كده).
   brand       : الماركة زي ما هي: HP / Lenovo / Apple / Dell / ASUS / Acer / MSI /
                 Microsoft، أو "أكسسوارات" / "أخرى".
   model       : الموديل بالظبط زي ما هو مكتوب عندك. لو مش معروف سيبه null
                 والموقع هيكتب "الموديل غير محدد" لحد ما تحدده.
   specs       : مواصفات مختصرة، كل حاجة وبعدها علامة • (Alt+0153 أو نسخ ولصق).
                 مثال: 'i5 الجيل 11 • 8GB • 256GB SSD'
   count       : عدد الوحدات المتاحة من نفس الموديل بالظبط.
   condition   : 'new' جديد، 'used' مستعمل، 'faulty' قطع/عطل، أو null لو لسه
                 مش محدد (الموقع مش هيكتب حالة).
   type        : 'laptop' أو 'desktop' أو 'accessory'.
   price       : السعر بالجنيه كرقم، مثال 25000. سيبه null لو السعر لسه مش
                 متحدد، والموقع هيعرض "السعر عند الطلب" مع زر واتساب.
   note        : ملاحظة قصيرة تظهر تحت المنتج (اختياري).

   آخر تحديث للبيانات: 15 ديسمبر 2026 — الإجمالي 82 وحدة.
   ============================================================================ */
/* رقم إصدار البيانات: ارفعه (b ثم c ثم d ...) كل مرة تعدّل منتجات أو أسعار،
   عشان زوار الموقع يشوفوا التحديث بدل النسخة القديمة المحفوظة عندهم. */
window.DLS_VERSION = '2026-12-15-b';

window.DLS_PRODUCTS = [

  /* ---------------------------- HP (20) ---------------------------- */
  { id: 'hp-elitebook-640-g11', brand: 'HP', model: 'EliteBook 640 G11', specs: 'Intel Core Ultra 7 • 8GB DDR5 • 256GB', count: 9, condition: null, type: 'laptop', price: null },
  { id: 'hp-elitebook-830-g8-x360', brand: 'HP', model: 'EliteBook 830 G8 x360', specs: 'i5 الجيل 11 • 16GB • 256GB', count: 4, condition: null, type: 'laptop', price: null },
  { id: 'hp-zbook-power-g9', brand: 'HP', model: 'ZBook Power G9', specs: 'i7 الجيل 12 • 32GB • 512GB • NVIDIA A1000', count: 3, condition: null, type: 'laptop', price: null },
  { id: 'hp-elitebook-6-g1i', brand: 'HP', model: 'EliteBook 6 G1i', specs: '', count: 1, condition: null, type: 'laptop', price: null },
  { id: 'hp-omen-5-rtx3070', brand: 'HP', model: 'Omen 5', specs: 'كارت RTX 3070 8GB', count: 1, condition: null, type: 'laptop', price: 50000 },
  { id: 'hp-model-unknown', brand: 'HP', model: null, specs: '', count: 2, condition: null, type: 'laptop', price: null },

  /* -------------------------- Lenovo (5) --------------------------- */
  { id: 'lenovo-thinkpad-e14', brand: 'Lenovo', model: 'ThinkPad E14', specs: '', count: 1, condition: null, type: 'laptop', price: null },
  { id: 'lenovo-model-unknown', brand: 'Lenovo', model: null, specs: '', count: 4, condition: null, type: 'laptop', price: null },

  /* --------------------------- Apple (4) --------------------------- */
  { id: 'apple-macbook-m2', brand: 'Apple', model: 'MacBook M2', specs: 'شريحة M2', count: 1, condition: null, type: 'laptop', price: null },
  { id: 'apple-macbook-m3', brand: 'Apple', model: 'MacBook M3', specs: 'شريحة M3', count: 1, condition: null, type: 'laptop', price: null },
  { id: 'apple-model-unknown', brand: 'Apple', model: null, specs: '', count: 2, condition: null, type: 'laptop', price: null },

  /* --------------------------- Acer (8) ---------------------------- */
  { id: 'acer-nitro-5', brand: 'Acer', model: 'Nitro 5', specs: '', count: 6, condition: null, type: 'laptop', price: null },
  { id: 'acer-aspire-all5-52', brand: 'Acer', model: 'Aspire All5-52', specs: '', count: 1, condition: null, type: 'laptop', price: null },
  { id: 'acer-model-unknown', brand: 'Acer', model: null, specs: '', count: 1, condition: null, type: 'laptop', price: null },

  /* --------------------------- ASUS (7) ---------------------------- */
  { id: 'asus-vivobook-156-new', brand: 'ASUS', model: 'VivoBook 15.6', specs: 'شاشة 15.6 بوصة', count: 1, condition: 'new', type: 'laptop', price: null },
  { id: 'asus-vivobook-156-used', brand: 'ASUS', model: 'VivoBook 15.6', specs: 'شاشة 15.6 بوصة', count: 1, condition: 'used', type: 'laptop', price: null },
  { id: 'asus-zenbook-faulty', brand: 'ASUS', model: 'ZenBook', specs: '', count: 2, condition: 'faulty', type: 'laptop', price: null, note: 'قطعة للقطع / تحتاج إصلاح — تُباع بسعر منفصل.' },
  { id: 'asus-x1504v', brand: 'ASUS', model: 'X1504V', specs: '', count: 1, condition: null, type: 'laptop', price: null },
  { id: 'asus-model-unknown', brand: 'ASUS', model: null, specs: '', count: 2, condition: null, type: 'laptop', price: null },

  /* --------------------------- Dell (23) --------------------------- */
  { id: 'dell-inspiron-16-7610', brand: 'Dell', model: 'Inspiron 16 7610', specs: 'i5 الجيل 11 • 8GB • 256GB', count: 8, condition: null, type: 'laptop', price: null },
  { id: 'dell-latitude-7320-2in1', brand: 'Dell', model: 'Latitude 7320 2-in-1', specs: 'i5 الجيل 11 • 16GB • 256GB', count: 6, condition: null, type: 'laptop', price: null },
  { id: 'dell-latitude-7420-touch', brand: 'Dell', model: 'Latitude 7420 14" Touch', specs: 'i7 • 16GB • 512GB • شاشة لمس', count: 1, condition: null, type: 'laptop', price: null },
  { id: 'dell-precision-7550', brand: 'Dell', model: 'Precision 7550', specs: '', count: 1, condition: null, type: 'laptop', price: null },
  { id: 'dell-inspiron-13-5310', brand: 'Dell', model: 'Inspiron 13 5310', specs: '', count: 1, condition: null, type: 'laptop', price: null },
  { id: 'dell-precision-3571', brand: 'Dell', model: 'Precision 3571', specs: 'i7 الجيل 12 • 16GB • 512GB • NVIDIA T600', count: 1, condition: null, type: 'laptop', price: null },
  { id: 'dell-vostro-5502', brand: 'Dell', model: 'Vostro 5502', specs: 'i7 الجيل 11 • 8GB • 256GB', count: 1, condition: null, type: 'laptop', price: null },
  { id: 'dell-xps-9500', brand: 'Dell', model: 'XPS 9500', specs: '', count: 1, condition: null, type: 'laptop', price: null },
  { id: 'dell-model-unknown', brand: 'Dell', model: null, specs: '', count: 1, condition: null, type: 'laptop', price: null },
  { id: 'dell-faulty', brand: 'Dell', model: null, specs: '', count: 1, condition: 'faulty', type: 'laptop', price: null, note: 'قطعة للقطع / تحتاج إصلاح.' },
  { id: 'dell-desc-unreadable', brand: 'Dell', model: null, specs: '', count: 1, condition: null, type: 'laptop', price: null, note: 'الوصف مش واضح في صورة الفاتورة — محتاج تأكيد الموديل والمواصفات.' },

  /* ----------------------- ماركات أخرى (4) ------------------------ */
  { id: 'microsoft-surface', brand: 'Microsoft', model: null, specs: '', count: 2, condition: null, type: 'laptop', price: null, note: 'Surface — الموديل محتاج تأكيد.' },
  { id: 'msi-model-unknown', brand: 'MSI', model: null, specs: '', count: 1, condition: null, type: 'laptop', price: null },
  { id: 'unbranded-faulty', brand: 'أخرى', model: null, specs: '', count: 1, condition: 'faulty', type: 'laptop', price: null, note: 'قطعة للقطع / تحتاج إصلاح.' },

  /* ---------------------- كمبيوتر مكتبي (2) ----------------------- */
  { id: 'hp-all-in-one-i3', brand: 'HP', model: 'All-in-One', specs: 'i3 الجيل 10 • 8GB', count: 2, condition: null, type: 'desktop', price: null },

  /* ------------------------- أكسسوارات (9) ------------------------ */
  { id: 'acc-mouse-mbm', brand: 'أكسسوارات', model: 'ماوس MBM', specs: '', count: 2, condition: null, type: 'accessory', price: null },
  { id: 'acc-iphone-screen-protector', brand: 'أكسسوارات', model: 'حماية شاشة آيفون', specs: '', count: 1, condition: null, type: 'accessory', price: null },
  { id: 'acc-skin-4d', brand: 'أكسسوارات', model: 'سكين 4D', specs: '', count: 1, condition: null, type: 'accessory', price: null },
  { id: 'acc-skin-protector', brand: 'أكسسوارات', model: 'سكين بروتكتور', specs: '', count: 1, condition: null, type: 'accessory', price: null },
  { id: 'acc-skin-small', brand: 'أكسسوارات', model: 'سكين صغير', specs: '', count: 1, condition: null, type: 'accessory', price: null },
  { id: 'acc-screen-gelatine', brand: 'أكسسوارات', model: 'جيلاتين شاشة', specs: '', count: 1, condition: null, type: 'accessory', price: null },
  { id: 'acc-acer-pen', brand: 'Acer', model: 'قلم Acer', specs: '', count: 1, condition: null, type: 'accessory', price: null },
  { id: 'acc-korean-stylus', brand: 'أكسسوارات', model: 'قلم كوري (مشترك)', specs: '', count: 1, condition: null, type: 'accessory', price: null }

];
