'use client';

import { useEffect, useRef, useState } from 'react';

export default function YouTubeHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isReady, setIsReady] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const playerRef = useRef<any>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const loadScript = () => {
      return new Promise<void>((resolve) => {
        if (document.getElementById('youtube-iframe-api')) {
          resolve();
          return;
        }
        const tag = document.createElement('script');
        tag.id = 'youtube-iframe-api';
        tag.src = 'https://www.youtube.com/iframe_api';
        const firstScriptTag = document.getElementsByTagName('script')[0];
        firstScriptTag.parentNode?.insertBefore(tag, firstScriptTag);

        (window as any).onYouTubeIframeAPIReady = () => {
          resolve();
        };
      });
    };

    const createPlayer = () => {
      const YT = (window as any).YT;
      if (!YT || !containerRef.current) return;

      const player = new YT.Player(containerRef.current, {
        videoId: 'MlmLbAyKvbM',
        playerVars: {
          autoplay: 1,
          mute: 1,
          controls: 0,
          modestbranding: 1,
          rel: 0,
          showinfo: 0,
          iv_load_policy: 3,
          disablekb: 1,
          loop: 1,
          playlist: 'MlmLbAyKvbM',
          playsinline: 1,
        },
        events: {
          onReady: () => {
            setIsReady(true);
            player.playVideo();
          },
          onStateChange: (event: any) => {
            if (event.data === YT.PlayerState.PLAYING) {
              setIsPlaying(true);
            }
          },
        },
      });

      playerRef.current = player;
    };

    loadScript().then(() => {
      const YT = (window as any).YT;
      if (YT && YT.Player) {
        createPlayer();
      } else {
        (window as any).onYouTubeIframeAPIReady = createPlayer;
      }
    });

    return () => {
      if (playerRef.current) {
        playerRef.current.destroy();
      }
    };
  }, []);

  return (
    <div className="absolute inset-0 z-0 overflow-hidden">
      {/* YouTube player container */}
      <div
        ref={containerRef}
        className="absolute w-[300%] h-[300%] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
      />

      {/* Solid black overlay that hides until video is actually playing */}
      <div
        className="absolute inset-0 z-[3] bg-base transition-opacity duration-[1500ms] ease-out pointer-events-none"
        style={{ opacity: isPlaying ? 0 : 1 }}
      />

      {/* Gradient overlay for text readability */}
      <div
        className="absolute inset-0 z-[2] bg-gradient-to-b from-base/90 via-base/70 to-base/95 pointer-events-none"
      />
    </div>
  );
}
