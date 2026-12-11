"use client";

import { useRef, useState, type CSSProperties } from "react";

type Props = {
  src?: string;
  /** Что играет — для aria-label */
  name: string;
  labels: { play: string; pause: string; audioSoon: string; seek: string };
};

const time = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

/** Play / pause + полоска перемотки для одного трека. Без файла (или если он не загрузился) — «скоро». */
export function CasePlayer({ src, name, labels }: Props) {
  const audio = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [duration, setDuration] = useState(0);
  const [failed, setFailed] = useState(false);

  if (!src || failed) return <p className="player player--empty">{labels.audioSoon}</p>;

  // События audio могли прийти до гидрации (HTML отдан сервером) — подхватываем состояние при монтировании
  const attach = (el: HTMLAudioElement | null) => {
    audio.current = el;
    if (!el) return;
    if (el.readyState >= 1) setDuration(el.duration);
    if (el.error) setFailed(true);
  };

  const toggle = () => {
    const el = audio.current;
    if (!el) return;
    if (el.paused) el.play().catch(() => {});
    else el.pause();
  };

  // Одновременно играет только один трек
  const handlePlay = () => {
    document.querySelectorAll("audio").forEach((other) => {
      if (other !== audio.current) other.pause();
    });
    setPlaying(true);
  };

  return (
    <div className="player">
      <button
        type="button"
        className="player__button"
        onClick={toggle}
        aria-label={`${playing ? labels.pause : labels.play}: ${name}`}
      >
        <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" fill="currentColor">
          {playing ? <path d="M3 2h4v12H3zM9 2h4v12H9z" /> : <path d="M4 2l10 6-10 6z" />}
        </svg>
      </button>
      <input
        type="range"
        className="player__bar"
        min={0}
        max={duration || 1}
        step="any"
        value={Math.min(elapsed, duration || 1)}
        disabled={!duration}
        onChange={(e) => {
          const t = Number(e.target.value);
          setElapsed(t);
          if (audio.current) audio.current.currentTime = t;
        }}
        style={{ "--fill": duration ? `${(elapsed / duration) * 100}%` : "0%" } as CSSProperties}
        aria-label={`${labels.seek}: ${name}`}
        aria-valuetext={`${time(elapsed)} / ${time(duration)}`}
      />
      <span className="player__time">
        {time(elapsed)} / {time(duration)}
      </span>
      {/* preload="metadata": тянем только заголовок (длительность), сам файл — по нажатию */}
      <audio
        ref={attach}
        src={src}
        preload="metadata"
        onPlay={handlePlay}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(e) => setElapsed(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onError={() => setFailed(true)}
      />
    </div>
  );
}
