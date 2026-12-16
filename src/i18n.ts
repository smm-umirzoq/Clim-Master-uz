import { createContext, useContext } from 'react';

export type Lang = 'uz' | 'ru' | 'en';

export const LANGS: { code: Lang; label: string; htmlLang: string; name: string }[] = [
  { code: 'uz', label: 'UZ', htmlLang: 'uz-Latn', name: 'O‘zbekcha' },
  { code: 'ru', label: 'RU', htmlLang: 'ru', name: 'Русский' },
  { code: 'en', label: 'EN', htmlLang: 'en', name: 'English' },
];

type Pair = [string, string];

export type Dict = {
  meta: { title: string; description: string };
  ui: {
    skip: string;
    brandHome: string;
    mainNav: string;
    mobileNav: string;
    footerNav: string;
    call: string;
    callTo: string;
    menuOpen: string;
    menuClose: string;
    langSwitch: string;
    themeToLight: string;
    themeToDark: string;
    social: string;
    socialAria: (name: string) => string;
    supportAria: string;
    supportTitle: string;
    supportText: string;
    directions: string;
  };
  nav: [string, string, string, string];
  hero: {
    titleStart: string;
    titleAccent: string;
    titleEnd: string;
    lead: string;
    cta: string;
    seeServices: string;
    phoneLabel: string;
    imgAlt: string;
  };
  services: {
    eyebrow: string;
    title: string;
    consult: string;
    consultAria: (title: string) => string;
    /** [sarlavha, tavsif, alt] — tartib: o‘rnatish, tozalash, ta’mir, ventilyatsiya, qozon, radiator */
    items: [string, string, string][];
  };
  about: {
    eyebrow: string;
    title: string;
    text: string;
    imgAlt: string;
    rows: Pair[];
  };
  process: { eyebrow: string; title: string; steps: Pair[] };
  banner: { titleStart: string; titleAccent: string; text: string; items: [string, string, string] };
  faq: { eyebrow: string; title: string; items: Pair[] };
  problems: { eyebrow: string; title: string; items: [string, string, string] };
  cta: { title: string; text: string };
  footer: { tagline: string };
};

