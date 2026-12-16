# Clim Master — sayt

Vite + React + TypeScript, oddiy CSS. Backend yo‘q, asosiy aloqa — telefon.

## Ishga tushirish

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # dist/ papkasiga tayyor sayt
npm run preview    # build natijasini ko‘rish
npm run lint       # ESLint
npm run typecheck  # TypeScript tekshiruvi
```

## Telefon raqami

Barcha telefon tugmalari `src/config.ts` faylidagi ikki qiymatdan foydalanadi:

```ts
export const PHONE_DISPLAY = '+998 99 893 20 00';
export const PHONE_TEL = 'tel:+998998932000';
```

Ijtimoiy tarmoqlar (Instagram, Telegram, YouTube) va WhatsApp havolasi ham shu faylda: `SOCIAL_LINKS`, `WHATSAPP_URL`.

Meta description `index.html` ichida — raqam o‘zgarsa u yerda ham yangilang.

## Tillar va rejimlar

- Matnlar `src/i18n.ts` faylida: `uz`, `ru`, `en`. Matnni o‘zgartirish uchun shu lug‘atni tahrirlang.
- Til (UZ/RU/EN) va oq/qora rejim header’dagi tugmalar orqali almashtiriladi; telefonda til ixcham ro‘yxat ko‘rinishida, tanlov brauzerda saqlanadi. Birinchi kirishda rejim qurilma sozlamasiga qarab tanlanadi.

## Tuzilma

- `src/App.tsx` — barcha bo‘limlar
- `src/i18n.ts` — uz/ru/en matnlar
- `src/Icons.tsx` — tugmalardagi kichik SVG belgilar (telefon, strelka, menyu)
- `src/styles.css` — dizayn tizimi va moslashuvchan maket
- `public/images/clim-master/` — WebP rasmlar, logo (`logo-clim-master*.webp`)
- `public/images/clim-master/icons/` — 3D ikonkalar va ijtimoiy tarmoq ikonkalari
- `design/reference.jpeg` — referens maket
