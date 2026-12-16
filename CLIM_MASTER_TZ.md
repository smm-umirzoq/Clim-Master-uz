# Clim Master · Claude Code uchun texnik topshiriq

Loyihada shu faylni o‘qib, o‘zbek tilida to‘liq ishlaydigan, mobilga mos bir sahifali Clim Master saytini yarat. Asosiy maqsad — uy yoki biznes egasi o‘ziga kerakli xizmatni tez topishi va mutaxassisga qo‘ng‘iroq qilishi. Aloqa raqami **+998 99 893 20 00**. Barcha telefon tugmalari bir konfiguratsiyadagi `tel:+998998932000` qiymatidan foydalansin.

Avval `design/reference.jpeg` faylini och. Undan kompozitsiya, axborot zichligi, kartalar proporsiyasi va bo‘limlar ritmini ol. Brend nomi, matn va tasvirlar quyida berilgan. Suratlar allaqachon `public/images/clim-master/` ichida. Rasmlarni shu papkadan yukla. Asosiy interfeysni haqiqiy HTML matnlari, tugmalar va komponentlar bilan qur.

## 1. Vizual yo‘nalish

| Element | Dizayn qarori |
|---|---|
| Ranglar | Asosiy ko‘k #075BC8, to‘q ko‘k #092748, urg‘u sariq #FFC52F, sarlavha #101D2D, matn #344454, och fon #F1F7FC, chegara #DDE7F0, oq #FFFFFF. Sariq tugmadagi matn to‘q ko‘k. |
| Tipografika | Inter yoki mavjud o‘xshash sans-serif. H1 desktopda 58–68 px, mobil ekranda 36–42 px. H2 34–42 / 27–32 px. Asosiy matn 16–18 px, qator balandligi 1.5. Sarlavhalar zich va 700–800 vaznda. |
| To‘r | Kontent chegarasi 1200 px, yon masofa desktopda kamida 32 px, mobilda 20 px. Asosiy seksiyalar orasida 64–80 px, mobilda 40–48 px. Rangli fonlar to‘liq kenglikda. |
| Shakllar | Asosiy tugma kapsula shaklida, kamida 46 px balandlikda. Kartalar 12–16 px radiusli, ingichka chegarali. Yassi, tiniq interfeys. Chiziqli ikonkalarning qalinligi bir xil. |
| Brend yozuvi | Rasmiy logo loyiha ichida bo‘lsa, undan foydalan. Hozircha matnli “Clim Master” wordmarkini qo‘y: “Clim” to‘q ko‘k, “Master” asosiy ko‘k. Footerda oq. |

## 2. Sahifa tuzilishi va qo‘yiladigan matnlar

### A. Header va birinchi ekran

Oq header. Chapda brend, o‘rtada “Xizmatlar”, “Biz haqimizda”, “Ish jarayoni”, “Savollar”, o‘ngda sariq “Qo‘ng‘iroq qilish” tugmasi. Havolalar mos ravishda #xizmatlar, #biz-haqimizda, #jarayon, #savollar bo‘limlariga olib borsin. Brend boshiga qaytarsin. Mobilda brend yonida telefon va ochilib-yopiladigan menyu tursin.

Hero desktopda taxminan 540–600 px. Keng surat fonida matn chap 44% hududda, usta va konditsioner o‘ngda. Chapga yumshoq oq gradient qo‘y. Ustaning yuzi, qo‘llari va konditsioner birga ko‘rinsin.

- H1: **Uy va biznes uchun iqlim tizimlari**. “iqlim tizimlari” qismini ko‘k rangda ajrat.
- Izoh: “Konditsioner o‘rnatamiz, ventilyatsiya va isitish tizimlarini obyektga moslab qilamiz. Mavjud uskunaga servis ham ko‘rsatamiz.”
- Asosiy tugma: **Mutaxassisga qo‘ng‘iroq qilish**. Ikkinchi havola: **Xizmatlarni ko‘rish** → #xizmatlar.
- Hero pastki o‘ngida ixcham ko‘k telefon kartasi: “Maslahat uchun” va **+998 99 893 20 00**. Kartani odamning yuzi va qo‘llaridan pastda joylashtir.
- Mobilda avval matn va asosiy tugma, keyin o‘ng qismga fokuslangan keng surat. Takroriy telefon kartasini yashir.

