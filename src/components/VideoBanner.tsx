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
      className="relative bg-[#2457db] px-5 py-10 text-white sm:px-8 sm:py-14"
    >
      <div className="mx-auto max-w-[1040px]">
        {/* Crisp rounded 16:9 frame — keeps entire video uncropped and compact */}
        <div className="relative overflow-hidden rounded-[20px] border border-white/25 bg-[#050608] shadow-[0_28px_70px_rgba(5,6,8,0.4)] sm:rounded-[28px]">
          <div className="aspect-video w-full">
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
              className="h-full w-full object-contain"
            />
          </div>

          {/* Slim caption & controls footer below video so nothing obscures footage */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#0a0c12] px-4 py-3 sm:px-6">
            <div className="flex items-center gap-2.5">
              <span className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#60a5fa]">
                Launch Reel
              </span>
              <span className="text-xs text-white/65">· 60 fps · Captured on Budgy</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={togglePlay}
                aria-label={isPlaying ? 'Pause motion reel' : 'Play motion reel'}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-white/25 bg-white/5 px-3.5 text-xs font-bold uppercase tracking-wide text-white transition-colors hover:bg-white hover:text-[#0a0b0e]"
              >
                {isPlaying ? <Pause className="h-3.5 w-3.5" aria-hidden="true" /> : <Play className="h-3.5 w-3.5" aria-hidden="true" />}
                <span>{isPlaying ? 'Pause' : 'Play'}</span>
              </button>
              <button
                type="button"
                onClick={toggleMute}
                aria-label={isMuted ? 'Unmute motion reel' : 'Mute motion reel'}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/5 text-white transition-colors hover:bg-white hover:text-[#0a0b0e]"
              >
                {isMuted ? <VolumeX className="h-4 w-4" aria-hidden="true" /> : <Volume2 className="h-4 w-4" aria-hidden="true" />}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
