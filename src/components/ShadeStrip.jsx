import { generateShades, getContrastColor } from '../utils/colorUtils';
import { useClipboard } from '../hooks/useClipboard';
import styles from '../styles/ShadeStrip.module.css';

export default function ShadeStrip({ color }) {
  const shades = generateShades(color, 9);
  const { copy, copied } = useClipboard();

  return (
    <div className={styles.strip}>
      <div className={styles.label}>Shades</div>
      <div className={styles.row}>
        {shades.map((shade, i) => (
          <button
            key={i}
            className={styles.shade}
            style={{ background: shade, color: getContrastColor(shade) }}
            onClick={() => copy(shade, `shade-${i}`)}
            title={shade}
          >
            <span className={styles.num}>{100 + i * 100}</span>
            {copied === `shade-${i}` && <span className={styles.copiedMark}>✓</span>}
          </button>
        ))}
      </div>
    </div>
  );
}
