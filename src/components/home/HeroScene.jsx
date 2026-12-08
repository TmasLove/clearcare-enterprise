import { useRef, useState } from 'react';
import Phone, { Screen } from './Phone';
import { useOnScreen, useReducedMotion, useScrollVar, leaving } from '../../lib/motion';
import styles from './home.module.css';
import priceCheck from '../../assets/app/app-price-check-400.webp';
import priceCheck2x from '../../assets/app/app-price-check-800.webp';
import card from '../../assets/app/app-card-400.webp';
import card2x from '../../assets/app/app-card-800.webp';
import visits from '../../assets/app/app-visits-400.webp';
import visits2x from '../../assets/app/app-visits-800.webp';
import home from '../../assets/app/app-home-400.webp';
import home2x from '../../assets/app/app-home-800.webp';

// The home page's picture: one member's year with the app, in fourteen seconds. They
// check what an exam costs, show their card at the front desk, see what the visit came to,
// and land on what they saved. Every word in it is on the real screens. The moves are CSS
// animations that run only while the scene is on screen and not paused. Before that, and
// for reduced motion, it holds the last moment (the savings), which is also what the built
// page shows.

const cls = (...names) => names.filter(Boolean).join(' ');

function PauseIcon({ paused }) {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" fill="currentColor">
      {paused ? <path d="M4 2.5v11l9-5.5z" /> : <path d="M4 2.5h3v11H4zM9 2.5h3v11H9z" />}
    </svg>
  );
}

export default function HeroScene() {
  const box = useRef(null);
  const onScreen = useOnScreen(box, 0.15);
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState(false);
  useScrollVar(box, leaving);
  const playing = onScreen && !paused && !reduced;

  return (
    <div className={styles.scene} ref={box} data-play={playing ? '' : undefined}>
      <p className={styles.srOnly}>
        An animation of a member using the Clear Care app: they check what an exam costs and
        see it is included with their membership, show their membership card at the front
        desk, see that a full set of X-rays was billed at $185.00 and they paid $0.00, and
        land on the home screen showing $942.50 saved this year.
      </p>
      <div className={styles.stage} aria-hidden="true">
        <div className={styles.backCard}>
          <span className={styles.backCardName}>CLEAR CARE</span>
          <span className={styles.backCardSub}>Dental Membership</span>
        </div>

        <Phone className={styles.heroPhone}>
          <Screen className={cls(styles.shot, styles.s1)} src={priceCheck} src2x={priceCheck2x} sizes="290px" />
          <Screen className={cls(styles.shot, styles.s2)} src={card} src2x={card2x} sizes="290px" />
          <Screen className={cls(styles.shot, styles.s3)} src={visits} src2x={visits2x} sizes="290px" />
          <Screen className={cls(styles.shot, styles.s4)} src={home} src2x={home2x} sizes="290px" eager />
        </Phone>

        <div className={cls(styles.callout, styles.c1, styles.s1)}>
          <span className={styles.calloutLabel}>Comprehensive Oral Evaluation</span>
          <span className={styles.was}>
            <span className={styles.wasPrice}>$118<i className={styles.strike} /></span> without a membership
          </span>
          <span className={styles.included}>Included with your membership</span>
        </div>

        <div className={cls(styles.callout, styles.c2, styles.s2)}>
          <span className={styles.calloutLabel}>Membership card</span>
          <span>Show this card at the front desk when you check in.</span>
        </div>

        <div className={cls(styles.callout, styles.c3, styles.s3)}>
          <span className={styles.calloutLabel}>Full mouth X-rays</span>
          <span className={styles.billRow}>
            <span>Billed<b>$185.00</b></span>
            <span>You paid<b className={styles.mint}>$0.00</b></span>
          </span>
        </div>

        <div className={cls(styles.callout, styles.c4, styles.s4)}>
          <span className={styles.calloutLabel}>Saved this year</span>
          <span className={styles.saved}><span className={styles.count} />.50</span>
        </div>
      </div>

      {!reduced && (
        <button type="button" className={styles.pause} onClick={() => setPaused(!paused)}>
          <PauseIcon paused={paused} />
          {paused ? 'Play' : 'Pause'}
          <span className={styles.srOnly}> the animation</span>
        </button>
      )}
    </div>
  );
}
