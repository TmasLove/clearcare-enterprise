// The logo is shown 32 to 38 px tall (about 150 to 180 px wide), so the browser gets three
// copies cut from public/Clear Care Dental logo 2026.png (2961x621, 67 KB) and picks one for
// the screen: 182 px wide (8 KB), 364 px (21 KB, Macs and most phones), 546 px (34 KB).
// They are imported, not referenced as root URLs, so the build emits content-hashed copies
// under /assets/, which the server caches for a year. The full-size file in public/ stays
// for the og:image, twitter:image and Organization logo URLs in index.html.
// To remake the copies after a logo change: sips --resampleWidth 182|364|546 (Mac) and keep
// the same file names.
import LOGO_1X from '../assets/logo/clear-care-dental-logo-182.png';
import LOGO_2X from '../assets/logo/clear-care-dental-logo-364.png';
import LOGO_3X from '../assets/logo/clear-care-dental-logo-546.png';

export default function Logo({ height = 36 }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 12 }}>
      <img
        src={LOGO_1X}
        srcSet={`${LOGO_1X} 1x, ${LOGO_2X} 2x, ${LOGO_3X} 3x`}
        alt="Clear Care Dental"
        width={182}
        height={38}
        style={{ height, width: 'auto', display: 'block' }}
        draggable={false}
      />
      <span aria-hidden style={{ width: 1, height: height * 0.7, background: 'var(--border-strong)' }} />
      <span style={{ fontWeight: 600, fontSize: `${height * 0.5}px`, color: '#1488B8', letterSpacing: '.5px' }}>Enterprise</span>
    </span>
  );
}
