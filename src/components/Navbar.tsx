import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from 'framer-motion';
import { sectionMeta, viewerProfiles, type ProfileId, type SectionId } from '../data/portfolio';
import { useSmoothScroll } from '../hooks/smoothScroll';
import { SeriesMark } from './Poster';
import { ProfileAvatar } from './ProfileSelector';
import { EASE } from './fx';

type PortfolioThemeId = 'default' | 'light' | 'pikachu' | 'electric';

const PORTFOLIO_THEMES: {
  id: PortfolioThemeId;
  name: string;
  subtitle: string;
  swatchBg: string;
  swatchAccent: string;
  swatchDot?: string;
}[] = [
  {
    id: 'default',
    name: 'Midnight Lime',
    subtitle: 'Signature dark theme',
    swatchBg: '#07070a',
    swatchAccent: '#b9ff4a',
  },
  {
    id: 'light',
    name: 'Light Mode',
    subtitle: 'Editorial daylight paper',
    swatchBg: '#f6f5ef',
    swatchAccent: '#16a34a',
  },
  {
    id: 'pikachu',
    name: 'Pikachu Gold',
    subtitle: 'Thunderbolt yellow & spark',
    swatchBg: '#0c0903',
    swatchAccent: '#ffd60a',
    swatchDot: '#ef4444',
  },
  {
    id: 'electric',
    name: 'Electric Amber',
    subtitle: 'Warm cinema gold',
    swatchBg: '#090804',
    swatchAccent: '#f5bd45',
  },
];

function readStoredTheme(): PortfolioThemeId {
  try {
    const v = window.localStorage.getItem('kartikay-color-theme');
    if (v === 'light' || v === 'pikachu' || v === 'electric' || v === 'default') return v;
    return 'default';
  } catch {
    return 'default';
  }
}

function ThemeGlyph({ theme }: { theme: PortfolioThemeId }) {
  if (theme === 'light') {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <circle cx="12" cy="12" r="4.2" />
        <path d="M12 2.5v2.3M12 19.2v2.3M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2.5 12h2.3M19.2 12h2.3M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6" />
      </svg>
    );
  }
  if (theme === 'pikachu' || theme === 'electric') {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill={theme === 'pikachu' ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="m13.2 2.8-8 10.1h6.1l-.7 8.3 8.2-10.6h-6.2l.6-7.8Z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M20.4 14.8A8.5 8.5 0 0 1 9.2 3.6a8.5 8.5 0 1 0 11.2 11.2Z" />
    </svg>
  );
}

