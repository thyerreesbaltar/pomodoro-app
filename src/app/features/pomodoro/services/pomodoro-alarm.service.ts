import { Injectable } from '@angular/core';
import { AlarmSoundId } from '../models/pomodoro.model';

@Injectable({
  providedIn: 'root',
})
export class PomodoroAlarmService {
  private audioContext: AudioContext | null = null;

  play(soundId: AlarmSoundId): void {
    if (soundId === 'mute') {
      return;
    }

    const ctx = this.getAudioContext();
    if (!ctx) {
      return;
    }

    if (ctx.state === 'suspended') {
      void ctx.resume();
    }

    switch (soundId) {
      case 'bell':
        this.playBell(ctx);
        break;
      case 'chime':
        this.playChime(ctx);
        break;
      case 'marimba':
        this.playMarimba(ctx);
        break;
      case 'digital':
        this.playDigital(ctx);
        break;
    }
  }

  private getAudioContext(): AudioContext | null {
    if (this.audioContext) {
      return this.audioContext;
    }

    if (typeof window === 'undefined') {
      return null;
    }

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;

    if (!AudioCtx) {
      return null;
    }

    try {
      this.audioContext = new AudioCtx();
      return this.audioContext;
    } catch {
      return null;
    }
  }

  private playBell(ctx: AudioContext): void {
    const now = ctx.currentTime;
    const notes = [528, 792, 1056];
    const strikeOffsets = [0, 1.2, 2.4];

    strikeOffsets.forEach((strikeOffset) => {
      notes.forEach((freq, index) => {
        this.scheduleTone(ctx, {
          frequency: freq,
          type: 'sine',
          startTime: now + strikeOffset + index * 0.08,
          duration: 2.25,
          peakGain: 0.22 / (index + 1),
        });
      });
    });
  }

  private playChime(ctx: AudioContext): void {
    const now = ctx.currentTime;
    const sequence = [
      { freq: 587.33, offset: 0, duration: 0.6 },
      { freq: 783.99, offset: 0.22, duration: 0.65 },
      { freq: 987.77, offset: 0.44, duration: 0.7 },
      { freq: 1174.66, offset: 0.66, duration: 1.0 },
      { freq: 783.99, offset: 1.25, duration: 0.65 },
      { freq: 987.77, offset: 1.48, duration: 0.75 },
      { freq: 1174.66, offset: 1.72, duration: 0.9 },
      { freq: 1567.98, offset: 1.96, duration: 1.1 },
      { freq: 987.77, offset: 2.25, duration: 0.7 },
      { freq: 1174.66, offset: 2.48, duration: 0.8 },
      { freq: 1567.98, offset: 2.72, duration: 0.95 },
      { freq: 1975.53, offset: 2.96, duration: 1.36 },
    ];

    sequence.forEach((item) => {
      this.scheduleTone(ctx, {
        frequency: item.freq,
        type: 'triangle',
        startTime: now + item.offset,
        duration: item.duration,
        peakGain: 0.2,
      });
    });
  }

  private playMarimba(ctx: AudioContext): void {
    const now = ctx.currentTime;
    const cycleOffsets = [0, 0.95, 1.9, 2.85];
    const pattern = [
      { freq: 392.0, offset: 0, duration: 0.24 },
      { freq: 440.0, offset: 0.14, duration: 0.24 },
      { freq: 523.25, offset: 0.28, duration: 0.28 },
      { freq: 659.25, offset: 0.44, duration: 0.6 },
    ];

    cycleOffsets.forEach((cycleOffset, cycleIdx) => {
      pattern.forEach((item, idx) => {
        const isFinalNote = cycleIdx === cycleOffsets.length - 1 && idx === pattern.length - 1;
        this.scheduleTone(ctx, {
          frequency: item.freq,
          type: 'sine',
          startTime: now + cycleOffset + item.offset,
          duration: isFinalNote ? 1.0 : item.duration,
          peakGain: 0.28,
        });
      });
    });
  }

  private playDigital(ctx: AudioContext): void {
    const now = ctx.currentTime;
    const groupOffsets = [0, 0.81, 1.62, 2.44, 3.25];
    const pulseOffsets = [0, 0.16, 0.32];

    groupOffsets.forEach((groupOffset) => {
      pulseOffsets.forEach((pulseOffset) => {
        this.scheduleTone(ctx, {
          frequency: 880,
          type: 'square',
          startTime: now + groupOffset + pulseOffset,
          duration: 0.11,
          peakGain: 0.12,
        });
      });
    });
  }

  private scheduleTone(
    ctx: AudioContext,
    options: {
      frequency: number;
      type: OscillatorType;
      startTime: number;
      duration: number;
      peakGain: number;
    },
  ): void {
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();

    oscillator.type = options.type;
    oscillator.frequency.setValueAtTime(options.frequency, options.startTime);

    gainNode.gain.setValueAtTime(0.0001, options.startTime);
    gainNode.gain.exponentialRampToValueAtTime(options.peakGain, options.startTime + 0.015);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, options.startTime + options.duration);

    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);

    oscillator.start(options.startTime);
    oscillator.stop(options.startTime + options.duration + 0.02);
  }
}
