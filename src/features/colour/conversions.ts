import type { ColorValue, HSL, RGB } from './types';

const round = (value: number, places = 2) => {
  const factor = 10 ** places;
  return Math.round((value + Number.EPSILON) * factor) / factor;
};

const assertChannel = (name: string, value: number, minimum: number, maximum: number) => {
  if (!Number.isFinite(value) || value < minimum || value > maximum) {
    throw new RangeError(`${name} must be between ${minimum} and ${maximum}`);
  }
};

export const normalizeHex = (hex: string): string => {
  const trimmed = hex.trim();

  if (!/^#?(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(trimmed)) {
    throw new RangeError('HEX must contain either 3 or 6 hexadecimal digits');
  }

  const digits = trimmed.replace(/^#/, '');
  const expanded =
    digits.length === 3
      ? digits
          .split('')
          .map((digit) => `${digit}${digit}`)
          .join('')
      : digits;

  return `#${expanded.toUpperCase()}`;
};

export const hexToRgb = (hex: string): RGB => {
  const normalized = normalizeHex(hex).slice(1);

  return {
    r: Number.parseInt(normalized.slice(0, 2), 16),
    g: Number.parseInt(normalized.slice(2, 4), 16),
    b: Number.parseInt(normalized.slice(4, 6), 16),
  };
};

export const rgbToHex = ({ r, g, b }: RGB): string => {
  assertChannel('Red', r, 0, 255);
  assertChannel('Green', g, 0, 255);
  assertChannel('Blue', b, 0, 255);

  if (![r, g, b].every(Number.isInteger)) {
    throw new RangeError('RGB channels must be whole numbers');
  }

  const toHex = (channel: number) => channel.toString(16).padStart(2, '0').toUpperCase();
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
};

export const rgbToHsl = ({ r, g, b }: RGB): HSL => {
  assertChannel('Red', r, 0, 255);
  assertChannel('Green', g, 0, 255);
  assertChannel('Blue', b, 0, 255);

  if (![r, g, b].every(Number.isInteger)) {
    throw new RangeError('RGB channels must be whole numbers');
  }

  const red = r / 255;
  const green = g / 255;
  const blue = b / 255;
  const maximum = Math.max(red, green, blue);
  const minimum = Math.min(red, green, blue);
  const delta = maximum - minimum;
  const lightness = (maximum + minimum) / 2;

  let hue = 0;
  let saturation = 0;

  if (delta !== 0) {
    saturation =
      delta / (1 - Math.abs(2 * lightness - 1));

    if (maximum === red) {
      hue = 60 * (((green - blue) / delta) % 6);
    } else if (maximum === green) {
      hue = 60 * ((blue - red) / delta + 2);
    } else {
      hue = 60 * ((red - green) / delta + 4);
    }
  }

  if (hue < 0) {
    hue += 360;
  }

  return {
    h: round(hue),
    s: round(saturation * 100),
    l: round(lightness * 100),
  };
};

export const hslToRgb = ({ h, s, l }: HSL): RGB => {
  assertChannel('Hue', h, 0, 360);
  assertChannel('Saturation', s, 0, 100);
  assertChannel('Lightness', l, 0, 100);

  const saturation = s / 100;
  const lightness = l / 100;
  const chroma = (1 - Math.abs(2 * lightness - 1)) * saturation;
  const hueSection = h / 60;
  const secondary = chroma * (1 - Math.abs((hueSection % 2) - 1));

  let red = 0;
  let green = 0;
  let blue = 0;

  if (hueSection < 1) {
    red = chroma;
    green = secondary;
  } else if (hueSection < 2) {
    red = secondary;
    green = chroma;
  } else if (hueSection < 3) {
    green = chroma;
    blue = secondary;
  } else if (hueSection < 4) {
    green = secondary;
    blue = chroma;
  } else if (hueSection < 5) {
    red = secondary;
    blue = chroma;
  } else {
    red = chroma;
    blue = secondary;
  }

  const match = lightness - chroma / 2;

  return {
    r: Math.round((red + match) * 255),
    g: Math.round((green + match) * 255),
    b: Math.round((blue + match) * 255),
  };
};

export const hexToHsl = (hex: string): HSL => rgbToHsl(hexToRgb(hex));

export const hslToHex = (hsl: HSL): string => rgbToHex(hslToRgb(hsl));

export const colorFromHex = (hex: string): ColorValue => {
  const normalized = normalizeHex(hex);
  const rgb = hexToRgb(normalized);
  const hsl = rgbToHsl(rgb);

  return {
    hex: normalized,
    ...rgb,
    ...hsl,
  };
};