export default function Navbar({
  order,
  profileId,
  onSwitch,
  onOpenModes,
}: {
  order: SectionId[];
  profileId: ProfileId;
  onSwitch: (id: ProfileId) => void;
  onOpenModes: () => void;
}) {
  const { scrollY, scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 180, damping: 32, restDelta: 0.001 });
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menu, setMenu] = useState(false);
  const [themeMenu, setThemeMenu] = useState(false);
  const [mobileNav, setMobileNav] = useState(false);
  const [active, setActive] = useState<string>('top');
  const { scrollTo } = useSmoothScroll();
  const menuRef = useRef<HTMLDivElement>(null);
  const themeMenuRef = useRef<HTMLDivElement>(null);
  const [theme, setTheme] = useState<PortfolioThemeId>(readStoredTheme);

  // Apply themes synchronously before paint so both Full Portfolio and Swarm Mode snapshot the active theme cleanly
  useLayoutEffect(() => {
    const root = document.documentElement;
    root.classList.remove('theme-light', 'theme-pikachu', 'theme-electric');
    if (theme === 'light') root.classList.add('theme-light');
    else if (theme === 'pikachu') root.classList.add('theme-pikachu');
    else if (theme === 'electric') root.classList.add('theme-electric');

    // Sync mobile Safari/Chrome browser chrome color seamlessly with active theme
    const metaTheme = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.content =
        theme === 'light' ? '#f6f5ef' : theme === 'pikachu' ? '#090803' : theme === 'electric' ? '#080704' : '#07070a';
    }
    return () => {
      root.classList.remove('theme-light', 'theme-pikachu', 'theme-electric');
    };
  }, [theme]);

  useEffect(() => {
    const onExternalTheme = (e: Event) => {
      const detail = (e as CustomEvent<string>).detail;
      if (detail === 'default' || detail === 'light' || detail === 'pikachu' || detail === 'electric') {
        setTheme(detail);
      } else {
        setTheme(readStoredTheme());
      }
    };
    window.addEventListener('kartikay:theme-change', onExternalTheme);
    return () => window.removeEventListener('kartikay:theme-change', onExternalTheme);
  }, []);

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setSolid(y > 40);
    setHidden(y > 400 && y > prev && !menu && !themeMenu && !mobileNav);
  });

  useEffect(() => {
    const ids = ['top', ...order];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [order]);

  useEffect(() => {
    if (!menu && !themeMenu && !mobileNav) return;
    const close = (e: PointerEvent) => {
      const target = e.target as Node;
      if (menu && !menuRef.current?.contains(target)) setMenu(false);
      if (themeMenu && !themeMenuRef.current?.contains(target)) setThemeMenu(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenu(false);
        setThemeMenu(false);
        setMobileNav(false);
      }
    };
    window.addEventListener('pointerdown', close);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('pointerdown', close);
      window.removeEventListener('keydown', onKey);
    };
  }, [menu, themeMenu, mobileNav]);

  const go = (id: string) => {
    setMobileNav(false);
    scrollTo(`#${id}`, { offset: id === 'top' ? 0 : -64 });
  };

  const current = viewerProfiles.find((p) => p.id === profileId)!;
  const activeThemeMeta = PORTFOLIO_THEMES.find((t) => t.id === theme) ?? PORTFOLIO_THEMES[0];
  const isLight = theme === 'light';

  const selectTheme = (next: PortfolioThemeId) => {
    setTheme(next);
    try {
      window.localStorage.setItem('kartikay-color-theme', next);
    } catch {
      // Theme still switches for this visit if storage is unavailable.
    }
  };

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-[60]"
      animate={{ y: hidden ? '-100%' : '0%' }}
      transition={{ duration: 0.45, ease: EASE }}
    >
      <motion.div
        aria-hidden
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-accent/90"
        style={{ scaleX: smoothProgress }}
      />
      <div
        className={`gutter flex h-16 items-center gap-3 transition-[background,backdrop-filter,border-color] duration-500 md:h-[72px] ${
          solid || mobileNav
            ? isLight
              ? 'border-b border-black/[0.07] bg-ink/88 backdrop-blur-xl'
              : 'bg-ink/80 backdrop-blur-xl'
            : isLight
              ? 'bg-gradient-to-b from-white/85 to-transparent'
              : 'bg-gradient-to-b from-black/80 to-transparent'
        }`}
      >
        <button type="button" onClick={() => go('top')} className="shrink-0 text-[22px]" aria-label="Back to top">
          <SeriesMark />
        </button>
        <nav className="hidden min-w-0 flex-1 items-center justify-evenly lg:flex" aria-label="Sections">
          <NavLink label="Home" active={active === 'top'} onClick={() => go('top')} />
          {order.map((id) => (
            <NavLink key={id} label={sectionMeta[id].nav} active={active === id} onClick={() => go(id)} />
          ))}
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-2 sm:gap-3">
          <div className="relative" ref={themeMenuRef}>
            <button
              type="button"
              onClick={() => {
                setMenu(false);
                setThemeMenu((v) => !v);
              }}
              aria-haspopup="menu"
              aria-expanded={themeMenu}
              aria-label={`Theme: ${activeThemeMeta.name}. Choose theme`}
              title={`Theme: ${activeThemeMeta.name}`}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 text-accent transition hover:border-accent-2 hover:text-accent-2"
            >
              <ThemeGlyph theme={theme} />
            </button>

            <AnimatePresence>
              {themeMenu && (
                <motion.div
                  role="menu"
                  aria-label="Portfolio theme"
                  initial={{ opacity: 0, y: -8, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.97 }}
                  transition={{ duration: 0.22, ease: EASE }}
                  className={`absolute right-0 top-12 w-60 origin-top-right rounded-xl border p-2 shadow-2xl backdrop-blur-xl ${
                    isLight
                      ? 'border-black/10 bg-white/96 shadow-[0_24px_60px_rgba(15,23,42,0.16)]'
                      : 'border-white/10 bg-ink-2/95'
                  }`}
                >
                  <p className="px-3 pb-2 pt-1 text-[10px] font-semibold tracking-[0.24em] text-smoke">THEME MODE</p>
                  {PORTFOLIO_THEMES.map((t) => {
                    const selected = t.id === theme;
                    return (
                      <button
                        key={t.id}
                        role="menuitemradio"
                        aria-checked={selected}
                        type="button"
                        onClick={() => {
                          selectTheme(t.id);
                          setThemeMenu(false);
                        }}
                        className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left transition ${
                          selected
                            ? isLight
                              ? 'bg-black/[0.06]'
                              : 'bg-white/[0.07]'
                            : isLight
                              ? 'hover:bg-black/[0.04]'
                              : 'hover:bg-white/5'
                        }`}
                      >
                        <span
                          className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border"
                          style={{
                            background: t.swatchBg,
                            borderColor: selected ? t.swatchAccent : 'rgba(128,128,128,0.28)',
                          }}
                        >
                          <span
                            className="h-3.5 w-3.5 rounded-full"
                            style={{ background: t.swatchAccent, boxShadow: `0 0 10px ${t.swatchAccent}88` }}
                          />
                          {t.swatchDot && (
                            <span
                              className="absolute bottom-1 right-1 h-1.5 w-1.5 rounded-full"
                              style={{ background: t.swatchDot }}
                            />
                          )}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="flex items-center justify-between gap-2 text-sm font-medium text-bone">
                            <span>{t.name}</span>
                            {selected && <span className="text-xs text-accent">✓</span>}
                          </span>
                          <span className="block text-[11px] text-smoke">{t.subtitle}</span>
                        </span>
                      </button>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button
            type="button"
            onClick={onOpenModes}
            title="Return to mode selector"
            className="hidden rounded-full border border-white/15 px-3.5 py-1.5 text-xs font-semibold tracking-[0.14em] text-bone transition hover:border-accent-2 hover:text-accent-2 sm:inline-flex sm:items-center sm:gap-1.5"
          >
            <span aria-hidden className="text-accent">⇄</span> MODES
          </button>
          <button
            type="button"
            onClick={() => go('contact')}
            className="hidden rounded-full border border-white/15 px-4 py-1.5 text-xs font-semibold tracking-[0.14em] text-bone transition hover:border-accent-2 hover:text-accent-2 sm:block"
          >
            LET&apos;S BUILD
          </button>
          <div className="relative" ref={menuRef}>
            <button
              type="button"
              onClick={() => {
                setThemeMenu(false);
                setMenu((m) => !m);
              }}
              aria-haspopup="menu"
              aria-expanded={menu}
              aria-label={`Viewing as ${current.name}. Switch profile`}
              className="flex items-center gap-2 rounded-md p-1"
            >
              <ProfileAvatar id={profileId} size="sm" />
              <motion.span animate={{ rotate: menu ? 180 : 0 }} className="text-[10px] text-mist">
                ▼
              </motion.span>
            </button>
            <AnimatePresence>
              {menu && (
                <motion.div
                  role="menu"
                  initial={{ opacity: 0, y: -8, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.97 }}
                  transition={{ duration: 0.25, ease: EASE }}
                  className={`absolute right-0 top-12 w-60 origin-top-right rounded-xl border p-2 shadow-2xl backdrop-blur-xl ${
                    isLight
                      ? 'border-black/10 bg-white/96 shadow-[0_24px_60px_rgba(15,23,42,0.16)]'
                      : 'border-white/10 bg-ink-2/95'
                  }`}
                >
                  <p className="px-3 pb-2 pt-1 text-[10px] font-semibold tracking-[0.24em] text-smoke">PORTFOLIO VIEWS</p>
                  {viewerProfiles.map((p) => (
                    <button
                      key={p.id}
                      role="menuitem"
                      type="button"
                      onClick={() => {
                        onSwitch(p.id);
                        setMenu(false);
                      }}
                      className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left transition ${
                        p.id === profileId
                          ? isLight
                            ? 'bg-black/[0.06]'
                            : 'bg-white/[0.06]'
                          : isLight
                            ? 'hover:bg-black/[0.04]'
                            : 'hover:bg-white/5'
                      }`}
                    >
                      <ProfileAvatar id={p.id} size="sm" />
                      <span>
                        <span className="block text-sm text-bone">{p.name}</span>
                        <span className="block text-[11px] text-smoke">{p.blurb}</span>
                      </span>
                    </button>
                  ))}
                  <div className={`my-1.5 border-t ${isLight ? 'border-black/10' : 'border-white/10'}`} />
                  <button
                    role="menuitem"
                    type="button"
                    onClick={() => {
                      setMenu(false);
                      onOpenModes();
                    }}
                    className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left transition ${
                      isLight ? 'hover:bg-black/[0.04]' : 'hover:bg-white/5'
                    }`}
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-white/15 bg-white/5 text-sm text-accent">
                      ⇄
                    </span>
                    <span>
                      <span className="block text-sm font-medium text-bone">Switch Mode</span>
                      <span className="block text-[11px] text-smoke">Full · Swarm · River View</span>
                    </span>
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <button
            type="button"
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden"
            aria-label={mobileNav ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileNav}
            onClick={() => setMobileNav((v) => !v)}
          >
            <motion.span className="block h-0.5 w-5 bg-bone" animate={{ rotate: mobileNav ? 45 : 0, y: mobileNav ? 4 : 0 }} />
            <motion.span className="block h-0.5 w-5 bg-bone" animate={{ rotate: mobileNav ? -45 : 0, y: mobileNav ? -4 : 0 }} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileNav && (
          <motion.nav
            aria-label="Sections"
            className={`gutter border-b pb-6 pt-2 backdrop-blur-xl lg:hidden ${
              isLight ? 'border-black/10 bg-ink/96' : 'border-white/5 bg-ink/95'
            }`}
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            {[{ id: 'top', label: 'Home' }, ...order.map((id) => ({ id, label: sectionMeta[id].nav })), { id: 'contact', label: "Let's Build" }].map((l, i) => (
              <motion.button
                key={l.id}
                type="button"
                onClick={() => go(l.id)}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.05 * i }}
                className={`block w-full py-3 text-left font-display text-3xl tracking-wide ${active === l.id ? 'text-accent-2' : 'text-bone'}`}
              >
                {l.label}
              </motion.button>
            ))}

            <div className={`mt-3 border-t pt-4 ${isLight ? 'border-black/10' : 'border-white/10'}`}>
              <p className="mb-2.5 text-[10px] font-semibold tracking-[0.24em] text-smoke">THEME MODE</p>
              <div className="flex flex-wrap gap-2">
                {PORTFOLIO_THEMES.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => selectTheme(t.id)}
                    className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                      t.id === theme
                        ? 'border-accent bg-accent/15 text-bone'
                        : isLight
                          ? 'border-black/15 text-mist'
                          : 'border-white/15 text-mist'
                    }`}
                  >
                    <span className="h-2.5 w-2.5 rounded-full" style={{ background: t.swatchAccent }} />
                    <span>{t.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <motion.button
              type="button"
              onClick={() => {
                setMobileNav(false);
                onOpenModes();
              }}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.45 }}
              className={`mt-3 block w-full border-t pt-4 text-left font-display text-3xl tracking-wide text-accent ${
                isLight ? 'border-black/10' : 'border-white/10'
              }`}
            >
              ⇄ Switch Mode
            </motion.button>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

function NavLink({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className={`relative shrink-0 whitespace-nowrap text-[13px] font-medium transition ${active ? 'text-bone' : 'text-mist hover:text-bone'}`}>
      {label}
      {active && <motion.span layoutId="nav-dot" className="absolute -bottom-2 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-accent" />}
    </button>
  );
}
