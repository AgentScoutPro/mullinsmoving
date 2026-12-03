import React, { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { Reviews } from "./Reviews";
import { QuoteForm } from "./QuoteForm";
import {
  badges, cityGroups, crew, faqs, finale, hero, journal, journey, movingGuidePdf, nap, navCities,
  proof, protection, quoteLink, resources, reviewsLinks, services, servicesSection, social, tagline,
  turningPoint, u, valley, whyMullins, reviewsSection, specialtyPhotos, crewPortraits, givingBack,
} from "./content";

/* ---------- Small pieces ---------- */

const icons: Record<string, ReactNode> = {
  people: <><circle cx="9" cy="8" r="3" /><circle cx="17" cy="9" r="2.4" /><path d="M3.5 19c.6-3.3 2.8-5 5.5-5s4.9 1.7 5.5 5M14.5 14.6c.8-.4 1.6-.6 2.5-.6 2.2 0 3.8 1.4 4.3 4" /></>,
  heart: <path d="M12 20s-7.5-4.4-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10C19.5 15.6 12 20 12 20Z" />,
  shield: <><path d="M12 3 4.5 6v5.5c0 4.6 3.2 8 7.5 9.5 4.3-1.5 7.5-4.9 7.5-9.5V6L12 3Z" /><path d="m8.8 12 2.2 2.2 4.3-4.4" /></>,
  box: <><path d="M3.5 7.5 12 3l8.5 4.5v9L12 21l-8.5-4.5v-9Z" /><path d="M3.5 7.5 12 12l8.5-4.5M12 12v9" /></>,
  chat: <><path d="M4 5h16v11H9l-5 4V5Z" /><path d="M8 9.5h8M8 12.5h5" /></>,
  phone: <path d="M6.6 3.5h3l1.5 4-2 1.3a11 11 0 0 0 6.1 6.1l1.3-2 4 1.5v3c0 1-.8 1.8-1.8 1.8C10.2 19.2 4.8 13.8 4.8 5.3c0-1 .8-1.8 1.8-1.8Z" />,
  home: <><path d="M3.5 11 12 4l8.5 7" /><path d="M5.5 9.5V20h13V9.5M10 20v-5h4v5" /></>,
  gem: <><path d="M7 4h10l4 5-9 11L3 9l4-5Z" /><path d="M3 9h18M9.5 4 12 9l2.5-5M12 9v11" /></>,
  building: <><path d="M5 20.5V4h10v16.5M15 9h4v11.5M3 20.5h18" /><path d="M8 7.5h1M11 7.5h1M8 11h1M11 11h1M8 14.5h1M11 14.5h1" /></>,
  medal: <><circle cx="12" cy="15" r="5" /><path d="m8.5 3 3.5 7 3.5-7M12 13v4" /></>,
  pin: <><path d="M12 21s-6.5-6.2-6.5-11.2a6.5 6.5 0 0 1 13 0C18.5 14.8 12 21 12 21Z" /><circle cx="12" cy="9.8" r="2.3" /></>,
  truck: <><path d="M2.5 6.5h11v9h-11zM13.5 9.5h4l3 3v3h-7" /><circle cx="6.5" cy="17" r="1.8" /><circle cx="17" cy="17" r="1.8" /></>,
};

function Icon({ name, size = 24 }: { name: string; size?: number }) {
  return (
    <svg className="icon" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {icons[name]}
    </svg>
  );
}

function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return <a className="text-link" href={u(href)}>{children} <span aria-hidden="true">→</span></a>;
}

/** The ethos line that drives each section, written as a plain sentence, not a label. */
function Ethos({ value, line }: { value: string; line: string }) {
  return (
    <p className="ethos">
      <span className="ethos-mark" aria-hidden="true"><Icon name="heart" size={18} /></span>
      <span><strong>{value}.</strong> {line}</span>
    </p>
  );
}

