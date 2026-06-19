import styles from '../styles/PreviewPanel.module.css';
import { getContrastColor } from '../utils/colorUtils';

export default function PreviewPanel({ palette }) {
  const [bg, primary, secondary, accent, ...rest] = palette;
  const textOnBg = getContrastColor(bg || '#111');

  return (
    <div className={styles.panel}>
      <div className={styles.label}>UI Preview</div>
      <div className={styles.preview} style={{ background: bg || '#111', color: textOnBg }}>
        {/* Mock nav */}
        <div className={styles.nav} style={{ borderBottom: `1px solid ${primary}33` }}>
          <div className={styles.navBrand} style={{ color: primary }}>● BrandName</div>
          <div className={styles.navLinks}>
            {['Home', 'Work', 'About'].map(l => (
              <span key={l} style={{ color: textOnBg + 'aa', fontSize: '0.7rem' }}>{l}</span>
            ))}
            <span className={styles.navCta} style={{ background: accent || primary, color: getContrastColor(accent || primary || '#fff') }}>
              Get Started
            </span>
          </div>
        </div>
        {/* Mock hero */}
        <div className={styles.hero}>
          <div className={styles.badge} style={{ background: `${secondary}22`, color: secondary, border: `1px solid ${secondary}44` }}>
            New release
          </div>
          <div className={styles.heroTitle} style={{ color: textOnBg }}>
            Beautiful by <span style={{ color: primary }}>design</span>
          </div>
          <div className={styles.heroSub} style={{ color: textOnBg + '88' }}>
            Build stunning interfaces with your palette
          </div>
          <div className={styles.heroBtns}>
            <div className={styles.btnFilled} style={{ background: primary, color: getContrastColor(primary || '#fff') }}>Explore</div>
            <div className={styles.btnOutline} style={{ border: `1px solid ${secondary}66`, color: secondary }}>Learn more</div>
          </div>
        </div>
        {/* Mock cards */}
        <div className={styles.cards}>
          {(rest.length ? rest : [secondary, accent]).slice(0, 3).map((c, i) => (
            <div key={i} className={styles.card} style={{ background: `${c}18`, border: `1px solid ${c}33` }}>
              <div className={styles.cardDot} style={{ background: c }} />
              <div className={styles.cardText} style={{ color: textOnBg + 'cc', fontSize: '0.6rem' }}>Feature {i + 1}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