### B. Xizmatlar · #xizmatlar

H2: **Sizga qanday xizmat kerak?** Referensdagidek desktopda 3 × 2 panjara. Har bir kartaning chap 58–60% qismida ko‘k doiradagi ikonka, sarlavha va tavsif bo‘lsin. O‘ng tomonida chetigacha boradigan foto; matnga qaragan chetini yengil diagonal kes. Matn sig‘ishi uchun karta balandligi kontentga qarab o‘ssin. Quyidagi matnlar tayyor.

| Karta sarlavhasi | Qisqa tavsif | Ikonka | Rasm |
|---|---|---|---|
| Konditsioner o‘rnatish | Ichki va tashqi bloklarni joylashtiramiz, ulaymiz va ishlashini tekshiramiz. | Qor parchasi | service-ac-install.webp |
| Konditsioner tozalash | Filtr va ichki blokni tozalab, havo oqimini tekshiramiz. | Tomchi | service-ac-clean.webp |
| Konditsioner ta’miri | Qurilma sovitmayaptimi yoki shovqin qilyaptimi? Sababini aniqlaymiz. | Kalit | service-ac-repair.webp |
| Ventilyatsiya | Oshxona, ofis va savdo joylari uchun havo almashinuvi tizimini o‘rnatamiz. | Ventilyator | service-ventilation.webp |
| Isitish qozonlari | Qozon va nasosni isitish konturiga moslab tanlash va o‘rnatishda yordam beramiz. | Alanga | service-boiler.webp |
| Radiator va quvurlar | Radiatorlarni joylashtiramiz va isitish quvurlarini tortamiz. | Radiator | service-radiator.webp |

Har bir kartada “Maslahat olish ↗” telefon havolasi bo‘lsin. Ekran o‘quvchi uchun nomiga xizmatni ham qo‘sh, masalan “Ventilyatsiya bo‘yicha maslahat olish”. Har bir kartaning ichida bitta bosiladigan element yetarli.

### C. Biz haqimizda · #biz-haqimizda

Och ko‘k fon. Desktopda uch ustun: chapda mutaxassis portreti, markazda matn, o‘ngda referensdagi statistika paneli o‘rnida uch qatorli oq xizmat paneli. Portretni rangi fonga yaqin, pastki tomoni seksiyaning chetiga tutashadigan ramkada joylashtir.

H2: **Clim Master bilan tanishing**  
Matn: “Har bir binoda ehtiyoj boshqa. Xonani sovitish, oshxonadagi hidni chiqarish yoki qishda issiqlikni bir tekis taqsimlash uchun avval muammoni o‘rganamiz. Shunga qarab ish hajmi va mos uskunani siz bilan kelishamiz.”  
Oq paneldagi qatorlar: **Sovitish** — konditsioner va servis; **Havo almashinuvi** — kanal va ventilyatsiya; **Isitish** — qozon, quvur va radiator.

### D. Ish jarayoni · #jarayon

H2: **Ish qanday boshlanadi?** Desktopda to‘rtta bir xil kenglikdagi qadam, ko‘k doira ichida ikonka va qadamlar orasida ingichka strelka. Mobilda vertikal ketma-ketlik.

1. **Qo‘ng‘iroq qilasiz.** Qaysi tizim va qanday muammo borligini aytasiz.
2. **Vaziyatni o‘rganamiz.** Obyekt turi, xona maydoni va mavjud uskunani aniqlashtiramiz.
3. **Ishni kelishamiz.** Kerakli xizmat, xarajat va qulay vaqtni muhokama qilamiz.
4. **Bajarib, tekshiramiz.** Montaj yoki servisdan so‘ng tizim ishlashini tekshiramiz.

