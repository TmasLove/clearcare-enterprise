// Imported (not referenced as a root URL) so the build emits a content-hashed copy
// under /assets/, which the server caches for a year. The plain copy in public/ stays
// for the og:image, twitter:image and Organization logo URLs in index.html.
import LOGO_SRC from '../../public/Clear Care Dental logo 2026.png';

export default function Logo({ height = 36 }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 12 }}>
      <img src={LOGO_SRC} alt="Clear Care Dental" width={2961} height={621} style={{ height, width: 'auto', display: 'block' }} draggable={false} />
      <span aria-hidden style={{ width: 1, height: height * 0.7, background: 'var(--border-strong)' }} />
      <span style={{ fontWeight: 600, fontSize: `${height * 0.5}px`, color: '#1488B8', letterSpacing: '.5px' }}>Enterprise</span>
    </span>
  );
}
