import { useState } from 'react';
import { hexToRgb, hexToHsl, getContrastColor } from '../utils/colorUtils';
import { useClipboard } from '../hooks/useClipboard';
import styles from '../styles/ColorSwatch3D.module.css';

export default function ColorSwatch3D({ color, index, onUpdate, onRemove, totalCount }) {
  const [isHovered, setIsHovered] = useState(false);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const { copy, copied } = useClipboard();
  const rgb = hexToRgb(color);
  const hsl = hexToHsl(color);
  const textColor = getContrastColor(color);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientY - rect.top) / rect.height - 0.5) * 20;
    const y = -((e.clientX - rect.left) / rect.width - 0.5) * 20;
    setRotation({ x, y });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotation({ x: 0, y: 0 });
  };

  return (
    <div
      className={styles.swatchWrapper}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{ '--swatch-color': color, '--text-color': textColor }}
    >
      <div
        className={styles.swatch}
        style={{
          transform: isHovered
            ? `perspective(600px) rotateX(${rotation.x}deg) rotateY(${rotation.y}deg) translateZ(10px) scale(1.04)`
            : 'perspective(600px) rotateX(0) rotateY(0) translateZ(0) scale(1)',
          boxShadow: isHovered
            ? `0 24px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.1), inset 0 1px 0 rgba(255,255,255,0.2), 8px 16px 40px ${color}55`
            : `0 8px 24px rgba(0,0,0,0.3), 0 0 0 1px rgba(255,255,255,0.06), inset 0 1px 0 rgba(255,255,255,0.1)`,
        }}
      >
        {/* 3D face */}
        <div className={styles.face} />
        {/* Shine layer */}
        <div className={styles.shine} style={{ opacity: isHovered ? 1 : 0 }} />
        {/* Color info overlay */}
        <div className={styles.info} style={{ opacity: isHovered ? 1 : 0 }}>
          <button className={styles.copyBtn} onClick={() => copy(color, `hex-${index}`)} style={{ color: textColor }}>
            {copied === `hex-${index}` ? '✓ Copied!' : color.toUpperCase()}
          </button>
          <div className={styles.colorValues} style={{ color: textColor + 'cc' }}>
            <span onClick={() => copy(`rgb(${rgb.r},${rgb.g},${rgb.b})`, `rgb-${index}`)}>
              {copied === `rgb-${index}` ? '✓' : `RGB ${rgb.r} ${rgb.g} ${rgb.b}`}
            </span>
            <span onClick={() => copy(`hsl(${hsl.h},${hsl.s}%,${hsl.l}%)`, `hsl-${index}`)}>
              {copied === `hsl-${index}` ? '✓' : `HSL ${hsl.h}° ${hsl.s}% ${hsl.l}%`}
            </span>
          </div>
          {totalCount > 2 && (
            <button className={styles.removeBtn} onClick={() => onRemove(index)} style={{ color: textColor }}>✕</button>
          )}
        </div>
        {/* Picker trigger */}
        <label className={styles.pickerLabel} title="Change color">
          <input type="color" value={color} onChange={e => onUpdate(index, e.target.value)} className={styles.colorInput} />
          {!isHovered && <div className={styles.indexBadge} style={{ color: textColor + 'aa' }}>{index + 1}</div>}
        </label>
      </div>
      <div className={styles.swatchShadow} style={{ background: `radial-gradient(ellipse at center, ${color}44 0%, transparent 70%)` }} />
    </div>
  );
}
