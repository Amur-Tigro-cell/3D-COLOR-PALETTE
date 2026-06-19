import { useState } from 'react';
import { HARMONY_MODES } from '../utils/paletteData';
import { randomHex } from '../utils/colorUtils';
import styles from '../styles/HarmonyPanel.module.css';

export default function HarmonyPanel({ onGenerate }) {
  const [baseColor, setBaseColor] = useState('#7c5cbf');
  const [mode, setMode] = useState('triadic');

  return (
    <div className={styles.panel}>
      <div className={styles.header}>
        <h3 className={styles.title}>Harmony Generator</h3>
        <p className={styles.sub}>Build palettes from color theory</p>
      </div>
      <div className={styles.row}>
        <label className={styles.pickerWrap} title="Pick base color">
          <div className={styles.swatch} style={{ background: baseColor }} />
          <div className={styles.pickerInfo}>
            <span className={styles.pickerLabel}>Base Color</span>
            <span className={styles.pickerHex}>{baseColor.toUpperCase()}</span>
          </div>
          <input type="color" value={baseColor} onChange={e => setBaseColor(e.target.value)} className={styles.hiddenInput} />
        </label>
        <button className={styles.randomBtn} onClick={() => setBaseColor(randomHex())} title="Random base color">
          ↺ Random
        </button>
      </div>
      <div className={styles.modes}>
        {HARMONY_MODES.map(m => (
          <button
            key={m.id}
            className={`${styles.modeBtn} ${mode === m.id ? styles.active : ''}`}
            onClick={() => setMode(m.id)}
          >
            <span className={styles.modeName}>{m.label}</span>
            <span className={styles.modeDesc}>{m.desc}</span>
          </button>
        ))}
      </div>
      <button className={styles.generateBtn} onClick={() => onGenerate(baseColor, mode)}>
        Generate Palette →
      </button>
    </div>
  );
}
