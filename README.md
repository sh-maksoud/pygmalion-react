# أكاديمية بيجماليون — React + Vite + CSS

## التشغيل
يتطلب Node.js 20.19 أو أحدث (أو 22.12 أو أحدث).

```bash
npm install
npm run dev      # تشغيل للتطوير (يظهر الرابط في الطرفية)
npm run build    # نسخة النشر داخل مجلد dist
npm run preview  # معاينة نسخة النشر
```

## أين أعدّل؟
| المطلوب | المكان |
|---|---|
| نصوص الحلقات والترجمة والشرح | `src/data/episodes.js` |
| المقدمة / الشخصيات | `src/data/intro.js` و `src/data/characters.js` |
| المفردات | `src/data/vocabulary.js` |
| أسئلة الكتاب / التدريبات | `src/data/bookActivities.js` و `src/data/questions.js` |
| الصفحات | `src/tabs/` |
| المكونات المشتركة | `src/components/` |
| الصوت وحفظ التقدم | `src/hooks/` |
| صور القصة | `public/images/` |
| الألوان والتنسيقات المخصصة | `src/styles/app.css` |

`src/styles/utilities.css` ملف CSS مولَّد مسبقًا يحتوي أصناف التنسيق المستخدمة حاليًا فقط.
أي صنف جديد غير موجود فيه لن يعمل؛ أضف تنسيقه في `app.css`.
ألوان أصناف مثل `bg-burgundy` معرّفة في أعلى `utilities.css`.