const uz: Dict = {
  meta: {
    title: 'Clim Master — konditsioner, ventilyatsiya va isitish',
    description:
      'Uy va biznes uchun konditsioner o‘rnatish, servis, ventilyatsiya va isitish xizmatlari. Clim Master bilan bog‘laning: +998 99 893 20 00.',
  },
  ui: {
    skip: 'Asosiy mazmunga o‘tish',
    brandHome: 'Clim Master — sahifa boshiga',
    mainNav: 'Asosiy navigatsiya',
    mobileNav: 'Mobil navigatsiya',
    footerNav: 'Pastki navigatsiya',
    call: 'Qo‘ng‘iroq qilish',
    callTo: 'Qo‘ng‘iroq qilish:',
    menuOpen: 'Menyuni ochish',
    menuClose: 'Menyuni yopish',
    langSwitch: 'Tilni tanlash',
    themeToLight: 'Oq rejimga o‘tish',
    themeToDark: 'Qora rejimga o‘tish',
    social: 'Ijtimoiy tarmoqlar',
    socialAria: (n) => `Clim Master ${n}da (yangi oynada)`,
    supportAria: 'Telegram orqali yordam olish (yangi oynada)',
    supportTitle: 'Yordam kerakmi?',
    supportText: 'Telegramda yozing',
    directions: 'Yo‘nalishlar',
  },
  nav: ['Xizmatlar', 'Biz haqimizda', 'Ish jarayoni', 'Savollar'],
  hero: {
    titleStart: 'Uy va biznes uchun ',
    titleAccent: 'iqlim tizimlari',
    titleEnd: '',
    lead: 'Konditsioner o‘rnatamiz, ventilyatsiya va isitish tizimlarini obyektga moslab qilamiz. Mavjud uskunaga servis ham ko‘rsatamiz.',
    cta: 'Mutaxassisga qo‘ng‘iroq qilish',
    seeServices: 'Xizmatlarni ko‘rish',
    phoneLabel: 'Maslahat uchun',
    imgAlt: 'Usta devordagi konditsionerning havo yo‘naltirgichini tekshirmoqda.',
  },
  services: {
    eyebrow: 'Xizmatlar',
    title: 'Sizga qanday xizmat kerak?',
    consult: 'Maslahat olish',
    consultAria: (t) => `${t} bo‘yicha maslahat olish`,
    items: [
      ['Konditsioner o‘rnatish', 'Ichki va tashqi bloklarni joylashtiramiz, ulaymiz va ishlashini tekshiramiz.', 'Konditsionerning tekis o‘rnatilgani tekshirilmoqda.'],
      ['Konditsioner tozalash', 'Filtr va ichki blokni tozalab, havo oqimini tekshiramiz.', 'Konditsionerning to‘rli filtri chiqarilmoqda.'],
      ['Konditsioner ta’miri', 'Qurilma sovitmayaptimi yoki shovqin qilyaptimi? Sababini aniqlaymiz.', 'Tashqi blok yonidagi diagnostika manometrlari.'],
      ['Ventilyatsiya', 'Oshxona, ofis va savdo joylari uchun havo almashinuvi tizimini o‘rnatamiz.', 'Shift ostiga o‘rnatilgan metall havo kanali.'],
      ['Isitish qozonlari', 'Qozon va nasosni isitish konturiga moslab tanlash va o‘rnatishda yordam beramiz.', 'Devorga o‘rnatilgan isitish qozoni.'],
      ['Radiator va quvurlar', 'Radiatorlarni joylashtiramiz va isitish quvurlarini tortamiz.', 'Deraza ostidagi panel radiator.'],
    ],
  },
  about: {
    eyebrow: 'Biz haqimizda',
    title: 'Clim Master bilan tanishing',
    text: 'Har bir binoda ehtiyoj boshqa. Xonani sovitish, oshxonadagi hidni chiqarish yoki qishda issiqlikni bir tekis taqsimlash uchun avval muammoni o‘rganamiz. Shunga qarab ish hajmi va mos uskunani siz bilan kelishamiz.',
    imgAlt: 'Clim Master rahbari kompaniya ish kiyimida.',
    rows: [
      ['Sovitish', 'konditsioner va servis'],
      ['Havo almashinuvi', 'kanal va ventilyatsiya'],
      ['Isitish', 'qozon, quvur va radiator'],
    ],
  },
  process: {
    eyebrow: 'Ish jarayoni',
    title: 'Ish qanday boshlanadi?',
    steps: [
      ['Qo‘ng‘iroq qilasiz.', 'Qaysi tizim va qanday muammo borligini aytasiz.'],
      ['Vaziyatni o‘rganamiz.', 'Obyekt turi, xona maydoni va mavjud uskunani aniqlashtiramiz.'],
      ['Ishni kelishamiz.', 'Kerakli xizmat, xarajat va qulay vaqtni muhokama qilamiz.'],
      ['Bajarib, tekshiramiz.', 'Montaj yoki servisdan so‘ng tizim ishlashini tekshiramiz.'],
    ],
  },
  banner: {
    titleStart: 'Bir obyekt,',
    titleAccent: 'uchta bog‘liq tizim',
    text: 'Sovitish, havo almashinuvi va isitishni birgalikda ko‘rib chiqamiz.',
    items: ['Obyektga mos tanlov', 'Kelishilgan ish hajmi', 'Yakuniy tekshiruv'],
  },
  faq: {
    eyebrow: 'Savollar',
    title: 'Ko‘p beriladigan savollar',
    items: [
      ['Narxni qanday bilsam bo‘ladi?', 'Qurilma turi, xona maydoni va kerakli ishni ayting. Mutaxassis narxga nimalar ta’sir qilishini tushuntiradi.'],
      ['Konditsioner yaxshi sovitmayapti. Nima qilish kerak?', 'Qachondan beri shunday bo‘layotganini va qurilma modelini ayting. Mutaxassis tekshiruv yoki servis kerakligini aniqlashga yordam beradi.'],
      ['Oshxonadagi hid uchun ventilyatsiya qilasizmi?', 'Ha. Oshxona hajmi, mavjud havo kanali va hid qayerda to‘planishiga qarab yechimni ko‘rib chiqamiz.'],
      ['Isitish bo‘yicha murojaatda nima aytishim kerak?', 'Xona maydoni, qozon turi va qaysi xonalar yaxshi isimayotganini ayting. Shu ma’lumotlardan boshlaymiz.'],
    ],
  },
  problems: {
    eyebrow: 'Tezkor yo‘l',
    title: 'Muammoingiz tanishmi?',
    items: ['Konditsioner ishlayapti, xona esa issiq', 'Ovqat hidi boshqa xonalarga tarqalyapti', 'Ba’zi xonalar qishda sovuq qolyapti'],
  },
  cta: {
    title: 'Qaysi tizim sizni qiynayapti?',
    text: 'Obyektingiz haqida ayting, kerakli xizmatni birga aniqlaymiz.',
  },
  footer: { tagline: 'Konditsioner, ventilyatsiya va isitish xizmatlari' },
};

