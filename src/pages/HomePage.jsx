import { useRef } from 'react';
import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import Button from '../components/Button';
import Container from '../components/Container';
import HeroScene from '../components/home/HeroScene';
import KineticHeading from '../components/home/KineticHeading';
import Phone, { Screen } from '../components/home/Phone';
import { useRevealOnScroll, useScrollVar, rising, pinned } from '../lib/motion';
import employers from '../content/segments/employers';
import tpa from '../content/segments/tpa';
import dso from '../content/segments/dso';
import associations from '../content/segments/associations';
import whiteLabel from '../content/segments/whiteLabel';
import styles from '../components/home/home.module.css';
import card from '../assets/app/app-card-400.webp';
import card2x from '../assets/app/app-card-800.webp';
import visits from '../assets/app/app-visits-400.webp';
import visits2x from '../assets/app/app-visits-800.webp';
import plan from '../assets/app/app-treatment-plan-400.webp';
import plan2x from '../assets/app/app-treatment-plan-800.webp';
import xray from '../assets/app/app-xray-400.webp';
import xray2x from '../assets/app/app-xray-800.webp';
import priceCheck from '../assets/app/app-price-check-400.webp';
import priceCheck2x from '../assets/app/app-price-check-800.webp';

// Home page, rebuilt 2026-12-08. One idea a section, each with its own picture and its
// own moment of motion: the hero plays a member's year in the app, the audience heading
// assembles, the app screens drift sideways, the launch line draws itself, prices strike
// through as you scroll, the card changes into a partner's brand, and the security line
// gets underlined. Every app screen pictured is a real capture of the Clear Care app.

const AUDIENCES = [
  { name: 'Employers', line: employers.h1, to: '/solutions/employers' },
  { name: 'TPAs and health plans', line: tpa.h1, to: '/solutions/tpa' },
  { name: 'DSOs and dental groups', line: dso.h1, to: '/solutions/dso' },
  { name: 'Associations', line: associations.h1, to: '/solutions/associations' },
  { name: 'White-label partners', line: whiteLabel.h1, to: '/solutions/white-label' },
];

const APP_SCREENS = [
  {
    title: 'Membership card',
    body: 'Members show it at the front desk when they check in. It goes into Apple Wallet too.',
    src: card, src2x: card2x,
    alt: 'The Membership card screen: member name, member ID, plan and member since, with an Add to Apple Wallet button.',
  },
  {
    title: 'Every visit',
    body: 'What each visit was billed, what the membership paid, and what they paid.',
    src: visits, src2x: visits2x,
    alt: 'The Visits screen: $942.50 saved in 2026, then each visit with what the membership paid, what the member paid and what was billed.',
  },
  {
    title: 'Treatment plans',
    body: 'When a dentist proposes work, members see the full price and what the membership pays before they say yes.',
    src: plan, src2x: plan2x,
    alt: 'A treatment plan for a porcelain crown: full price $895.00, membership pays $447.50, you would pay $447.50, with an Accept this plan button.',
  },
  {
    title: 'X-rays, explained',
    body: 'Members add a photo of an X-ray and get a plain-language reading to take to their dentist. It isn’t a diagnosis.',
    src: xray, src2x: xray2x,
    alt: 'The Understand your X-ray screen, with buttons to choose a photo or use the camera, and a list of past readings.',
  },
];

const STEPS = [
  {
    title: 'Set up your plan',
    body: 'Pick your plan tiers, add your branding, and set who’s eligible and which groups they belong to in the admin portal.',
    icon: 'sliders',
  },
  {
    title: 'Invite your members',
    body: 'Send invites by email, a CSV roster or the API. Members sign themselves up in minutes and get their card in the app right away.',
    icon: 'send',
  },
  {
    title: 'Watch it work',
    body: 'Follow usage, savings and sign-ups from your dashboard. Adding a group or a plan later is a settings change, not a new project.',
    icon: 'chart',
  },
];

// Word for word from the app's price check for ZIP 33131 (demo account, 2026-09-15).
const PRICES = [
  { name: 'Comprehensive Oral Evaluation', code: 'D0150', was: '$118', now: 'Included' },
  { name: 'Full X-Ray Series', code: 'D0210', was: '$176', now: 'Included' },
  { name: 'Oral Eval', code: 'D0120', was: '$132', now: '$37–$59' },
  { name: 'X-Rays', code: 'D0274', was: '$103', now: '$41–$65' },
];

