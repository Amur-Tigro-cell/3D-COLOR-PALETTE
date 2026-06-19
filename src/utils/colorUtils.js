export function hexToRgb(hex) {
  const clean = hex.replace('#', '');
  const bigint = parseInt(clean, 16);
  return {
    r: (bigint >> 16) & 255,
    g: (bigint >> 8) & 255,
    b: bigint & 255,
  };
}

export function rgbToHex(r, g, b) {
  return '#' + [r, g, b].map(v => v.toString(16).padStart(2, '0')).join('');
}

export function hexToHsl(hex) {
  let { r, g, b } = hexToRgb(hex);
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h, s, l = (max + min) / 2;
  if (max === min) { h = s = 0; }
  else {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
      case g: h = ((b - r) / d + 2) / 6; break;
      case b: h = ((r - g) / d + 4) / 6; break;
    }
  }
  return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) };
}

export function getLuminance(hex) {
  const { r, g, b } = hexToRgb(hex);
  const toLinear = c => { const s = c / 255; return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4); };
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

export function getContrastColor(hex) {
  return getLuminance(hex) > 0.35 ? '#111' : '#fff';
}

export function generateShades(hex, count = 9) {
  const { h, s } = hexToHsl(hex);
  return Array.from({ length: count }, (_, i) => {
    const l = 10 + i * (80 / (count - 1));
    return hslToHex(h, s, l);
  });
}

export function hslToHex(h, s, l) {
  s /= 100; l /= 100;
  const a = s * Math.min(l, 1 - l);
  const f = n => { const k = (n + h / 30) % 12; const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1); return Math.round(255 * color).toString(16).padStart(2, '0'); };
  return `#${f(0)}${f(8)}${f(4)}`;
}

export function generateComplementary(hex) {
  const { h, s, l } = hexToHsl(hex);
  return hslToHex((h + 180) % 360, s, l);
}

export function generateTriadic(hex) {
  const { h, s, l } = hexToHsl(hex);
  return [hslToHex((h + 120) % 360, s, l), hslToHex((h + 240) % 360, s, l)];
}

export function generateAnalogous(hex) {
  const { h, s, l } = hexToHsl(hex);
  return [hslToHex((h + 30) % 360, s, l), hslToHex((h - 30 + 360) % 360, s, l)];
}

export function randomHex() {
  return '#' + Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, '0');
}

export function generateHarmoniousPalette(baseHex, mode = 'triadic') {
  switch (mode) {
    case 'complementary': return [baseHex, generateComplementary(baseHex)];
    case 'triadic': return [baseHex, ...generateTriadic(baseHex)];
    case 'analogous': return [baseHex, ...generateAnalogous(baseHex)];
    case 'monochromatic': return generateShades(baseHex, 5);
    default: return [baseHex];
  }
}