const ru: Dict = {
  meta: {
    title: 'Clim Master — кондиционеры, вентиляция и отопление',
    description:
      'Установка и обслуживание кондиционеров, вентиляция и отопление для дома и бизнеса. Свяжитесь с Clim Master: +998 99 893 20 00.',
  },
  ui: {
    skip: 'Перейти к основному содержанию',
    brandHome: 'Clim Master — в начало страницы',
    mainNav: 'Основная навигация',
    mobileNav: 'Мобильная навигация',
    footerNav: 'Навигация в подвале',
    call: 'Позвонить',
    callTo: 'Позвонить:',
    menuOpen: 'Открыть меню',
    menuClose: 'Закрыть меню',
    langSwitch: 'Выбор языка',
    themeToLight: 'Включить светлую тему',
    themeToDark: 'Включить тёмную тему',
    social: 'Социальные сети',
    socialAria: (n) => `Clim Master в ${n} (в новом окне)`,
    supportAria: 'Получить помощь в Telegram (в новом окне)',
    supportTitle: 'Нужна помощь?',
    supportText: 'Напишите в Telegram',
    directions: 'Направления',
  },
  nav: ['Услуги', 'О нас', 'Как мы работаем', 'Вопросы'],
  hero: {
    titleStart: '',
    titleAccent: 'Климатические системы',
    titleEnd: ' для дома и бизнеса',
    lead: 'Устанавливаем кондиционеры, делаем вентиляцию и отопление под ваш объект. Обслуживаем и уже установленное оборудование.',
    cta: 'Позвонить специалисту',
    seeServices: 'Смотреть услуги',
    phoneLabel: 'Для консультации',
    imgAlt: 'Мастер проверяет жалюзи настенного кондиционера.',
  },
  services: {
    eyebrow: 'Услуги',
    title: 'Какая услуга вам нужна?',
    consult: 'Консультация',
    consultAria: (t) => `Консультация: ${t}`,
    items: [
      ['Установка кондиционера', 'Размещаем внутренний и наружный блоки, подключаем и проверяем работу.', 'Проверка ровности установки кондиционера.'],
      ['Чистка кондиционера', 'Чистим фильтр и внутренний блок, проверяем поток воздуха.', 'Извлечение сетчатого фильтра кондиционера.'],
      ['Ремонт кондиционера', 'Не охлаждает или шумит? Найдём причину.', 'Диагностические манометры у наружного блока.'],
      ['Вентиляция', 'Монтируем системы воздухообмена для кухонь, офисов и торговых помещений.', 'Металлический воздуховод под потолком.'],
      ['Котлы отопления', 'Поможем подобрать и установить котёл и насос под ваш контур отопления.', 'Настенный котёл отопления.'],
      ['Радиаторы и трубы', 'Устанавливаем радиаторы и прокладываем трубы отопления.', 'Панельный радиатор под окном.'],
    ],
  },
  about: {
    eyebrow: 'О нас',
    title: 'Знакомьтесь — Clim Master',
    text: 'В каждом здании свои задачи. Охладить комнату, убрать запах с кухни или равномерно распределить тепло зимой — сначала мы изучаем проблему. Затем согласовываем с вами объём работ и подходящее оборудование.',
    imgAlt: 'Руководитель Clim Master в фирменной спецодежде.',
    rows: [
      ['Охлаждение', 'кондиционеры и сервис'],
      ['Воздухообмен', 'воздуховоды и вентиляция'],
      ['Отопление', 'котлы, трубы и радиаторы'],
    ],
  },
  process: {
    eyebrow: 'Как мы работаем',
    title: 'С чего начинается работа?',
    steps: [
      ['Вы звоните.', 'Рассказываете, какая система и в чём проблема.'],
      ['Изучаем ситуацию.', 'Уточняем тип объекта, площадь помещения и имеющееся оборудование.'],
      ['Согласовываем работу.', 'Обсуждаем нужную услугу, стоимость и удобное время.'],
      ['Выполняем и проверяем.', 'После монтажа или сервиса проверяем работу системы.'],
    ],
  },
  banner: {
    titleStart: 'Один объект —',
    titleAccent: 'три связанные системы',
    text: 'Рассматриваем охлаждение, воздухообмен и отопление вместе.',
    items: ['Подбор под объект', 'Согласованный объём работ', 'Финальная проверка'],
  },
  faq: {
    eyebrow: 'Вопросы',
    title: 'Часто задаваемые вопросы',
    items: [
      ['Как узнать цену?', 'Назовите тип устройства, площадь помещения и нужную работу. Специалист объяснит, что влияет на стоимость.'],
      ['Кондиционер плохо охлаждает. Что делать?', 'Расскажите, как давно это происходит, и назовите модель. Специалист поможет понять, нужна ли проверка или сервис.'],
      ['Делаете вентиляцию от запахов на кухне?', 'Да. Подбираем решение с учётом размера кухни, имеющегося воздуховода и того, где скапливается запах.'],
      ['Что сказать при обращении по отоплению?', 'Назовите площадь, тип котла и какие комнаты плохо прогреваются. С этого и начнём.'],
    ],
  },
  problems: {
    eyebrow: 'Быстрый путь',
    title: 'Знакомая проблема?',
    items: ['Кондиционер работает, а в комнате жарко', 'Запах еды расходится по другим комнатам', 'Зимой в некоторых комнатах холодно'],
  },
  cta: {
    title: 'Какая система вас беспокоит?',
    text: 'Расскажите об объекте — вместе определим нужную услугу.',
  },
  footer: { tagline: 'Кондиционеры, вентиляция и отопление' },
};