const SECURITY = [
  { icon: 'lock', text: 'Encrypted in transit with TLS and at rest with AES-256.' },
  { icon: 'people', text: 'Role-based access, so everyone from an HR admin to a broker sees only what their role needs.' },
  { icon: 'log', text: 'Every view, change and export of member data is logged with the time and who did it.' },
  { icon: 'shield', text: 'Built to align with HIPAA safeguards for storing and handling health information.' },
];

const FAQ_ITEMS = [
  {
    q: 'What is Clear Care Enterprise?',
    a: 'It’s a dental benefits platform for partners: employers, TPAs, DSOs, associations and white-label operators who want to offer dental benefits without running a traditional insurance program. Plan setup, member sign-up, the member app and reporting all live in one place.',
  },
  {
    q: 'Who is it built for?',
    a: 'Anyone who brings dental benefits to people they serve: self-funded employers, third-party administrators, dental service organizations, trade associations, and companies that want to offer a dental benefit under their own brand.',
  },
  {
    q: 'Can we launch under our own brand?',
    a: 'Yes. White-label is part of the platform, not an add-on. You set the logo, colors and custom domain for everything members see, from the sign-up emails to the mobile app.',
  },
  {
    q: 'Do we have to use your dental network?',
    a: 'No. Clear Care works with any network. Pair it with any PPO or DMO, bring a carrier you already work with, or use ours.',
  },
  {
    q: 'How fast can we go live?',
    a: 'Most partners launch to their first member group within days of finishing onboarding. It depends on how complex your plans are and how many groups you start with. There’s no carrier underwriting cycle and no separate benefits software to set up first.',
  },
  {
    q: 'How do billing and pricing work?',
    a: 'Pricing is set up for partners, not individual members. We’ll walk you through it on the demo based on how you work: group size for employers, volume for TPAs, membership count for DSOs, or the scope of a white-label launch. There are no hidden carrier admin fees built into claims.',
  },
];

// ─── Icons: one stroke weight, drawn for this page ─────────────────────────────────

const ICON_PATHS = {
  sliders: 'M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1M15 4v4M9 10v4M17 16v4',
  send: 'M21 3 10 14M21 3l-7 18-4-7-7-4z',
  chart: 'M4 20V10M10 20V4M16 20v-7M21 20H3',
  lock: 'M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3',
  people: 'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2.5 20c.7-3.4 3.3-5.5 6.5-5.5s5.8 2.1 6.5 5.5M16 4.3a3.5 3.5 0 0 1 0 6.4M18 14.8c1.9.8 3.1 2.6 3.5 5.2',
  log: 'M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01',
  shield: 'M12 3 4.5 6v5.5c0 4.6 3.2 8.2 7.5 9.5 4.3-1.3 7.5-4.9 7.5-9.5V6z',
};

function Icon({ name, size = 22 }) {
  return (
    <svg className={styles.icon} viewBox="0 0 24 24" width={size} height={size} aria-hidden="true"
      fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d={ICON_PATHS[name]} />
    </svg>
  );
}

function Arrow() {
  return (
    <svg className={styles.arrow} viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"
      fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 10h12M11 5l5 5-5 5" />
    </svg>
  );
}

// ─── Sections ────────────────────────────────────────────────────────────────────────

function Hero() {
  return (
    <section className={styles.hero}>
      <Container>
        <div className={styles.heroGrid}>
          <div className={styles.heroText}>
            <h1 className={styles.heroH1}>
              <span className={styles.heroLine}>The dental benefits</span>{' '}
              <span className={styles.heroLine}>
                platform <span className={styles.heroAccent}>for partners</span>
              </span>
            </h1>
            <p className={styles.heroSub}>
              Clear Care lets employers, TPAs, DSOs and associations offer dental benefits, under
              their own brand if they like. Members get an app with local prices, their membership
              card and every visit in one place.
            </p>
            <div className={styles.heroActions}>
              <Button to="/demo">Book a demo</Button>
              <a className={styles.textLink} href="#who">See who it’s for <Arrow /></a>
            </div>
          </div>
          <HeroScene />
        </div>
      </Container>
    </section>
  );
}

