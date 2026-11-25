export type PomodoroMode = 'pomodoro' | 'short' | 'long';

export type AlarmSoundId = 'bell' | 'chime' | 'digital' | 'marimba' | 'mute';

export interface AlarmSoundConfig {
  id: AlarmSoundId;
  label: string;
  description: string;
}

export interface PomodoroModeConfig {
  id: PomodoroMode;
  label: string;
  minutes: number;
  note: string;
}

export type PomodoroDurations = Record<PomodoroMode, number>;

export const POMODORO_MODES: readonly PomodoroModeConfig[] = [
  { id: 'pomodoro', label: 'Pomodoro', minutes: 25, note: 'hora de focar' },
  { id: 'short', label: 'Pausa curta', minutes: 5, note: 'respire um pouco' },
  { id: 'long', label: 'Pausa Longa', minutes: 15, note: 'recarregue as energias' },
];

export const ALARM_SOUNDS: readonly AlarmSoundConfig[] = [
  { id: 'bell', label: 'Sino Zen', description: 'Acorde suave e relaxante' },
  { id: 'chime', label: 'Carrilhão Cristal', description: 'Notas agudas luminosas' },
  { id: 'marimba', label: 'Marimba Quente', description: 'Toque acústico acolhedor' },
  { id: 'digital', label: 'Bipe Clássico', description: 'Alarme digital de pulso' },
  { id: 'mute', label: 'Silencioso', description: 'Apenas aviso visual' },
];

export const DEFAULT_DURATIONS: PomodoroDurations = {
  pomodoro: 25,
  short: 5,
  long: 15,
};
