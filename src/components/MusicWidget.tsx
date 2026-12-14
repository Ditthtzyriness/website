"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, Radio } from "lucide-react";

// Loop akor lo-fi yang disintesis langsung via Web Audio API
// (tanpa file audio eksternal — tidak ada asset yang bisa broken).
const CHORDS: number[][] = [
  [174.61, 220.0, 261.63, 329.63], // Fmaj7
  [164.81, 196.0, 246.94, 293.66], // Em7
  [146.83, 174.61, 220.0, 261.63], // Dm7
  [130.81, 164.81, 196.0, 246.94], // Cmaj7
];

const BAR_DELAYS = [0, 0.15, 0.3, 0.45, 0.6, 0.75, 0.9, 1.05];

export default function MusicWidget() {
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const stepRef = useRef(0);

  const playChord = (ctx: AudioContext, notes: number[]) => {
    const now = ctx.currentTime;
    const master = ctx.createGain();
    master.gain.value = 0.06;
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 1200;
    master.connect(filter).connect(ctx.destination);

    notes.forEach((freq, i) => {
      // Pad akor lembut
      const osc = ctx.createOscillator();
      osc.type = "triangle";
      osc.frequency.value = freq;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0, now);
      g.gain.linearRampToValueAtTime(i === 0 ? 0.9 : 0.5, now + 0.4);
      g.gain.exponentialRampToValueAtTime(0.001, now + 2.3);
      osc.connect(g).connect(master);
      osc.start(now);
      osc.stop(now + 2.5);
    });

    // Nada bass
    const bass = ctx.createOscillator();
    bass.type = "sine";
    bass.frequency.value = notes[0] / 2;
    const bg = ctx.createGain();
    bg.gain.setValueAtTime(0, now);
    bg.gain.linearRampToValueAtTime(0.8, now + 0.3);
    bg.gain.exponentialRampToValueAtTime(0.001, now + 2.3);
    bass.connect(bg).connect(master);
    bass.start(now);
    bass.stop(now + 2.5);
  };

  const start = () => {
    try {
      const AudioCtx =
        window.AudioContext ??
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) {
        setError(true);
        return;
      }
      if (!ctxRef.current) ctxRef.current = new AudioCtx();
      const ctx = ctxRef.current;
      void ctx.resume();
      playChord(ctx, CHORDS[stepRef.current % CHORDS.length]);
      stepRef.current += 1;
      timerRef.current = setInterval(() => {
        if (!ctxRef.current) return;
        playChord(ctxRef.current, CHORDS[stepRef.current % CHORDS.length]);
        stepRef.current += 1;
      }, 2400);
      setPlaying(true);
    } catch {
      setError(true);
    }
  };

  const stop = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (ctxRef.current) void ctxRef.current.suspend();
    setPlaying(false);
  };

  // Bersihkan audio saat komponen unmount (drawer ditutup)
  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      void ctxRef.current?.close();
    };
  }, []);

  return (
    <div
      className={`rounded-2xl border-2 border-ink bg-white p-4 shadow-hard-sm ${
        playing ? "" : "eq-paused"
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border-2 border-ink bg-mint">
            <Radio className="h-4 w-4" strokeWidth={2.5} />
          </span>
          <div>
            <p className="font-display text-sm font-bold uppercase tracking-tight">
              Mini Music Player
            </p>
            <p className="font-mono text-[10px] text-ink/60">
              lo-fi synth loop · 24/7
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={playing ? stop : start}
          aria-label={playing ? "Pause musik" : "Putar musik"}
          className="press flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-ink bg-sun shadow-hard-sm hover:shadow-hard"
        >
          {playing ? (
            <Pause className="h-4 w-4" strokeWidth={2.5} />
          ) : (
            <Play className="ml-0.5 h-4 w-4" strokeWidth={2.5} />
          )}
        </button>
      </div>

      {/* Visualizer */}
      <div className="mt-3 flex h-10 items-end gap-1 rounded-xl border-2 border-ink bg-cream px-2 py-1.5">
        {BAR_DELAYS.map((delay, i) => (
          <span
            key={i}
            className="eq-bar h-full w-full rounded-sm bg-ink/80"
            style={{
              animationDelay: `${delay}s`,
              animationDuration: `${0.7 + (i % 3) * 0.15}s`,
            }}
          />
        ))}
      </div>

      {error && (
        <p className="mt-2 font-mono text-[10px] font-bold text-coral">
          Audio tidak didukung browser ini.
        </p>
      )}
    </div>
  );
}
