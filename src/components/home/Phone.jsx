import styles from './home.module.css';

// A phone body drawn in CSS around real screens from the Clear Care app. The screens are
// used exactly as captured (App Store set, demo account, 2026-09-15): nothing is painted
// over them. `crop` cuts the phone off at the bottom so it runs out of its frame.
export default function Phone({ children, className = '', crop = false, style }) {
  return (
    <div className={`${styles.phone} ${crop ? styles.phoneCrop : ''} ${className}`} style={style}>
      <div className={styles.screen}>{children}</div>
    </div>
  );
}

// One app screen. `src` is the 400px file and `src2x` the 800px one.
export function Screen({ src, src2x, alt = '', className = '', eager = false, sizes = '300px' }) {
  return (
    <img
      className={className}
      src={src}
      srcSet={`${src} 400w, ${src2x} 800w`}
      sizes={sizes}
      width={400}
      height={869}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      draggable={false}
    />
  );
}
