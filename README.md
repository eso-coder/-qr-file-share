# QR Hujjat

Fayl yuklaysiz (PDF yoki rasm) → doimiy QR kod olasiz. QR kodni skanerlaganda,
fayl to'g'ridan-to'g'ri sizning domeningiz orqali ochiladi (`https://domeningiz.com/f/ID`).

Har bir fayl uchun:
- nomini o'zgartirish (rename)
- faylni almashtirish (QR va havola o'zgarmaydi — faqat fayl yangilanadi)
- o'chirish
- QR kodni katta ko'rinishda ko'rish va yuklab olish

## 1. Talab qilinadigan narsalar

- GitHub akkaunt
- Vercel akkaunt (bepul rejasi yetarli)

## 2. Loyihani GitHub'ga joylashtirish

Kompyuteringizda:

```bash
cd qr-file-share
git init
git add .
git commit -m "QR Hujjat - boshlang'ich versiya"
```

Keyin GitHub'da yangi (bo'sh) repository yarating va:

```bash
git remote add origin https://github.com/FOYDALANUVCHI_NOMI/REPO_NOMI.git
git branch -M main
git push -u origin main
```

## 3. Vercel'ga ulash

1. https://vercel.com ga kiring, **Add New → Project** tugmasini bosing.
2. GitHub repositoriyangizni tanlang va **Import** qiling.
3. Framework avtomatik **Next.js** deb aniqlanadi — boshqa sozlash shart emas.
4. Hali **Deploy** bosmang — avval Blob Storage yaratish kerak (4-qadam).

## 4. Vercel Blob Storage yaratish (fayllar shu yerda saqlanadi)

1. Vercel loyihangiz sahifasida **Storage** bo'limiga o'ting.
2. **Create Database → Blob** ni tanlang, nom bering (masalan `files`) va yarating.
3. Vercel bu store'ni loyihangizga avtomatik ulaydi va `BLOB_READ_WRITE_TOKEN`
   nomli environment variable'ni o'zi qo'shib qo'yadi.
4. Endi **Deploy** tugmasini bosing (yoki loyiha allaqachon deploy qilingan bo'lsa,
   **Deployments** bo'limidan qayta deploy qiling — Redeploy).

## 5. O'z domeningizni ulash

1. Vercel loyihangizda **Settings → Domains** ga o'ting.
2. Sotib olgan domeningizni kiriting (masalan `qrhujjat.uz`).
3. Vercel ko'rsatgan DNS yozuvlarini (A yoki CNAME) domen provayderingizda
   (masalan, domen sotib olgan joyingizda) sozlang.
4. DNS yangilanishi odatda bir necha daqiqadan bir necha soatgacha vaqt oladi.

Shundan so'ng sayt `https://qrhujjat.uz` orqali ochiladi, va har bir QR kod
`https://qrhujjat.uz/f/ID` manziliga ishora qiladi — domen avtomatik ravishda
brauzerdan olinadi, kodda hech narsani qo'lda o'zgartirish shart emas.

## 6. Mahalliy (lokal) test qilish (ixtiyoriy)

```bash
npm install
vercel env pull .env.local   # Vercel'dan BLOB_READ_WRITE_TOKEN'ni tortib oladi
npm run dev
```

Brauzerda `http://localhost:3000` ni oching.

## Qanday ishlaydi

- Fayllar **Vercel Blob** xotirasida saqlanadi (har bir fayl ochiq havolaga ega).
- Har bir faylning meta-ma'lumoti (nomi, hajmi, sanasi) `data/index.json`
  nomli maxsus blob faylida saqlanadi — alohida bazaga ehtiyoj yo'q.
- QR kod brauzerda (`qrcode` kutubxonasi orqali) generatsiya qilinadi va
  joriy domenga (`window.location.origin`) ishora qiladi — shuning uchun
  domen qaysi bo'lishidan qat'iy nazar, QR kodlar to'g'ri ishlaydi.
- `/f/[id]` sahifasi — bu QR skanerlanganda ochiladigan sahifa: rasm bo'lsa
  to'g'ridan-to'g'ri ko'rsatiladi, PDF bo'lsa ichki ko'rsatkichda ochiladi,
  boshqa formatlar uchun yuklab olish tugmasi chiqadi.

## Papka tuzilishi

```
app/
  page.js              — bosh sahifa (yuklash + fayllar ro'yxati)
  f/[id]/page.js        — QR skanerlanganda ochiladigan sahifa
  api/upload/route.js   — fayl yuklash
  api/files/route.js    — fayllar ro'yxati
  api/files/[id]/route.js — nomini o'zgartirish / almashtirish / o'chirish
components/
  Dashboard.js, UploadForm.js, FileCard.js, QrModal.js
lib/
  store.js              — Vercel Blob bilan ishlash logikasi
```
