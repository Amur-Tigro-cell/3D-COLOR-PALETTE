import { useState } from 'react';
import { CURATED_PALETTES } from '../utils/paletteData';
import styles from '../styles/CuratedPalettes.module.css';

const ALL_TAGS = ['all', ...new Set(CURATED_PALETTES.flatMap(p => p.tags))];

export default function CuratedPalettes({ onLoad }) {
  const [activeTag, setActiveTag] = useState('all');

  const filtered = activeTag === 'all' ? CURATED_PALETTES : CURATED_PALETTES.filter(p => p.tags.includes(activeTag));

  return (
    <div className={styles.section}>
      <div className={styles.header}>
        <h3 className={styles.title}>Curated Palettes</h3>
        <div className={styles.tags}>
          {ALL_TAGS.map(tag => (
            <button key={tag} className={`${styles.tag} ${activeTag === tag ? styles.active : ''}`} onClick={() => setActiveTag(tag)}>
              {tag}
            </button>
          ))}
        </div>
      </div>
      <div className={styles.grid}>
        {filtered.map(palette => (
          <button key={palette.id} className={styles.card} onClick={() => onLoad(palette.colors)}>
            <div className={styles.bars}>
              {palette.colors.map((c, i) => (
                <div key={i} className={styles.bar} style={{ background: c }} />
              ))}
            </div>
            <div className={styles.cardFooter}>
              <span className={styles.paletteName}>{palette.name}</span>
              <span className={styles.arrow}>→</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
