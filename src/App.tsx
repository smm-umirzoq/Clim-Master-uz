import { useCallback, useEffect, useRef, useState } from 'react';
import type { MouseEvent } from 'react';
import { IMG, PHONE_DISPLAY, PHONE_TEL, SOCIAL_LINKS, SUPPORT_URL } from './config';
import { DICTS, I18nContext, LANGS, useT } from './i18n';
import type { Lang } from './i18n';
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  CloseIcon,
  MenuIcon,
  MoonIcon,
  PhoneIcon,
  PlusIcon,
  SunIcon,
} from './Icons';

type Theme = 'light' | 'dark';

/* ---------- Ma’lumot (matnlar i18n.ts ichida) ---------- */
const NAV_IDS = ['xizmatlar', 'biz-haqimizda', 'jarayon', 'savollar'] as const;

const SERVICES = [
  { id: 'xizmat-konditsioner-ornatish', icon: 'ac-unit', image: 'service-ac-install.webp' },
  { id: 'xizmat-konditsioner-tozalash', icon: 'filter', image: 'service-ac-clean.webp' },
  { id: 'xizmat-konditsioner-tamiri', icon: 'wrench', image: 'service-ac-repair.webp' },
  { id: 'xizmat-ventilyatsiya', icon: 'fan', image: 'service-ventilation.webp' },
  { id: 'xizmat-isitish-qozonlari', icon: 'boiler', image: 'service-boiler.webp' },
  { id: 'xizmat-radiator-quvurlar', icon: 'radiator', image: 'service-radiator.webp' },
];
const ABOUT_ICONS = ['ac-unit', 'fan', 'radiator'];
const STEP_ICONS = ['phone', 'tape', 'clipboard', 'shield'];
const BENEFIT_ICONS = ['tape', 'clipboard', 'shield'];
/** Muammo kartasi → SERVICES indeksi */
const PROBLEMS = [
  { service: 2, icon: 'ac-unit' },
  { service: 3, icon: 'fan' },
  { service: 5, icon: 'radiator' },
];

