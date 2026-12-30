import { describe, expect, it } from 'vitest';
import { CABS } from '../src/catalog';
import type { Key } from '../src/i18n';
import { ampText, formatSettingsText, type RigSettings, type SettingsTextDeps } from '../src/settings-text';

const labels: Partial<Record<Key, string>> = {
  cab: 'Cab', noCab: 'No cab',
  drive: 'Drive', bass: 'Bass', lowmid: 'Low mids', mid: 'Mids', treble: 'Treble', presence: 'Presence',
  reverb: 'Reverb', delay: 'Delay', gainLow: 'gain low', gainHigh: 'gain high',
};
const t: SettingsTextDeps['t'] = (k) => labels[k] ?? k;
const num: SettingsTextDeps['num'] = (x) => (Number(x.toFixed(1)) || 0).toFixed(1);
const deps = { t, num };
const amp = { name: 'Marshall JCM800' };
const clean: RigSettings = { gain: 0, eq: [0, 0, 0, 0, 0], reverb: 0, delay: 0, time: 0.4 };

describe('formatSettingsText', () => {
  it('writes the whole rig in the same order and format as the exported file', () => {
    const rig: RigSettings = { gain: 3.5, eq: [1, -2, 0.5, 0, 9], reverb: 0.2, delay: 0.35, time: 0.412 };
    expect(formatSettingsText('Música & más', amp, 'mesa', rig, deps)).toBe([
      'Música & más',
      'Marshall JCM800 (NAM A2)',
      'Cab: Mesa 4x12',
      'Drive: +3.5 dB',
      'Bass: +1.0 dB (120 Hz)',
      'Low mids: -2.0 dB (350 Hz)',
      'Mids: +0.5 dB (900 Hz)',
      'Treble: 0.0 dB (2.4 kHz)',
      'Presence: +9.0 dB (4.5 kHz)',
      'Reverb: 20%',
      'Delay: 35%, 412 ms',
    ].join('\n'));
  });

  it('puts a plus sign only on positive dB values and a minus sign on negative ones', () => {
    const out = formatSettingsText('Calco', amp, 'celestion', { ...clean, gain: -3.5, eq: [-1, 0, 0, 0, 0] }, deps);
    expect(out).toContain('Drive: -3.5 dB');
    expect(out).toContain('Bass: -1.0 dB (120 Hz)');
    expect(out).toContain('Low mids: 0.0 dB (350 Hz)');
    expect(out).not.toContain('Drive: +');
  });

  it('adds the delay line only when delay is greater than zero', () => {
    const dry = formatSettingsText('Calco', amp, 'celestion', clean, deps);
    expect(dry).not.toContain('Delay');
    const wet = formatSettingsText('Calco', amp, 'celestion', { ...clean, delay: 0.125, time: 0.25 }, deps);
    expect(wet.split('\n').at(-1)).toBe('Delay: 13%, 250 ms');
    expect(formatSettingsText('Calco', amp, 'celestion', { ...clean, delay: -0.2 }, deps)).not.toContain('Delay');
  });

  it('names the cab and falls back to "No cab" for the none option', () => {
    expect(formatSettingsText('Calco', amp, 'none', clean, deps)).toContain('Cab: No cab');
    expect(formatSettingsText('Calco', amp, 'mesa', clean, deps)).toContain('Cab: Mesa 4x12');
    for (const c of CABS) expect(formatSettingsText('Calco', amp, c.id, clean, deps)).toContain(`Cab: ${c.name}`);
    expect(formatSettingsText('Calco', amp, 'unknown', clean, deps)).toContain('Cab: No cab');
  });

  it('uses the amp gain position name and tone link when present', () => {
    const paired = { name: 'Marshall 2204 1982', setting: 'low' as const, tone: { url: 'https://tone3000.com/x' } };
    expect(ampText(paired, t)).toBe('Marshall 2204 1982, gain low');
    expect(formatSettingsText('Calco', paired, 'none', clean, deps).split('\n')[1]).toBe('Marshall 2204 1982, gain low (NAM A2) https://tone3000.com/x');
  });

  it('takes the language labels from the text helpers', () => {
    const esLabels: Partial<Record<Key, string>> = { cab: 'Caja', noCab: 'Sin caja' };
    const es: SettingsTextDeps = { t: (k) => esLabels[k] ?? k, num };
    expect(formatSettingsText('Calco', amp, 'none', clean, es)).toContain('Caja: Sin caja');
  });
});