### E. To‘q ko‘k afzalliklar banneri

H2: **Bir obyekt, uchta bog‘liq tizim**  
Matn: “Sovitish, havo almashinuvi va isitishni birgalikda ko‘rib chiqamiz.”  
Pastda uchta ixcham ikonka va yozuv: “Obyektga mos tanlov”, “Kelishilgan ish hajmi”, “Yakuniy tekshiruv”. Desktopda matn chapda, o‘ngda havo kanalini tekshirayotgan usta. Suratning chap tomonida to‘q ko‘k gradient bilan matn kontrastini saqla. Mobilda matn yuzani egallasin, rasm pastida alohida chiqsin.

### F. Savollar · #savollar

H2: **Ko‘p beriladigan savollar**. Chapda asboblar surati, o‘ngda savol-javoblar. Mobilda foto va sarlavhani ixchamlashtir, savollar to‘liq kenglikda. Har savol bosilganda javobi ochilsin va qayta bosilganda yopilsin.

| Savol | Javob |
|---|---|
| Narxni qanday bilsam bo‘ladi? | Qurilma turi, xona maydoni va kerakli ishni ayting. Mutaxassis narxga nimalar ta’sir qilishini tushuntiradi. |
| Konditsioner yaxshi sovitmayapti. Nima qilish kerak? | Qachondan beri shunday bo‘layotganini va qurilma modelini ayting. Mutaxassis tekshiruv yoki servis kerakligini aniqlashga yordam beradi. |
| Oshxonadagi hid uchun ventilyatsiya qilasizmi? | Ha. Oshxona hajmi, mavjud havo kanali va hid qayerda to‘planishiga qarab yechimni ko‘rib chiqamiz. |
| Isitish bo‘yicha murojaatda nima aytishim kerak? | Xona maydoni, qozon turi va qaysi xonalar yaxshi isimayotganini ayting. Shu ma’lumotlardan boshlaymiz. |

### G. Referensdagi fikrlar bloki o‘rnida

H2: **Muammoingiz tanishmi?** Bir qatorda uchta ixcham oq karta. Mijoz nomidan iqtibos, avatar yoki baho yozma. Kartalarni ishlatish oson bo‘lsin: har biri tegishli xizmat kartasiga olib borsin, o‘sha kartani qisqa vaqt ajratib ko‘rsatsin.

- “Konditsioner ishlayapti, xona esa issiq” → “Konditsioner ta’miri” kartasi.
- “Ovqat hidi boshqa xonalarga tarqalyapti” → “Ventilyatsiya” kartasi.
- “Ba’zi xonalar qishda sovuq qolyapti” → “Radiator va quvurlar” kartasi.

### H. Yakuniy aloqa va footer · #aloqa

To‘liq kenglikdagi ko‘k tasma. H2: **Qaysi tizim sizni qiynayapti?** Izoh: “Obyektingiz haqida ayting, kerakli xizmatni birga aniqlaymiz.” Yonida sariq “Qo‘ng‘iroq qilish” tugmasi va ko‘rinadigan raqam. Pastida to‘q ko‘k footer: Clim Master, “Konditsioner, ventilyatsiya va isitish xizmatlari”, sahifa ichidagi navigatsiya hamda telefon. Manzil, ijtimoiy tarmoq, ish vaqti, bajarilgan loyihalar soni va mijoz fikrlarini faqat tasdiqlangan ma’lumot kelganda qo‘sh.

## 3. Rasmlarni ishlatish xaritasi

Barcha quyidagi nomlar `/images/clim-master/` dan boshlanadi. Olti xizmat fotosining aniq kartasi B bo‘limida berilgan. Bu paketdagi fotorealistik AI tasvirlar xizmatni tushuntirish uchun tayyorlangan. Portretga xodim ismini biriktirma; rasmlarni bajarilgan real obyekt sifatida ko‘rsatma.