function Audiences() {
  return (
    <section className={styles.who} id="who">
      <Container>
        <div className={styles.whoHead}>
          <KineticHeading text="Who it’s for" className={styles.h2} />
          <p className={styles.lede}>Pick the way you bring dental to your people, or combine a few.</p>
        </div>
        <ul className={styles.whoList}>
          {AUDIENCES.map((a) => (
            <li key={a.to}>
              <Link to={a.to} className={styles.whoRow}>
                <h3 className={styles.whoName}><span className={styles.underline}>{a.name}</span></h3>
                <span className={styles.whoLine}>{a.line}</span>
                <Arrow />
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

function AppScreens() {
  const ref = useRef(null);
  useScrollVar(ref, rising(1, 0));
  return (
    <section className={styles.app}>
      <Container>
        <h2 className={styles.h2}>The app your members get</h2>
        <p className={styles.lede}>
          Benefits only help when people use them. Here’s what your members see when they open
          the Clear Care app.
        </p>
      </Container>
      <div className={styles.stripWrap} ref={ref}>
        <ul className={styles.strip}>
          {APP_SCREENS.map((s) => (
            <li key={s.title} className={styles.stripItem}>
              <h3 className={styles.h3}>{s.title}</h3>
              <p className={styles.small}>{s.body}</p>
              <Phone className={styles.stripPhone}>
                <Screen src={s.src} src2x={s.src2x} alt={s.alt} sizes="250px" />
              </Phone>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Launch() {
  const ref = useRef(null);
  useScrollVar(ref, rising(0.8, 0.2));
  return (
    <section className={styles.launch}>
      <Container>
        <div className={styles.launchGrid}>
          <div className={styles.launchHead}>
            <h2 className={styles.h2}>How you launch</h2>
            <p className={styles.lede}>Three steps from signing up to your first member using their card.</p>
          </div>
          <div className={styles.stepsWrap} ref={ref}>
            <span className={styles.stepsLine} aria-hidden="true"><span /></span>
            <ol className={styles.steps}>
              {STEPS.map((s, i) => (
                <li key={s.title} className={styles.step} style={{ '--at': (i * 0.4).toFixed(2) }}>
                  <span className={styles.stepDot}><Icon name={s.icon} /></span>
                  <h3 className={styles.h3}>{s.title}</h3>
                  <p className={styles.body}>{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Container>
    </section>
  );
}

function Prices() {
  const ref = useRef(null);
  useScrollVar(ref, pinned);
  return (
    <section className={styles.prices} ref={ref}>
      <div className={styles.pricesPin}>
        <Container>
          <div className={styles.pricesGrid}>
            <div>
              <h2 className={styles.h2}>Members see the price before they sit in the chair</h2>
              <p className={styles.lede}>
                Price check shows local prices with and without the membership, by ZIP code.
                Care that’s included shows as included.
              </p>
              <ul className={styles.priceList}>
                {PRICES.map((p, i) => (
                  <li key={p.code} className={styles.priceRow} style={{ '--at': (0.05 + i * 0.2).toFixed(2) }}>
                    <span className={styles.priceName}>
                      {p.name}
                      <small>{p.code}</small>
                    </span>
                    <span className={styles.priceWas}>
                      <span className={styles.srOnly}>without a membership </span>
                      {p.was}
                      <i className={styles.priceStrike} aria-hidden="true" />
                    </span>
                    <span className={styles.priceNow}>
                      <span className={styles.srOnly}>with the membership </span>
                      {p.now}
                    </span>
                  </li>
                ))}
              </ul>
              <p className={styles.source}>From the app’s price check for ZIP 33131 in Miami.</p>
            </div>
            <Phone className={styles.pricePhone}>
              <Screen
                src={priceCheck}
                src2x={priceCheck2x}
                sizes="300px"
                alt="The Price check screen for ZIP 33131: a comprehensive oral evaluation and a full X-ray series included with the membership, an oral eval at $37 to $59 instead of $132, and X-rays at $41 to $65 instead of $103."
              />
            </Phone>
          </div>
        </Container>
      </div>
    </section>
  );
}

function MemberCard({ partner = false }) {
  return (
    <div className={`${styles.card} ${partner ? styles.cardPartner : ''}`}>
      <div className={styles.cardTop}>
        {partner && <span className={styles.cardMark} />}
        <span className={styles.cardBrand}>
          <b>{partner ? 'YOUR COMPANY' : 'CLEAR CARE'}</b>
          <small>Dental Membership</small>
        </span>
      </div>
      <div className={styles.cardFields}>
        <div className={styles.cardWide}><small>Member</small><span className={styles.cardName}>Alice Johnson</span></div>
        <div><small>Member ID</small><span>CC76002502</span></div>
        <div><small>Plan</small><span>Individual Monthly Plan</span></div>
        <div className={styles.cardWide}><small>Member since</small><span>Sep 2025</span></div>
      </div>
    </div>
  );
}

function Brand() {
  const ref = useRef(null);
  useScrollVar(ref, rising(0.9, 0.35));
  return (
    <section className={styles.brand}>
      <Container>
        <div className={styles.brandGrid}>
          <div className={styles.cardStage} ref={ref}>
            <p className={styles.srOnly}>
              A membership card that changes from Clear Care’s colors to a partner’s own name and
              colors as you scroll.
            </p>
            <div className={styles.cardTilt} aria-hidden="true">
              <MemberCard />
              <div className={styles.cardWipe}><MemberCard partner /></div>
            </div>
          </div>
          <div className={styles.brandText}>
            <h2 className={styles.h2}>Launch it under your own brand</h2>
            <p className={styles.body}>
              Put your logo and colors on the app, the membership card and the sign-up emails, on
              your own domain. We run everything underneath. You keep the relationship with your
              members.
            </p>
            <Link className={styles.textLink} to="/solutions/white-label">How white-label works <Arrow /></Link>
          </div>
        </div>
      </Container>
    </section>
  );
}

function Security() {
  const ref = useRef(null);
  useScrollVar(ref, rising(0.85, 0.5));
  return (
    <section className={styles.security}>
      <Container>
        <h2 className={styles.statement} ref={ref}>
          Member data is encrypted, and{' '}
          <span className={styles.mark}>
            every access is logged
            <svg className={styles.markLine} viewBox="0 0 300 16" preserveAspectRatio="none" aria-hidden="true">
              <path pathLength="1" d="M3 11.5C62 5.5 130 4 186 6.5c40 1.8 78 4.6 111 2.5" />
            </svg>
          </span>
          .
        </h2>
        <ul className={styles.secList}>
          {SECURITY.map((s) => (
            <li key={s.icon}><Icon name={s.icon} /><span>{s.text}</span></li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

function Questions() {
  return (
    <section className={styles.faq}>
      <Container>
        <div className={styles.faqGrid}>
          <h2 className={styles.h2}>Questions partners ask</h2>
          <div className={styles.faqList}>
            {FAQ_ITEMS.map((item) => (
              <details key={item.q} className={styles.faqItem}>
                <summary>
                  <span>{item.q}</span>
                  <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" fill="none"
                    stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 8l5 5 5-5" />
                  </svg>
                </summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

function Close() {
  return (
    <section className={styles.close}>
      <Container>
        <KineticHeading text="Book a 20-minute walkthrough" className={styles.closeH2} />
        <p className={styles.closeSub}>
          Tell us how you offer dental today. We’ll show you the platform and sketch a rollout
          that fits.
        </p>
        <Button to="/demo">Book a demo</Button>
      </Container>
    </section>
  );
}

// ─── Page ────────────────────────────────────────────────────────────────────────────

const FAQ_LD = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ_ITEMS.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: { '@type': 'Answer', text: item.a },
  })),
};

export default function HomePage() {
  useRevealOnScroll();
  return (
    <>
      <Seo
        fullTitle="Dental Benefits Platform | Clear Care Dental Enterprise"
        description="White-label dental benefits platform for employers, TPAs, DSOs and associations: app-first member experience, plans and enrollment built in. Launch in days."
        path="/"
        jsonLd={FAQ_LD}
      />
      <Hero />
      <Audiences />
      <AppScreens />
      <Launch />
      <Prices />
      <Brand />
      <Security />
      <Questions />
      <Close />
    </>
  );
}
