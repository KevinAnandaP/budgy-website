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
      className="relative h-[68vh] min-h-[420px] w-full overflow-hidden bg-[#050608] text-white sm:h-[82vh]"
    >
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
        className="h-full w-full object-cover opacity-85"
      />

      {/* Cinematic warm-amber & cobalt dark vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050608] via-transparent to-[#050608]/55"
      />

      {/* Split editorial kinetic typography (echoing Buttermax video banner) */}
      <div className="pointer-events-none absolute inset-x-0 top-1/2 flex -translate-y-1/2 items-center justify-between px-5 sm:px-10">
        <p className="text-xl font-black uppercase leading-none tracking-[-0.04em] text-white/90 sm:text-4xl">
          OFFLINE,
          <br />
          EVERYDAY
        </p>
        <p
          aria-hidden="true"
          className="hidden scale-x-[-1] text-right text-4xl font-black uppercase leading-none tracking-[-0.04em] text-[#ffd600]/45 blur-[0.8px] md:block"
        >
          OFFLINE,
          <br />
          EVERYDAY
        </p>
      </div>

      {/* Bottom controls (R-39 pause/mute accessibility, z-20 stays above shared WebGL canvas) */}
      <div className="absolute inset-x-0 bottom-5 z-20 mx-auto flex max-w-[1440px] items-center justify-between px-5 sm:px-8">
        <span className="text-xs font-bold uppercase tracking-[0.14em] text-white/80">
          Budgy Launch Reel · 60 fps
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? 'Pause motion reel' : 'Play motion reel'}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-white/25 bg-black/60 px-4 text-xs font-bold uppercase tracking-wide text-white backdrop-blur-md transition-colors hover:bg-white hover:text-[#0a0b0e]"
          >
            {isPlaying ? <Pause className="h-3.5 w-3.5" aria-hidden="true" /> : <Play className="h-3.5 w-3.5" aria-hidden="true" />}
            <span>{isPlaying ? 'Pause' : 'Play'}</span>
          </button>
          <button
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? 'Unmute motion reel' : 'Mute motion reel'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/60 text-white backdrop-blur-md transition-colors hover:bg-white hover:text-[#0a0b0e]"
          >
            {isMuted ? <VolumeX className="h-4 w-4" aria-hidden="true" /> : <Volume2 className="h-4 w-4" aria-hidden="true" />}
          </button>
        </div>
      </div>
    </section>
  );
}
