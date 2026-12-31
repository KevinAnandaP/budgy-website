import { useEffect, useRef, useState } from 'react';
import { Pause, Play, Volume2, VolumeX } from 'lucide-react';

export function VideoBanner() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReduced) {
      video
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  }, []);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  return (
    <section
      id="reel"
      aria-label="Budgy launch motion reel"
      className="relative w-full bg-[#0a0b0e] py-10 text-white sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#98a0b2]">
              Motion Reel · 20s Product Tour
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-[-0.03em] text-white sm:text-3xl">
              From balance check to logged expense.
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? 'Pause motion reel' : 'Play motion reel'}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#252933] bg-[#14161b] px-4 text-sm font-medium text-white transition-colors hover:border-white/40 hover:bg-[#1c1f26]"
            >
              {isPlaying ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}
              <span>{isPlaying ? 'Pause' : 'Play'}</span>
            </button>

            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted ? 'Unmute motion reel' : 'Mute motion reel'}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#252933] bg-[#14161b] text-white transition-colors hover:border-white/40 hover:bg-[#1c1f26]"
            >
              {isMuted ? <VolumeX className="h-4 w-4" aria-hidden="true" /> : <Volume2 className="h-4 w-4" aria-hidden="true" />}
            </button>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-2xl border border-[#252933] bg-black shadow-2xl">
          <video
            ref={videoRef}
            src="/media/budgy-launch.mp4"
            width={1920}
            height={1080}
            muted={isMuted}
            loop
            playsInline
            preload="metadata"
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            className="aspect-video w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
