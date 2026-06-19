import styles from '../styles/Header.module.css';

export default function Header({ palette, onRandomize, onUndo, onRedo, canUndo, canRedo, onAddColor }) {
  return (
    <header className={styles.header}>
      <div className={styles.brand}>
        <div className={styles.logoMark}>
          {palette.slice(0, 4).map((c, i) => (
            <div key={i} className={styles.logoDot} style={{ background: c, animationDelay: `${i * 0.15}s` }} />
          ))}
        </div>
        <div>
          <h1 className={styles.title}>Chroma<span className={styles.accent}>3D</span></h1>
          <p className={styles.sub}>Color palette builder</p>
        </div>
      </div>
      <div className={styles.actions}>
        <button className={styles.iconBtn} onClick={onUndo} disabled={!canUndo} title="Undo">↩</button>
        <button className={styles.iconBtn} onClick={onRedo} disabled={!canRedo} title="Redo">↪</button>
        <button className={styles.btn} onClick={onAddColor} title="Add color">+ Color</button>
        <button className={styles.btnPrimary} onClick={onRandomize}>✦ Randomize</button>
      </div>
    </header>
  );
}
