import { useState } from 'react';
import Header from './components/Header';
import ColorSwatch3D from './components/ColorSwatch3D';
import ShadeStrip from './components/ShadeStrip';
import HarmonyPanel from './components/HarmonyPanel';
import CuratedPalettes from './components/CuratedPalettes';
import ExportPanel from './components/ExportPanel';
import PreviewPanel from './components/PreviewPanel';
import { usePalette } from './hooks/usePalette';
import styles from './styles/App.module.css';

export default function App() {
  const { palette, updateColor, addColor, removeColor, randomize, generateHarmony, loadPalette, undo, redo, canUndo, canRedo } = usePalette();
  const [shadeBase, setShadeBase] = useState(null);

  return (
    <div className={styles.app}>
      <Header
        palette={palette}
        onRandomize={randomize}
        onUndo={undo}
        onRedo={redo}
        canUndo={canUndo}
        canRedo={canRedo}
        onAddColor={addColor}
      />

      <main className={styles.main}>
        <div className={styles.container}>
          {/* Swatches section */}
          <section className={styles.swatchSection}>
            <div className={styles.swatchHeader}>
              <h2 className={styles.sectionTitle}>Your Palette</h2>
              <p className={styles.sectionSub}>Hover to interact · Click swatch to change color · {palette.length} colors</p>
            </div>
            <div className={styles.swatchRow}>
              {palette.map((color, index) => (
                <ColorSwatch3D
                  key={index}
                  color={color}
                  index={index}
                  onUpdate={updateColor}
                  onRemove={removeColor}
                  totalCount={palette.length}
                />
              ))}
            </div>
          </section>

          {/* Shade selector */}
          <section className={styles.shadeSection}>
            <div className={styles.shadePicker}>
              <span className={styles.shadeLabel}>View shades for:</span>
              <div className={styles.shadeSwatches}>
                {palette.map((c, i) => (
                  <button
                    key={i}
                    className={`${styles.shadeDot} ${shadeBase === c ? styles.shadeActive : ''}`}
                    style={{ background: c }}
                    onClick={() => setShadeBase(shadeBase === c ? null : c)}
                  />
                ))}
              </div>
            </div>
            {shadeBase && <ShadeStrip color={shadeBase} />}
          </section>

          {/* Two-column layout */}
          <div className={styles.columns}>
            <div className={styles.col}>
              <HarmonyPanel onGenerate={generateHarmony} />
              <div className={styles.mt}>
                <ExportPanel palette={palette} />
              </div>
            </div>
            <div className={styles.col}>
              <PreviewPanel palette={palette} />
            </div>
          </div>

          {/* Curated */}
          <CuratedPalettes onLoad={loadPalette} />
        </div>
      </main>

      {/* Ambient background glow */}
      <div className={styles.bgGlow} style={{ '--c1': palette[0] || '#7c5cbf', '--c2': palette[1] || '#00d4ff' }} />
    </div>
  );
}
