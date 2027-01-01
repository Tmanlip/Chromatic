import {
  colorFromHex,
  hexToHsl,
  hexToRgb,
  hslToHex,
  hslToRgb,
  normalizeHex,
  rgbToHex,
  rgbToHsl,
} from './conversions';

describe('HEX and RGB conversions', () => {
  test('normalizes short and long HEX values', () => {
    expect(normalizeHex('#abc')).toBe('#AABBCC');
  });

  test('converts common and boundary RGB values', () => {
    expect(hexToRgb('#000000')).toEqual({ r: 0, g: 0, b: 0 });
    expect(hexToRgb('#FFFFFF')).toEqual({ r: 255, g: 255, b: 255 });
    expect(rgbToHex({ r: 255, g: 0, b: 128 })).toBe('#FF0080');
  });

  test('rejects malformed HEX and out-of-range RGB', () => {
    expect(() => normalizeHex('#12')).toThrow(RangeError);
    expect(() => normalizeHex('#GGGGGG')).toThrow(RangeError);
    expect(() => rgbToHex({ r: 256, g: 0, b: 0 })).toThrow(RangeError);
    expect(() => rgbToHex({ r: 1.5, g: 0, b: 0 })).toThrow(RangeError);
  });
});

describe('RGB and HSL conversions', () => {
  test('converts black, white and pure red', () => {
    expect(rgbToHsl({ r: 0, g: 0, b: 0 })).toEqual({ h: 0, s: 0, l: 0 });
    expect(rgbToHsl({ r: 255, g: 255, b: 255 })).toEqual({ h: 0, s: 0, l: 100 });
    expect(rgbToHsl({ r: 255, g: 0, b: 0 })).toEqual({ h: 0, s: 100, l: 50 });
  });

  test('converts pure hues and recovers RGB', () => {
    expect(hslToRgb({ h: 120, s: 100, l: 50 })).toEqual({ r: 0, g: 255, b: 0 });
    expect(hslToRgb({ h: 240, s: 100, l: 50 })).toEqual({ r: 0, g: 0, b: 255 });
    expect(hexToHsl('#00FF00')).toEqual({ h: 120, s: 100, l: 50 });
    expect(hslToHex({ h: 0, s: 100, l: 50 })).toBe('#FF0000');
  });

  test('converts and round-trips common values', () => {
    expect(rgbToHex(hslToRgb({ h: 210, s: 50, l: 40 }))).toBe('#336699');
    expect(hexToRgb(hslToHex({ h: 210, s: 50, l: 40 }))).toEqual({
      r: 51,
      g: 102,
      b: 153,
    });
  });

  test('rejects out-of-range HSL', () => {
    expect(() => hslToRgb({ h: 361, s: 100, l: 50 })).toThrow(RangeError);
    expect(() => hslToRgb({ h: 0, s: -1, l: 50 })).toThrow(RangeError);
    expect(() => hslToRgb({ h: 0, s: 100, l: 101 })).toThrow(RangeError);
  });
});

describe('ColorValue', () => {
  test('creates a complete value from a short HEX', () => {
    expect(colorFromHex('#fa0')).toEqual({
      hex: '#FFAA00',
      r: 255,
      g: 170,
      b: 0,
      h: 40,
      s: 100,
      l: 50,
    });
  });
});
