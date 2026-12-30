import { CABS, type AmpInfo } from './catalog';
import type { Key } from './i18n';

export interface RigSettings {
  gain: number;
  eq: number[];
  reverb: number;
  delay: number;
  time: number;
}

export interface RigTextAmp extends Pick<AmpInfo, 'name' | 'setting'> {
  tone?: { url?: string };
}

export interface SettingsTextDeps {
  t: (key: Key, ...args: (string | number)[]) => string;
  num: (x: number, digits?: number) => string;
}

/** Amp name as shown on screen and in the settings text. */
export function ampText(a: RigTextAmp, t: SettingsTextDeps['t']): string {
  return a.setting ? `${a.name}, ${t(a.setting === 'low' ? 'gainLow' : 'gainHigh')}` : a.name;
}

/** Plain-text copy of the rig used by "Copy settings" and the exported zip. Keeps no DOM state. */
export function formatSettingsText(
  title: string,
  a: RigTextAmp,
  cabId: string,
  s: RigSettings,
  { t, num }: SettingsTextDeps,
): string {
  const line = (k: Key, v: number) => `${t(k)}: ${v > 0 ? '+' : ''}${num(v)} dB`;
  const cab = CABS.find((c) => c.id === cabId)?.name ?? t('noCab');
  return [
    title,
    `${ampText(a, t)} (NAM A2)${a.tone ? ` ${a.tone.url}` : ''}`,
    `${t('cab')}: ${cab}`,
    line('drive', s.gain),
    `${line('bass', s.eq[0])} (120 Hz)`,
    `${line('lowmid', s.eq[1])} (350 Hz)`,
    `${line('mid', s.eq[2])} (900 Hz)`,
    `${line('treble', s.eq[3])} (2.4 kHz)`,
    `${line('presence', s.eq[4])} (4.5 kHz)`,
    `${t('reverb')}: ${Math.round(s.reverb * 100)}%`,
    ...(s.delay > 0 ? [`${t('delay')}: ${Math.round(s.delay * 100)}%, ${Math.round(s.time * 1000)} ms`] : []),
  ].join('\n');
}
