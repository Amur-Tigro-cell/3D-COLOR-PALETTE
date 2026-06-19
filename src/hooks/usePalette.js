import { useState, useCallback } from 'react';
import { randomHex, generateHarmoniousPalette } from '../utils/colorUtils';

export function usePalette() {
  const [palette, setPalette] = useState(['#7c5cbf', '#00d4ff', '#ff4fa3', '#ffd166', '#4ade80']);
  const [history, setHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);

  const pushHistory = useCallback((p) => {
    setHistory(prev => [...prev.slice(0, historyIndex + 1), p].slice(-30));
    setHistoryIndex(prev => Math.min(prev + 1, 29));
  }, [historyIndex]);

  const updateColor = useCallback((index, color) => {
    setPalette(prev => { const n = [...prev]; n[index] = color; pushHistory(n); return n; });
  }, [pushHistory]);

  const addColor = useCallback(() => {
    if (palette.length >= 8) return;
    const n = [...palette, randomHex()];
    setPalette(n); pushHistory(n);
  }, [palette, pushHistory]);

  const removeColor = useCallback((index) => {
    if (palette.length <= 2) return;
    const n = palette.filter((_, i) => i !== index);
    setPalette(n); pushHistory(n);
  }, [palette, pushHistory]);

  const randomize = useCallback(() => {
    const n = palette.map(() => randomHex());
    setPalette(n); pushHistory(n);
  }, [palette, pushHistory]);

  const generateHarmony = useCallback((baseHex, mode) => {
    const n = generateHarmoniousPalette(baseHex, mode);
    setPalette(n); pushHistory(n);
  }, [pushHistory]);

  const loadPalette = useCallback((colors) => {
    setPalette(colors); pushHistory(colors);
  }, [pushHistory]);

  const undo = useCallback(() => {
    if (historyIndex > 0) { setHistoryIndex(i => i - 1); setPalette(history[historyIndex - 1]); }
  }, [history, historyIndex]);

  const redo = useCallback(() => {
    if (historyIndex < history.length - 1) { setHistoryIndex(i => i + 1); setPalette(history[historyIndex + 1]); }
  }, [history, historyIndex]);

  return { palette, updateColor, addColor, removeColor, randomize, generateHarmony, loadPalette, undo, redo,
    canUndo: historyIndex > 0, canRedo: historyIndex < history.length - 1 };
}