| Fayl | Joylashuv va fokus | Alt matni yoki dekorativ roli |
|---|---|---|
| hero-clim-master.webp | Hero; desktopda o‘ngdagi usta va blokni birga saqla. Mobil uchun taxminan 76% gorizontal fokus. | Usta devordagi konditsionerning havo yo‘naltirgichini tekshirmoqda. |
| service-ac-install.webp | 1-karta, qurilma va nivelir | Konditsionerning tekis o‘rnatilgani tekshirilmoqda. |
| service-ac-clean.webp | 2-karta, filtr | Konditsionerning to‘rli filtri chiqarilmoqda. |
| service-ac-repair.webp | 3-karta, manometrlar | Tashqi blok yonidagi diagnostika manometrlari. |
| service-ventilation.webp | 4-karta, quvur burilishi | Shift ostiga o‘rnatilgan metall havo kanali. |
| service-boiler.webp | 5-karta, qozon va quvurlar | Devorga o‘rnatilgan isitish qozoni. |
| service-radiator.webp | 6-karta, radiator va ventil | Deraza ostidagi panel radiator. |
| about-specialist.webp | Biz haqimizda, portret, yuzni to‘liq saqla | Ish kiyimidagi iqlim tizimlari mutaxassisi. |
| banner-ventilation.webp | Afzalliklar, o‘ngdagi ishchi va kanal; fon | Dekorativ fon, bo‘sh alt. |
| faq-tools.webp | Savollar, ixcham kvadrat kadr | Dekorativ tasvir, bo‘sh alt. |

## 4. Texnik ijro va qabul mezonlari

- Avval mavjud loyihani ko‘r. Mavjud stek va komponentlardan foydalan. Bo‘sh loyihada Vite + React + TypeScript va oddiy CSS yetarli. Ushbu sayt uchun ishlaydigan asosiy aloqa kanali — telefon. Backend talab qilinmaydi.
- Ustunlar: 1024 px va kengroqda xizmatlar 3 ustun, 640–1023 px da 2 ustun, 639 px gacha 1 ustun. Kichik ekranda ham xizmat kartasida rasm va matn yonma-yon. Header havolalari sig‘may qolganda mobil menyuga o‘t.
- HTML tili `uz-Latn`. Bitta H1, seksiyalarda H2. Sahifa title: “Clim Master — konditsioner, ventilyatsiya va isitish”. Meta description: “Uy va biznes uchun konditsioner o‘rnatish, servis, ventilyatsiya va isitish xizmatlari. Clim Master bilan bog‘laning: +998 99 893 20 00.”
- Header, main, nav va footer semantik elementlaridan foydalan. FAQ uchun details/summary yoki teng darajadagi klaviatura boshqaruvini ber. Menyuda aria-expanded va Escape bilan yopish ishlasin. Fokus ko‘rinsin, tugmalar teginish uchun kamida 44 × 44 px bo‘lsin. Harakat effektlari reduced-motion sozlamasiga moslansin.
- Hero rasmini ustuvor yukla; pastdagi rasmlarni lazy-load qil. Rasmga joy ajratish uchun uning asl nisbatini yoki konteyner aspect-ratio qiymatini ber. CSS bilan rasmni cho‘zma. Matn, tugma va telefonlar suratning ichiga yozilmasin.
- 360, 390, 768, 1024 va 1440 px kengliklarda ko‘r. Gorizontal skroll, kesilgan matn, berkilib qolgan tugma yoki tasodifiy rasm takrorlanishi qolmasin. 1024 px da navigatsiya va xizmat nomlari sig‘ishini alohida tekshir.
- Barcha telefon havolalari, bo‘lim havolalari, uchta muammo kartasi, mobil menyu va savol-javoblarni sinab chiq. O‘nta WebP fayl loyiha ichidan yuklanishini tekshir. Buildni ishga tushir va mavjud lint yoki tip tekshiruvlarini bajar.
- Yakunda ishga tushirish buyrug‘i va aloqa raqami qayerda tahrirlanishini qisqa yoz.