const en: Dict = {
  meta: {
    title: 'Clim Master — air conditioning, ventilation and heating',
    description:
      'Air conditioner installation and service, ventilation and heating for homes and businesses. Contact Clim Master: +998 99 893 20 00.',
  },
  ui: {
    skip: 'Skip to main content',
    brandHome: 'Clim Master — back to top',
    mainNav: 'Main navigation',
    mobileNav: 'Mobile navigation',
    footerNav: 'Footer navigation',
    call: 'Call us',
    callTo: 'Call:',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    langSwitch: 'Choose language',
    themeToLight: 'Switch to light mode',
    themeToDark: 'Switch to dark mode',
    social: 'Social media',
    socialAria: (n) => `Clim Master on ${n} (opens in a new window)`,
    supportAria: 'Get help on Telegram (opens in a new window)',
    supportTitle: 'Need help?',
    supportText: 'Message us on Telegram',
    directions: 'What we do',
  },
  nav: ['Services', 'About us', 'How we work', 'FAQ'],
  hero: {
    titleStart: '',
    titleAccent: 'Climate systems',
    titleEnd: ' for homes and businesses',
    lead: 'We install air conditioners and build ventilation and heating systems tailored to your property. We also service existing equipment.',
    cta: 'Call a specialist',
    seeServices: 'View services',
    phoneLabel: 'For a consultation',
    imgAlt: 'A technician checks the louvres of a wall-mounted air conditioner.',
  },
  services: {
    eyebrow: 'Services',
    title: 'What service do you need?',
    consult: 'Get advice',
    consultAria: (t) => `Get advice on ${t.toLowerCase()}`,
    items: [
      ['AC installation', 'We position the indoor and outdoor units, connect them and test the system.', 'Checking that an air conditioner is mounted level.'],
      ['AC cleaning', 'We clean the filter and indoor unit, then check the airflow.', 'Removing the mesh filter of an air conditioner.'],
      ['AC repair', 'Not cooling or making noise? We find the cause.', 'Diagnostic gauges next to an outdoor unit.'],
      ['Ventilation', 'We install air exchange systems for kitchens, offices and retail spaces.', 'Metal air duct mounted under the ceiling.'],
      ['Heating boilers', 'We help choose and install a boiler and pump to match your heating circuit.', 'Wall-mounted heating boiler.'],
      ['Radiators and pipes', 'We fit radiators and run heating pipes.', 'Panel radiator under a window.'],
    ],
  },
  about: {
    eyebrow: 'About us',
    title: 'Meet Clim Master',
    text: 'Every building has different needs. Whether it is cooling a room, removing kitchen smells or spreading heat evenly in winter, we study the problem first. Then we agree on the scope of work and the right equipment with you.',
    imgAlt: 'The head of Clim Master in company workwear.',
    rows: [
      ['Cooling', 'air conditioners and service'],
      ['Air exchange', 'ducts and ventilation'],
      ['Heating', 'boilers, pipes and radiators'],
    ],
  },
  process: {
    eyebrow: 'How we work',
    title: 'How does it start?',
    steps: [
      ['You call us.', 'Tell us which system it is and what the problem is.'],
      ['We assess the situation.', 'We clarify the property type, room size and existing equipment.'],
      ['We agree on the job.', 'We discuss the service, the cost and a convenient time.'],
      ['We do it and test it.', 'After installation or service we check that the system works.'],
    ],
  },
  banner: {
    titleStart: 'One property,',
    titleAccent: 'three connected systems',
    text: 'We look at cooling, air exchange and heating together.',
    items: ['Matched to your property', 'Agreed scope of work', 'Final inspection'],
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Frequently asked questions',
    items: [
      ['How can I find out the price?', 'Tell us the type of equipment, the room size and the work you need. The specialist will explain what affects the price.'],
      ['My air conditioner is not cooling well. What should I do?', 'Tell us how long it has been happening and the model. The specialist will help decide whether an inspection or service is needed.'],
      ['Do you install ventilation for kitchen smells?', 'Yes. We plan a solution based on the kitchen size, the existing duct and where the smell builds up.'],
      ['What should I tell you about a heating problem?', 'Tell us the floor area, the boiler type and which rooms do not heat well. We will start from there.'],
    ],
  },
  problems: {
    eyebrow: 'Quick path',
    title: 'Sound familiar?',
    items: ['The AC is running, but the room is still hot', 'Cooking smells spread to other rooms', 'Some rooms stay cold in winter'],
  },
  cta: {
    title: 'Which system is giving you trouble?',
    text: 'Tell us about your property and we will find the right service together.',
  },
  footer: { tagline: 'Air conditioning, ventilation and heating services' },
};

export const DICTS: Record<Lang, Dict> = { uz, ru, en };

export const I18nContext = createContext<Dict>(uz);
export const useT = () => useContext(I18nContext);
