import { useEffect, useRef, useState } from "react";

const FADE_SECONDS = 1.5;

export default function BackgroundVideos({ videos }: { videos: string[] }) {
  const [index, setIndex] = useState(0);
  const [ready, setReady] = useState(false);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  useEffect(() => {
    const video = videoRefs.current[index];
    if (!video) return;
    video.currentTime = 0;
    void video.play();
  }, [index]);

  const showNext = (i: number) => {
    if (i === index) setIndex((i + 1) % videos.length);
  };

  return (
    <>
      {videos.map((src, i) => (
        <video
          key={src}
          ref={(el) => {
            videoRefs.current[i] = el;
          }}
          src={src}
          muted
          playsInline
          preload="auto"
          loop={videos.length === 1}
          onPlaying={() => setReady(true)}
          onTimeUpdate={(e) => {
            const { duration, currentTime } = e.currentTarget;
            if (duration - currentTime <= FADE_SECONDS) showNext(i);
          }}
          onEnded={() => showNext(i)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1500ms] ease-in-out ${
            ready && i === index ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
    </>
  );
}