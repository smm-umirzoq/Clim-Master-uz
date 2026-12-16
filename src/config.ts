/**
 * Saytdagi barcha aloqa ma’lumotlari shu yerda.
 * Raqamni o‘zgartirish uchun faqat PHONE_DISPLAY va PHONE_TEL qiymatlarini tahrirlang.
 */
export const PHONE_DISPLAY = '+998 99 893 20 00';
export const PHONE_TEL = 'tel:+998998932000';

export const IMG = (name: string) => `${import.meta.env.BASE_URL}images/clim-master/${name}`;

/** O‘ng pastki burchakdagi support tugmasi shu havolani ochadi. */
export const SUPPORT_URL = 'https://t.me/Clim_master';

export const WHATSAPP_URL = 'https://wa.me/998998932000';

export const SOCIAL_LINKS = [
  { name: 'Instagram', href: 'https://www.instagram.com/clim_master.uz/', icon: 'instagram' },
  { name: 'Telegram', href: 'https://t.me/Clim_master', icon: 'telegram' },
  { name: 'YouTube', href: 'https://www.youtube.com/@clim_master', icon: 'youtube' },
  { name: 'WhatsApp', href: WHATSAPP_URL, icon: 'whatsapp' },
] as const;