function Section({ id, tone = "night", className = "", children }: { id?: string; tone?: "night" | "deep" | "purple"; className?: string; children: ReactNode }) {
  return (
    <section id={id} className={`section tone-${tone} ${className}`} data-reveal>
      <span className="gold-line" aria-hidden="true" />
      <div className="wrap">{children}</div>
    </section>
  );
}

/** Stagger index for card entrance animations. */
const st = (i: number) => ({ "--i": i } as CSSProperties);

/* ---------- Header ---------- */

function Dropdown({ label, href, items, wide }: { label: string; href: string; items: { label: string; href: string }[]; wide?: boolean }) {
  return (
    <li className="nav-item has-menu">
      <a href={u(href)} className="nav-link">{label}<span className="caret" aria-hidden="true" /></a>
      <ul className={`menu ${wide ? "menu-wide" : ""}`}>
        {items.map((i) => <li key={i.label}><a href={u(i.href)}>{i.label}</a></li>)}
      </ul>
    </li>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""} ${open ? "is-open" : ""}`}>
      <div className="header-inner">
        <a className="logo" href="/" aria-label="Mullins Moving home">
          <img src="/brand/mullins-logo-white.png" alt="Mullins Moving" width="472" height="239" />
        </a>
        <nav aria-label="Main" className="main-nav" id="main-nav">
          <ul>
            <Dropdown label="Services" href="/services" items={services} />
            <Dropdown label="Service Areas" href="/service-areas" items={[...navCities, { label: "All service areas", href: "/service-areas" }]} wide />
            <Dropdown label="Reviews" href="/reviews-stories" items={reviewsLinks} />
            <li className="nav-item"><a className="nav-link" href={u("/about")}>About</a></li>
            <Dropdown label="Resources" href="/moving-resources" items={[...resources, { label: "Free Moving Guide (PDF)", href: movingGuidePdf }]} />
          </ul>
          <div className="nav-mobile-cta">
            <a className="btn btn-gold" href={quoteLink}>Request a Quote</a>
            <a className="btn btn-outline" href={nap.phoneLink}>Call {nap.phoneLabel}</a>
          </div>
        </nav>
        <div className="header-actions">
          <a className="header-phone" href={nap.phoneLink}><Icon name="phone" size={18} />{nap.phoneLabel}</a>
          <a className="btn btn-gold btn-sm" href={quoteLink}>Request a Quote</a>
          <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen(!open)}>
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <span className="bars" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}

/* ---------- Sections ---------- */

/** Hero quick-start: fills the from/to fields of the on-page quote form and jumps to it. */
function HeroQuickQuote() {
  function start(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const form = document.querySelector<HTMLFormElement>("#quote form");
    if (form) {
      (form.elements.namedItem("from") as HTMLInputElement).value = String(data.get("from") || "");
      (form.elements.namedItem("to") as HTMLInputElement).value = String(data.get("to") || "");
    }
    document.getElementById("quote")?.scrollIntoView({ behavior: "smooth" });
    window.setTimeout(() => (form?.elements.namedItem("name") as HTMLInputElement | null)?.focus({ preventScroll: true }), 700);
  }
  return (
    <form className="quick-quote" action="#quote" onSubmit={start} aria-label="Start your moving quote">
      <label><span className="sr-only">Moving from</span><input name="from" placeholder="Moving from (city or ZIP)" autoComplete="postal-code" /></label>
      <label><span className="sr-only">Moving to</span><input name="to" placeholder="Moving to (city or ZIP)" /></label>
      <button className="btn btn-gold" type="submit">Get My Free Quote</button>
    </form>
  );
}

/**
 * Scroll-scrubbed hero video (real Mullins footage).
 * Desktop: the hero pins and the clip advances with scroll. Phones: a muted loop.
 * Reduced motion / Save-Data: the poster frame only. Text is always in the HTML.
 */
function useHeroVideo(heroRef: React.RefObject<HTMLElement | null>, videoRef: React.RefObject<HTMLVideoElement | null>) {
  const [mode, setMode] = useState<"poster" | "scrub" | "loop">("poster");
  const [src, setSrc] = useState("");

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (reduced || saveData) return;
    const desktop = window.matchMedia("(min-width: 960px) and (min-height: 680px)").matches;
    setMode(desktop ? "scrub" : "loop");
    setSrc(desktop ? "/videos/mullins-hero-loading-1280.mp4" : "/videos/mullins-hero-loading-854.mp4");
  }, []);

  useEffect(() => {
    if (mode !== "scrub") return;
    const hero = heroRef.current, video = videoRef.current;
    if (!hero || !video) return;
    let frame = 0;
    const seek = () => {
      frame = 0;
      if (!Number.isFinite(video.duration) || video.seeking) return;
      const box = hero.getBoundingClientRect();
      const travel = Math.max(1, box.height - window.innerHeight);
      const progress = Math.min(1, Math.max(0, -box.top / travel));
      const t = progress * (video.duration - 0.05);
      if (Math.abs(video.currentTime - t) > 1 / 30) video.currentTime = t;
      hero.style.setProperty("--hero-progress", progress.toFixed(3));
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(seek); };
    video.addEventListener("loadedmetadata", seek);
    video.addEventListener("seeked", seek);
    window.addEventListener("scroll", onScroll, { passive: true });
    seek();
    return () => {
      window.removeEventListener("scroll", onScroll);
      video.removeEventListener("loadedmetadata", seek);
      video.removeEventListener("seeked", seek);
      cancelAnimationFrame(frame);
    };
  }, [mode, heroRef, videoRef]);

  return { mode, src };
}

function Hero() {
  const heroRef = React.useRef<HTMLElement>(null);
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);
  const { mode, src } = useHeroVideo(heroRef, videoRef);

  return (
    <section ref={heroRef} className={`hero hero-${mode}`} aria-labelledby="hero-title">
      <div className="hero-stage">
        <div className="hero-media">
          <img className="hero-poster" src="/images/mullins-hero-loading-poster-1280.webp"
            srcSet="/images/mullins-hero-loading-poster-854.webp 854w, /images/mullins-hero-loading-poster-1280.webp 1280w"
            sizes="100vw" width="1280" height="720" fetchPriority="high"
            alt="Mullins mover wheeling boxes on a hand truck toward the ramp of the Mullins Moving truck outside an Arizona home" />
          {src && (
            <video ref={videoRef} className="hero-video" data-ready={ready} src={src} muted playsInline
              preload="auto" autoPlay={mode === "loop"} loop={mode === "loop"} aria-hidden="true"
              onLoadedData={() => setReady(true)} onError={() => setReady(false)} />
          )}
        </div>
        <div className="hero-shade" aria-hidden="true" />
        <div className="wrap hero-inner">
          <h1 id="hero-title">
            <span className="h1-main">{hero.h1Main}</span>
            <span className="h1-sub">{hero.h1Sub}</span>
          </h1>
          <p className="hero-promise">{hero.promise}</p>
          <p className="hero-tagline">Top-Tier Moving. Driven with <span className="nowrap">Heart.<sup>™</sup><span className="hero-heart" aria-hidden="true"><Icon name="heart" size={26} /></span></span></p>
          <p className="lede">{hero.lede}</p>
          <HeroQuickQuote />
          <div className="hero-sub-actions">
            <a className="hero-call" href={nap.phoneLink}><Icon name="phone" size={20} /> Call {nap.phoneLabel}</a>
            <a className="hero-reviews" href={hero.reviews.href} rel="noopener" target="_blank">
              <span className="stars" aria-hidden="true">★★★★★</span> {hero.reviews.label}
            </a>
          </div>
          <ul className="trust" aria-label="Why clients trust Mullins Moving">
            {hero.trust.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}

function TurningPoint() {
  return (
    <Section id="story">
      <div className="split split-intro">
        <h2>{turningPoint.title}</h2>
        <div>
          <p className="body-lg">{turningPoint.body}</p>
          <Ethos value={turningPoint.value} line={turningPoint.standard} />
        </div>
      </div>
      <ul className="moments cards">
        {turningPoint.moments.map((m, i) => (
          <li key={m.title} style={st(i)}>
            <a className="card card-link" href={u(m.href)}>
              <span className="icon-ring"><Icon name={m.icon} /></span>
              <h3>{m.title}</h3>
              <p>{m.text}</p>
              <span className="moment-go" aria-hidden="true">→</span>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/** Full-width photo band: the photo spans the section, copy sits on a dark gradient, cards overlap the bottom. */
function Band({ id, img, alt, srcSet, side = "left", focus = "50% 30%", tone = "deep", copy, children }: {
  id?: string; img: string; alt: string; srcSet: string; side?: "left" | "right"; focus?: string;
  tone?: "deep" | "night"; copy: ReactNode; children?: ReactNode;
}) {
  return (
    <section id={id} className={`section band-section band-${side} band-tone-${tone}`} data-reveal>
      <div className="band">
        <div className="band-media">
          <img data-parallax="0.18" src={img} srcSet={srcSet} sizes="100vw" loading="lazy" decoding="async" alt={alt}
            style={{ objectPosition: focus }} />
        </div>
        <div className="band-shade" aria-hidden="true" />
        <span className="gold-line" aria-hidden="true" />
        <div className="wrap band-inner"><div className="band-copy">{copy}</div></div>
      </div>
      {children && <div className="wrap band-below">{children}</div>}
    </section>
  );
}

function WhyMullins() {
  return (
    <Band img="/images/mullins-crew-1450.webp" srcSet="/images/mullins-crew-800.webp 800w, /images/mullins-crew-1450.webp 1450w"
      alt="The Mullins Moving crew in branded shirts celebrating with a happy client after her move" focus="60% 12%"
      copy={<>
        <h2>{whyMullins.title}</h2>
        <p className="body-lg">{whyMullins.body}</p>
        <Ethos value={whyMullins.value} line={whyMullins.standard} />
        <a className="btn btn-gold" href={quoteLink}>{whyMullins.cta.label}</a>
      </>}>
      <div className="pillars cards">
        {whyMullins.pillars.map((p, i) => (
          <article key={p.title} className="card" style={st(i)}>
            <span className="icon-ring"><Icon name={p.icon} /></span>
            <h3>{p.title}</h3>
            <dl>{p.items.map((it) => <div key={it.name}><dt>{it.name}</dt><dd>{it.text}</dd></div>)}</dl>
          </article>
        ))}
      </div>
    </Band>
  );
}

function Protection() {
  return (
    <Band tone="night" side="right" img="/images/mullins-packing-1000.webp"
      srcSet="/images/mullins-packing-600.webp 600w, /images/mullins-packing-1000.webp 1000w"
      alt="Mullins mover loading blanket-wrapped and shrink-wrapped furniture into an organized moving truck" focus="50% 38%"
      copy={<>
        <h2>{protection.title}</h2>
        <p className="body-lg">{protection.body}</p>
        <Ethos value={protection.value} line={protection.standard} />
        <a className="btn btn-gold" href={quoteLink}>Request a Quote</a>
      </>}>
      <ul className="pillars cards">
        {protection.items.map((i, idx) => (
          <li key={i.title} className="card" style={st(idx)}>
            <span className="icon-ring"><Icon name={i.icon} /></span>
            <h3>{i.title}</h3>
            <p className="card-text">{i.text}</p>
            {i.link && <TextLink href={i.link.href}>{i.link.label}</TextLink>}
          </li>
        ))}
      </ul>
      <h3 className="strip-title">Specialty items we move every week</h3>
      <ul className="photo-strip cards">
        {specialtyPhotos.map((ph, i) => (
          <li key={ph.src} className="photo-card" style={st(i)}>
            <img src={ph.src} alt={ph.alt} loading="lazy" decoding="async" width="800" height="1067" />
            <span>{ph.caption}</span>
          </li>
        ))}
      </ul>
    </Band>
  );
}

function Journey() {
  return (
    <Section tone="deep" id="process">
      <div className="section-head">
        <h2>{journey.title}</h2>
        <p className="body-lg">{journey.body}</p>
      </div>
      <ol className="steps cards">
        {journey.steps.map((s, i) => (
          <li key={s.title} className="card" style={st(i)}>
            <span className="step-num">{i + 1}</span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </li>
        ))}
      </ol>
      <div className="section-foot">
        <Ethos value={journey.value} line={journey.standard} />
        <a className="btn btn-gold" href={quoteLink}>Start With a Free Quote</a>
      </div>
    </Section>
  );
}

function Crew() {
  return (
    <Band id="crew" tone="night" img="/images/mullins-driver-1400.webp"
      srcSet="/images/mullins-driver-800.webp 800w, /images/mullins-driver-1400.webp 1400w"
      alt="Smiling Mullins Moving driver in the cab of the purple Mullins truck in front of an Arizona home" focus="62% 35%"
      copy={<>
        <h2>{crew.title}</h2>
        <p className="body-lg">{crew.body}</p>
        <ol className="ladder" aria-label="The Mullins leadership path">
          {crew.ladder.map((r) => <li key={r}>{r}</li>)}
        </ol>
        <blockquote className="hire-question">
          <p>“{crew.question}”</p>
          <footer>The question behind every Mullins hire</footer>
        </blockquote>
        <TextLink href={crew.cta.href}>{crew.cta.label}</TextLink>
      </>}>
      <h3 className="strip-title">The faces you'll see on move day</h3>
      <ul className="photo-strip portraits cards">
        {crewPortraits.map((ph, i) => (
          <li key={ph.src} className="photo-card" style={st(i)}>
            <img src={ph.src} alt={ph.alt} loading="lazy" decoding="async" width="640" height="853" />
          </li>
        ))}
      </ul>
      <ul className="values cards">
        {crew.values.map((v, i) => (
          <li key={v.name} className="card" style={st(i)}><h3>{v.name}</h3><p>“{v.standard}”</p></li>
        ))}
      </ul>
      <Ethos value={crew.value} line={crew.standard} />
    </Band>
  );
}

function Services() {
  return (
    <Section tone="purple" id="services">
      <div className="section-head">
        <h2>{servicesSection.title}</h2>
        <p className="body-lg">{servicesSection.body}</p>
      </div>
      <ul className="services cards">
        {services.map((s, i) => (
          <li key={s.label} style={st(i)}>
            <a className="card card-link" href={u(s.href)}>
              <span className="icon-ring"><Icon name={s.icon} /></span>
              <h3>{s.label}</h3>
              <p>{s.blurb}</p>
              <span className="go" aria-hidden="true">→</span>
            </a>
          </li>
        ))}
      </ul>
      <div className="section-foot">
        <Ethos value={servicesSection.value} line={servicesSection.standard} />
        <TextLink href="/services">View all moving services</TextLink>
      </div>
    </Section>
  );
}

function Valley() {
  return (
    <Band id="service-areas" tone="night" img="/images/mullins-truck-side-1280.webp"
      srcSet="/images/mullins-truck-side-800.webp 800w, /images/mullins-truck-side-1280.webp 1280w"
      alt="The purple and gold Mullins Moving truck parked on a sunny East Valley street" focus="62% 55%"
      copy={<>
        <h2>{valley.title}</h2>
        <p className="body-lg">{valley.body}</p>
        <Ethos value={valley.value} line={valley.standard} />
        <div className="stack-links">
          <TextLink href={valley.cta.href}>{valley.cta.label}</TextLink>
          <TextLink href={valley.longDistance.href}>{valley.longDistance.label}</TextLink>
        </div>
      </>}>
      <div className="city-panel">
        <div className="city-groups">
          {cityGroups.map((g) => (
            <div key={g.title}>
              <h3>{g.title}</h3>
              <ul>{g.cities.map((c) => <li key={c.label}><a href={u(c.href)}>{c.label} movers</a></li>)}</ul>
            </div>
          ))}
        </div>
        <figure className="giving-back">
          <img src={givingBack.src} alt={givingBack.alt} loading="lazy" decoding="async" width="960" height="720" />
          <figcaption>{givingBack.caption}</figcaption>
        </figure>
      </div>
    </Band>
  );
}

function Proof() {
  return (
    <Section tone="deep" id="reviews">
      <div className="split split-intro">
        <div>
          <h2>{proof.title}</h2>
          <p className="body-lg">{proof.body}</p>
          <div className="actions">
            <a className="btn btn-gold" href={u("/reviews-stories")}>Read Reviews &amp; Stories</a>
            <a className="btn btn-outline" href={u("/client-reviews")}>Client Reviews</a>
          </div>
        </div>
        <div>
          <ul className="stats cards">
            {proof.stats.map((s, i) => <li key={s.label} className="card" style={st(i)}><strong>{s.value}</strong><span>{s.label}</span></li>)}
          </ul>
          <ul className="badges">
            {badges.map((b) => <li key={b.label}>{b.href ? <a href={b.href} rel="noopener" target="_blank">{b.label}</a> : b.label}</li>)}
          </ul>
        </div>
      </div>
      <Ethos value={proof.value} line={proof.standard} />
    </Section>
  );
}

function Faq() {
  return (
    <Section id="faq">
      <div className="split split-intro">
        <div>
          <h2>{faqs.title}</h2>
          <Ethos value={faqs.value} line={faqs.standard} />
          <TextLink href={faqs.cta.href}>{faqs.cta.label}</TextLink>
        </div>
        <div className="faq-list">
          {faqs.items.map((f) => (
            <details key={f.q}>
              <summary><h3>{f.q}</h3><span className="plus" aria-hidden="true" /></summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}

function Journal() {
  return (
    <Section tone="deep" id="journal">
      <div className="section-head row">
        <h2>{journal.title}</h2>
        <TextLink href={journal.cta.href}>{journal.cta.label}</TextLink>
      </div>
      <ul className="posts cards">
        {journal.posts.map((p, i) => (
          <li key={p.href} style={st(i)}>
            <a className="card card-link" href={u(p.href)}>
              <h3>{p.title}</h3>
              <span className="go">Read the guide →</span>
            </a>
          </li>
        ))}
      </ul>
      <Ethos value={journal.value} line={journal.standard} />
    </Section>
  );
}

function Finale() {
  return (
    <section className="finale" id="quote" aria-labelledby="finale-title" data-reveal>
      <div className="wrap finale-inner">
        <div className="finale-copy">
          <h2 id="finale-title">{finale.title}</h2>
          <p className="body-lg">{finale.body}</p>
          <figure className="finale-photo">
            <img src="/images/mullins-strong-guys-big-hearts-960.webp" loading="lazy" decoding="async" width="960" height="720"
              alt="Back of the Mullins Moving truck reading Strong Guys, Big Hearts with a crew member sitting on the liftgate" />
          </figure>
          <ul className="finale-contact">
            <li><Icon name="phone" /><span>Prefer to talk? <a href={nap.phoneLink}>{nap.phoneLabel}</a>, open 24/7</span></li>
            <li><Icon name="pin" /><span>{nap.street}, {nap.city}, {nap.region} {nap.zip}</span></li>
            <li><Icon name="shield" /><span>Licensed and insured · USDOT {nap.usdot} · MC {nap.mc}</span></li>
          </ul>
          <p className="finale-ethos">{finale.ethos}</p>
        </div>
        <QuoteForm />
      </div>
    </section>
  );
}

/* ---------- Footer ---------- */

function Footer() {
  const company = [
    { label: "About Mullins", href: "/about" }, { label: "All Services", href: "/services" },
    { label: "Residential Moving", href: "/residential-moving" }, { label: "All Cities We Serve", href: "/service-areas" },
    { label: "Client Reviews", href: "/client-reviews" }, { label: "Moving Resources", href: "/moving-resources" },
    { label: "FAQs", href: "/faq" },
  ];
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <a href="/" aria-label="Mullins Moving home"><img src="/brand/mullins-logo-white.png" alt="Mullins Moving" width="236" height="120" loading="lazy" /></a>
          <p className="footer-tagline">{tagline}</p>
          <p>We move people forward: families and businesses across Arizona, through some of the most important transitions of their lives.</p>
          <ul className="social">
            {social.map((s) => <li key={s.label}><a href={s.href} rel="noopener" target="_blank">{s.label}</a></li>)}
          </ul>
        </div>
        <div>
          <h2 className="footer-h">Contact</h2>
          <address>
            {nap.name}<br />{nap.street}<br />{nap.city}, {nap.region} {nap.zip}
          </address>
          <p><a href={nap.phoneLink}>{nap.phoneLabel}</a><br /><a href={`mailto:${nap.email}`}>{nap.email}</a></p>
          <p>{nap.hours}</p>
          <a className="btn btn-gold btn-sm" href={quoteLink}>Request a Quote</a>
        </div>
        <div>
          <h2 className="footer-h">Company</h2>
          <ul className="footer-links">
            {company.map((l) => <li key={l.label}><a href={u(l.href)}>{l.label}</a></li>)}
            <li><a href={u(movingGuidePdf)}>Free Moving Guide (PDF)</a></li>
          </ul>
        </div>
        <div>
          <h2 className="footer-h">Services</h2>
          <ul className="footer-links">
            {services.map((s) => <li key={s.label}><a href={u(s.href)}>{s.label}</a></li>)}
          </ul>
        </div>
        <div className="footer-cities">
          <h2 className="footer-h">Service Areas</h2>
          <div className="footer-regions">
            {cityGroups.map((g) => (
              <div key={g.title}>
                <h3>{g.title}</h3>
                <ul className="footer-links">
                  {g.cities.map((c) => <li key={c.label}><a href={u(c.href)}>{c.label} movers</a></li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="wrap footer-base">
        <ul className="footer-badges">
          {badges.map((b) => <li key={b.label}>{b.href ? <a href={b.href} rel="noopener" target="_blank">{b.label}</a> : b.label}</li>)}
          <li><a href={u("/faq")}>USDOT {nap.usdot} · MC {nap.mc}</a></li>
        </ul>
        <p>© {new Date().getFullYear()} Mullins Moving · <a href={u("/privacy-terms")}>Privacy &amp; Terms</a> · <a href={u("/accessibility")}>Accessibility</a></p>
      </div>
    </footer>
  );
}

function MobileBar() {
  return (
    <div className="mobile-bar">
      <a href={nap.phoneLink}><Icon name="phone" size={18} /> Call</a>
      <a href={quoteLink} className="mobile-bar-quote">Get a Quote</a>
    </div>
  );
}

/* ---------- Page ---------- */

export function App() {
  useEffect(() => {
    const els = document.querySelectorAll("[data-reveal]");
    if (!("IntersectionObserver" in window)) return els.forEach((e) => e.classList.add("is-in"));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -12% 0px" });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);

  // Parallax: photos drift slower than the page. Transform-only, off for reduced motion.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const imgs = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"));
    let frame = 0;
    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      for (const img of imgs) {
        const box = img.parentElement!.getBoundingClientRect();
        if (box.bottom < -100 || box.top > vh + 100) continue;
        const speed = parseFloat(img.dataset.parallax || "0.15");
        const max = box.height * 0.13; // image is 30% taller than its frame, so never show an edge
        const offset = Math.max(-max, Math.min(max, (box.top + box.height / 2 - vh / 2) * -speed));
        img.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
      }
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(frame); };
  }, []);

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <TurningPoint />
        <WhyMullins />
        <Protection />
        <Journey />
        <Reviews ethos={<Ethos value={reviewsSection.value} line={reviewsSection.standard} />} />
        <Crew />
        <Services />
        <Valley />
        <Proof />
        <Faq />
        <Journal />
        <Finale />
      </main>
      <Footer />
      <MobileBar />
    </>
  );
}
