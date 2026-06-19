import { useState } from 'react';
import { hexToRgb, hexToHsl } from '../utils/colorUtils';
import { useClipboard } from '../hooks/useClipboard';
import styles from '../styles/ExportPanel.module.css';

const FORMATS = ['CSS Variables', 'Tailwind', 'JSON', 'SCSS', 'Swift'];

function generateCode(palette, format) {
  switch (format) {
    case 'CSS Variables':
      return `:root {\n${palette.map((c, i) => `  --color-${i + 1}: ${c};`).join('\n')}\n}`;
    case 'Tailwind':
      return `// tailwind.config.js\ncolors: {\n${palette.map((c, i) => `  "palette-${i + 1}": "${c}",`).join('\n')}\n}`;
    case 'JSON':
      return JSON.stringify({ colors: palette.map((c, i) => ({ id: i + 1, hex: c, rgb: hexToRgb(c), hsl: hexToHsl(c) })) }, null, 2);
    case 'SCSS':
      return palette.map((c, i) => `$color-${i + 1}: ${c};`).join('\n');
    case 'Swift':
      return palette.map((c, i) => { const { r, g, b } = hexToRgb(c); return `let color${i + 1} = UIColor(red: ${(r/255).toFixed(2)}, green: ${(g/255).toFixed(2)}, blue: ${(b/255).toFixed(2)}, alpha: 1.0)`; }).join('\n');
    default: return '';
  }
}

export default function ExportPanel({ palette }) {
  const [activeFormat, setActiveFormat] = useState('CSS Variables');
  const { copy, copied } = useClipboard();
  const code = generateCode(palette, activeFormat);

  return (
    <div className={styles.panel}>
      <div className={styles.header}>
        <h3 className={styles.title}>Export</h3>
        <div className={styles.formats}>
          {FORMATS.map(f => (
            <button key={f} className={`${styles.fmt} ${activeFormat === f ? styles.active : ''}`} onClick={() => setActiveFormat(f)}>
              {f}
            </button>
          ))}
        </div>
      </div>
      <div className={styles.codeBlock}>
        <pre className={styles.code}>{code}</pre>
        <button className={styles.copyCodeBtn} onClick={() => copy(code, 'export')}>
          {copied === 'export' ? '✓ Copied!' : 'Copy'}
        </button>
      </div>
    </div>
  );
}
