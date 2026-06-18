# 📊 Home Dashboard

داشبورد شخصي شامل بالعربي، مبني خصيصًا للموبايل، مع تخزين سحابي آمن.

## ✨ المميزات

- 📱 **Mobile-first design** - مظبوط لشاشات الموبايل (iOS/Android)
- 🔒 **محمي بـ PIN** - بس انت اللي تقدر تدخل
- ☁️ **بيانات في السحابة** - مش بتضيع، بتشتغل من أي جهاز
- 💾 **Auto-save** - كل تغيير بيتحفظ تلقائي
- 📤 **Backup/Export** - تقدر تنزل نسخة من بياناتك
- ⚡ **سريع** - vanilla JS، مفيش framework ثقيل

## 🚀 خطوات الرفع على Vercel

### الطريقة 1: من الموقع مباشرة (الأسهل)

1. **اعمل حساب على Vercel** من [vercel.com](https://vercel.com)

2. **جهّز المشروع:**
   - حمّل المجلد `dashboard` كله كملف ZIP، أو
   - ارفعه على GitHub كـ repo جديد

3. **ارفع على Vercel:**
   - روح [vercel.com/new](https://vercel.com/new)
   - اسحب المجلد وارميه في الصفحة (Drag & Drop)
   - أو اربط الـ GitHub repo

4. **فعّل Vercel KV (التخزين السحابي):**
   - بعد ما المشروع يترفع، روح لصفحة المشروع على Vercel
   - اضغط على تبويب **"Storage"**
   - اضغط **"Create Database"** → اختار **"KV"**
   - اسمه مثلاً `dashboard-kv`
   - اربطه بالـ project (Connect)
   - ✅ كده المتغيرات هتتحط تلقائيًا

5. **حط الـ PIN:**
   - روح **Settings** → **Environment Variables**
   - أضف متغير جديد:
     - **Name:** `DASHBOARD_PIN`
     - **Value:** أي رقم سرّي تختاره (مثلاً `1234` أو `7861`)
   - اضغط **Save**
   - ⚠️ مهم: بعد الحفظ، اعمل **Redeploy** للمشروع عشان المتغير يتفعل

6. **افتح الرابط** اللي Vercel ادّاهولك واستخدم الداشبورد! 🎉

---

### الطريقة 2: من التيرمنال (للمتقدمين)

```bash
# 1. ثبّت Vercel CLI
npm i -g vercel

# 2. من داخل مجلد dashboard
cd dashboard
vercel login
vercel link

# 3. فعّل KV (مرة واحدة)
# افعلها من الداشبورد: vercel.com → Storage → Create KV

# 4. حط الـ PIN
vercel env add DASHBOARD_PIN
# اكتب الـ PIN لما يطلب منك

# 5. ارفع
vercel --prod
```

---

## 🔐 حماية البيانات

- البيانات مش متشفّرة، بس محمية بـ PIN (متشفر في HTTPS)
- PIN مخزّن كـ environment variable في Vercel (مش في الكود)
- المتصفح بيخزّن الـ PIN في localStorage عشان مفيش login كل مرة
- لو حد عرف الـ PIN، يقدر يدخل - فاختار رقم قوي

## 📁 بنية الملفات

```
dashboard/
├── index.html          ← الصفحة الرئيسية (كل حاجة هنا)
├── api/
│   ├── data.js         ← endpoint للبيانات (GET/POST)
│   └── verify.js       ← endpoint للتحقق من الـ PIN
├── vercel.json         ← إعدادات Vercel
├── package.json        ← dependencies (@vercel/kv)
└── README.md           ← هذا الملف
```

## 💡 نصائح الاستخدام من الموبايل

- **أضف للشاشة الرئيسية:** في Safari/Chrome اضغط "Share" → "Add to Home Screen" عشان يفتح زي التطبيق
- **الإدخال بـ Enter:** في كل مكان تقدر تضغط Enter بعد ما تكتب عشان تتضيف
- **Auto-save:** كل تغيير بيتحفظ بعد 0.6 ثانية، مفيش زر "حفظ"
- **علامة المحفوظ:** فوق على اليمين هتشوف "محفوظ ✓" أو "جاري الحفظ..."

## 🛠️ تخصيص

### تغيير الـ PIN:
روح Vercel → Settings → Environment Variables → غيّر `DASHBOARD_PIN` → Redeploy

### مسح كل البيانات:
1. افتح الداشبورد
2. اضغط على ⋯ (أعلى اليمين)
3. اختار "تسجيل خروج"
4. روح Vercel → Storage → KV → احذف الـ database

### إضافة أقسام جديدة:
عدل `index.html` - كل section موجودة كـ function اسمها `renderXxx`

## 🆘 مشاكل شائعة

**"PIN مش متظبط على السيرفر"**
→ متأكد إنك عملت Redeploy بعد ما حطيت الـ environment variable؟

**"فشل الحفظ"**
→ تأكد إنك ربطت KV database بالـ project (Storage tab)

**الداشبورد مش بيفتح على الموبايل**
→ تأكد إن الرابط https (Vercel بيدّيك https تلقائيًا)

**البيانات مش بتتحفظ**
→ افتح Console في المتصفح (F12) وشوف الأخطاء

## 📊 حدود Vercel KV المجانية

- 256 MB تخزين (كافي لآلاف العملاء)
- 100,000 طلب/شهر (كافي للاستخدام الشخصي)
- هتحتاج تدفع بس لو بقيت بتبعت أكتر من كده

---

Built with ❤️ for personal productivity