/* ---------- Saqlangan sozlamalar ---------- */
const store = {
  get(key: string) {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  set(key: string, value: string) {
    try {
      localStorage.setItem(key, value);
    } catch {
      /* saqlab bo‘lmasa ham sayt ishlayveradi */
    }
  },
};

const initialLang = (): Lang => {
  const saved = store.get('cm-lang');
  if (saved === 'uz' || saved === 'ru' || saved === 'en') return saved;
  return 'uz';
};

const initialTheme = (): Theme => {
  const saved = store.get('cm-theme');
  if (saved === 'light' || saved === 'dark') return saved;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Kichik komponentlar ---------- */
function Icon3D({ name, size = 48 }: { name: string; size?: number }) {
  return (
    <img
      src={IMG(`icons/${name}.webp`)}
      alt=""
      width={size}
      height={size}
      loading="lazy"
      decoding="async"
      className="icon3d"
    />
  );
}

function Brand({ variant = 'default' }: { variant?: 'default' | 'light' }) {
  const t = useT();
  return (
    <a href="#top" className={`brand brand--${variant}`} aria-label={t.ui.brandHome}>
      <img className="brand__dark-ink" src={IMG('logo-clim-master.webp')} alt="Clim Master" width={720} height={265} />
      <img className="brand__light-ink" src={IMG('logo-clim-master-light.webp')} alt="Clim Master" width={720} height={265} />
    </a>
  );
}

function LangSwitch({ lang, onChange, compact = false }: { lang: Lang; onChange: (l: Lang) => void; compact?: boolean }) {
  const t = useT();
  if (compact) {
    return (
      <span className="lang-select">
        <select value={lang} aria-label={t.ui.langSwitch} onChange={(e) => onChange(e.target.value as Lang)}>
          {LANGS.map((l) => (
            <option key={l.code} value={l.code} lang={l.htmlLang}>
              {l.label}
            </option>
          ))}
        </select>
      </span>
    );
  }
  return (
    <div className="lang-switch" role="group" aria-label={t.ui.langSwitch}>
      {LANGS.map((l) => (
        <button
          key={l.code}
          type="button"
          lang={l.htmlLang}
          aria-pressed={lang === l.code}
          aria-label={l.name}
          title={l.name}
          onClick={() => onChange(l.code)}
        >
          {l.label}
        </button>
      ))}
    </div>
  );
}

function ThemeToggle({ theme, onToggle }: { theme: Theme; onToggle: () => void }) {
  const t = useT();
  const label = theme === 'dark' ? t.ui.themeToLight : t.ui.themeToDark;
  return (
    <button type="button" className="icon-btn theme-toggle" onClick={onToggle} aria-label={label} title={label}>
      {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
    </button>
  );
}

function Social({ className = '' }: { className?: string }) {
  const t = useT();
  return (
    <ul className={`social ${className}`} aria-label={t.ui.social}>
      {SOCIAL_LINKS.map((l) => (
        <li key={l.name}>
          <a href={l.href} target="_blank" rel="noopener noreferrer" aria-label={t.ui.socialAria(l.name)}>
            <img src={IMG(`icons/${l.icon}.webp`)} alt="" width={40} height={40} loading="lazy" decoding="async" />
          </a>
        </li>
      ))}
    </ul>
  );
}

/* ---------- Bo‘limlar ---------- */
type Controls = { lang: Lang; setLang: (l: Lang) => void; theme: Theme; toggleTheme: () => void };

function Header({ lang, setLang, theme, toggleTheme }: Controls) {
  const t = useT();
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [open]);

  return (
    <header className="header">
      <div className="container header__inner">
        <Brand />
        <nav className="header__nav" aria-label={t.ui.mainNav}>
          <ul>
            {NAV_IDS.map((id, i) => (
              <li key={id}>
                <a href={`#${id}`}>{t.nav[i]}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="header__tools">
          <LangSwitch lang={lang} onChange={setLang} />
          <ThemeToggle theme={theme} onToggle={toggleTheme} />
          <a href={PHONE_TEL} className="btn btn--yellow header__cta" aria-label={`${t.ui.callTo} ${PHONE_DISPLAY}`}>
            <PhoneIcon className="btn__icon" />
            <span className="header__cta-text">{t.ui.call}</span>
          </a>
        </div>
        <div className="header__mobile">
          <LangSwitch lang={lang} onChange={setLang} compact />
          <ThemeToggle theme={theme} onToggle={toggleTheme} />
          <a href={PHONE_TEL} className="icon-btn icon-btn--blue" aria-label={`${t.ui.callTo} ${PHONE_DISPLAY}`}>
            <PhoneIcon />
          </a>
          <button
            ref={toggleRef}
            type="button"
            className="icon-btn"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.ui.menuClose : t.ui.menuOpen}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>
      <nav id="mobile-menu" className="mobile-menu" hidden={!open} aria-label={t.ui.mobileNav}>
        <ul className="container">
          {NAV_IDS.map((id, i) => (
            <li key={id}>
              <a href={`#${id}`} onClick={() => setOpen(false)}>
                {t.nav[i]}
                <ArrowRightIcon />
              </a>
            </li>
          ))}
          <li>
            <a href={PHONE_TEL} className="btn btn--yellow btn--block" onClick={() => setOpen(false)}>
              <PhoneIcon className="btn__icon" />
              {t.ui.call} · {PHONE_DISPLAY}
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}

function Hero() {
  const { hero } = useT();
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__media">
        <img
          src={IMG('hero-clim-master.webp')}
          alt={hero.imgAlt}
          width={1672}
          height={941}
          fetchPriority="high"
          decoding="async"
        />
      </div>
      <div className="container hero__inner">
        <div className="hero__content">
          <h1 id="hero-title">
            {hero.titleStart}
            <span className="accent">{hero.titleAccent}</span>
            {hero.titleEnd}
          </h1>
          <p className="hero__lead">{hero.lead}</p>
          <div className="hero__actions">
            <a href={PHONE_TEL} className="btn btn--yellow btn--lg">
              <PhoneIcon className="btn__icon" />
              {hero.cta}
            </a>
            <a href="#xizmatlar" className="link-arrow">
              {hero.seeServices}
              <ArrowRightIcon />
            </a>
          </div>
        </div>
        <a href={PHONE_TEL} className="hero__phone-card">
          <span className="hero__phone-icon">
            <Icon3D name="phone" size={40} />
          </span>
          <span>
            <span className="hero__phone-label">{hero.phoneLabel}</span>
            <span className="hero__phone-number">{PHONE_DISPLAY}</span>
          </span>
        </a>
      </div>
    </section>
  );
}

function Services({ highlighted }: { highlighted: string | null }) {
  const { services } = useT();
  return (
    <section id="xizmatlar" className="section services" aria-labelledby="xizmatlar-title">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">{services.eyebrow}</p>
          <h2 id="xizmatlar-title">{services.title}</h2>
        </div>
        <ul className="services__grid">
          {SERVICES.map(({ id, icon, image }, i) => {
            const [title, text, alt] = services.items[i];
            return (
              <li
                key={id}
                id={id}
                tabIndex={-1}
                className={`service-card${highlighted === id ? ' is-highlighted' : ''}`}
              >
                <div className="service-card__body">
                  <span className="icon-tile">
                    <Icon3D name={icon} size={40} />
                  </span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <a href={PHONE_TEL} className="service-card__link" aria-label={services.consultAria(title)}>
                    {services.consult}
                    <ArrowUpRightIcon />
                  </a>
                </div>
                <div className="service-card__media">
                  <img src={IMG(image)} alt={alt} width={1254} height={1254} loading="lazy" decoding="async" />
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function About() {
  const { about, ui } = useT();
  return (
    <section id="biz-haqimizda" className="about" aria-labelledby="about-title">
      <div className="container about__grid">
        <div className="about__portrait">
          <div className="about__frame">
            <img
              src={IMG('about-specialist.webp')}
              alt={about.imgAlt}
              width={1150}
              height={1280}
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
        <div className="about__text">
          <p className="eyebrow">{about.eyebrow}</p>
          <h2 id="about-title">{about.title}</h2>
          <p>{about.text}</p>
          <a href={PHONE_TEL} className="btn btn--yellow">
            <PhoneIcon className="btn__icon" />
            {ui.call}
          </a>
        </div>
        <ul className="about__panel" aria-label={ui.directions}>
          {about.rows.map(([title, text], i) => (
            <li key={title}>
              <span className="icon-tile">
                <Icon3D name={ABOUT_ICONS[i]} size={40} />
              </span>
              <span>
                <strong>{title}</strong>
                <span>{text}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Process() {
  const { process } = useT();
  return (
    <section id="jarayon" className="section process" aria-labelledby="jarayon-title">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">{process.eyebrow}</p>
          <h2 id="jarayon-title">{process.title}</h2>
        </div>
        <ol className="process__list">
          {process.steps.map(([title, text], i) => (
            <li key={title} className="step">
              <span className="icon-tile icon-tile--lg">
                <Icon3D name={STEP_ICONS[i]} size={52} />
              </span>
              <div>
                <span className="step__num">{String(i + 1).padStart(2, '0')}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
              {i < process.steps.length - 1 && <ArrowRightIcon className="step__arrow" />}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Banner() {
  const { banner } = useT();
  return (
    <section className="banner" aria-labelledby="banner-title">
      <div className="banner__media">
        <img src={IMG('banner-ventilation.webp')} alt="" width={2172} height={724} loading="lazy" decoding="async" />
      </div>
      <div className="container banner__inner">
        <div className="banner__glass">
          <h2 id="banner-title">
            {banner.titleStart} <span className="accent-light">{banner.titleAccent}</span>
          </h2>
          <p>{banner.text}</p>
          <ul className="banner__list">
            {banner.items.map((label, i) => (
              <li key={label}>
                <span className="icon-tile icon-tile--dark">
                  <Icon3D name={BENEFIT_ICONS[i]} size={36} />
                </span>
                <span>{label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Faq() {
  const { faq } = useT();
  return (
    <section id="savollar" className="section faq" aria-labelledby="savollar-title">
      <div className="container">
        <div className="faq__box">
          <div className="faq__media">
            <img src={IMG('faq-tools.webp')} alt="" width={1254} height={1254} loading="lazy" decoding="async" />
          </div>
          <div className="faq__head">
            <p className="eyebrow">{faq.eyebrow}</p>
            <h2 id="savollar-title">{faq.title}</h2>
          </div>
          <div className="faq__list">
            {faq.items.map(([q, a]) => (
              <details key={q} className="faq__item">
                <summary>
                  <span>{q}</span>
                  <PlusIcon className="faq__icon" />
                </summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Problems({ onPick }: { onPick: (id: string) => void }) {
  const { problems, services } = useT();
  const handle = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    onPick(id);
  };
  return (
    <section className="section problems" aria-labelledby="problems-title">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">{problems.eyebrow}</p>
          <h2 id="problems-title">{problems.title}</h2>
        </div>
        <ul className="problems__grid">
          {PROBLEMS.map(({ service, icon }, i) => {
            const target = SERVICES[service].id;
            return (
              <li key={target}>
                <a href={`#${target}`} className="problem-card" onClick={(e) => handle(e, target)}>
                  <span className="icon-tile">
                    <Icon3D name={icon} size={40} />
                  </span>
                  <span className="problem-card__text">“{problems.items[i]}”</span>
                  <span className="problem-card__target">
                    {services.items[service][0]}
                    <ArrowRightIcon />
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function Contact() {
  const { cta, ui } = useT();
  return (
    <section id="aloqa" className="cta" aria-labelledby="aloqa-title">
      <div className="container cta__inner">
        <div>
          <h2 id="aloqa-title">{cta.title}</h2>
          <p>{cta.text}</p>
        </div>
        <div className="cta__actions">
          <a href={PHONE_TEL} className="btn btn--yellow btn--lg">
            <PhoneIcon className="btn__icon" />
            {ui.call}
          </a>
          <a href={PHONE_TEL} className="cta__number">
            {PHONE_DISPLAY}
          </a>
          <Social className="social--cta" />
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const t = useT();
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <Brand variant="light" />
          <p>{t.footer.tagline}</p>
          <Social className="social--footer" />
        </div>
        <nav aria-label={t.ui.footerNav}>
          <ul className="footer__nav">
            {NAV_IDS.map((id, i) => (
              <li key={id}>
                <a href={`#${id}`}>{t.nav[i]}</a>
              </li>
            ))}
          </ul>
        </nav>
        <a href={PHONE_TEL} className="footer__phone">
          <PhoneIcon />
          {PHONE_DISPLAY}
        </a>
      </div>
      <div className="container footer__bottom">© {new Date().getFullYear()} Clim Master</div>
    </footer>
  );
}

function SupportButton() {
  const { ui } = useT();
  return (
    <a href={SUPPORT_URL} target="_blank" rel="noopener noreferrer" className="support-fab" aria-label={ui.supportAria}>
      <span className="support-fab__icon">
        <img src={IMG('icons/telegram.webp')} alt="" width={44} height={44} decoding="async" />
      </span>
      <span className="support-fab__text">
        <strong>{ui.supportTitle}</strong>
        <span>{ui.supportText}</span>
      </span>
    </a>
  );
}

export default function App() {
  const [lang, setLangState] = useState<Lang>(initialLang);
  const [theme, setTheme] = useState<Theme>(initialTheme);
  const [highlighted, setHighlighted] = useState<string | null>(null);
  const timer = useRef<number | undefined>(undefined);
  const t = DICTS[lang];

  useEffect(() => {
    const html = document.documentElement;
    html.lang = LANGS.find((l) => l.code === lang)!.htmlLang;
    document.title = t.meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.meta.description);
  }, [lang, t]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', theme === 'dark' ? '#071a30' : '#075BC8');
  }, [theme]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    store.set('cm-lang', l);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((cur) => {
      const next = cur === 'dark' ? 'light' : 'dark';
      store.set('cm-theme', next);
      return next;
    });
  }, []);

  const pickService = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'center' });
    el.focus({ preventScroll: true });
    history.replaceState(null, '', `#${id}`);
    window.clearTimeout(timer.current);
    setHighlighted(null);
    requestAnimationFrame(() => setHighlighted(id));
    timer.current = window.setTimeout(() => setHighlighted(null), 2600);
  }, []);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  return (
    <I18nContext.Provider value={t}>
      <a href="#main" className="skip-link">
        {t.ui.skip}
      </a>
      <span id="top" />
      <Header lang={lang} setLang={setLang} theme={theme} toggleTheme={toggleTheme} />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Services highlighted={highlighted} />
        <About />
        <Process />
        <Banner />
        <Faq />
        <Problems onPick={pickService} />
        <Contact />
      </main>
      <Footer />
      <SupportButton />
    </I18nContext.Provider>
  );
}
