import { Fragment } from 'react';
import styles from './home.module.css';

// A heading whose words rise into place once, when it comes into view, and then hold
// still to be read. Screen readers get the plain sentence; the moving words are hidden
// from them. The words are only held back after the page's script has started (see
// useRevealOnScroll), so the built page shows the heading whole.
export default function KineticHeading({ as: Tag = 'h2', text, className = '' }) {
  const words = text.split(' ');
  return (
    <Tag className={`${styles.kinetic} ${className}`} data-reveal="">
      <span className={styles.srOnly}>{text}</span>
      {words.map((word, i) => (
        <Fragment key={i}>
          <span className={styles.word} style={{ '--i': i }} aria-hidden="true">{word}</span>
          {i < words.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </Tag>
  );
}
