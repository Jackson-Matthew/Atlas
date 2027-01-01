import { useEffect, useRef, useState } from "react";
import Footer from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import Wordmark from "@/components/WordMark";

const videos = [
  "/videos/video-1.mp4",
  "/videos/video-2.mp4",
  "/videos/video-3.mp4",
  "/videos/video-4.mp4",
];

const FADE_SECONDS = 1.5;

export default function DownloadPage() {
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
      <div className="flex min-h-svh flex-col bg-background">
        <PageHeader />

        <main className="relative isolate flex flex-1 items-center justify-center overflow-hidden bg-black px-6 py-20 text-center text-white">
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
              onTimeUpdate={(e) => {
                const { duration, currentTime } = e.currentTarget;
                if (duration - currentTime <= FADE_SECONDS) showNext(i);
              }}
              onEnded={() => showNext(i)}
              onPlaying={() => setReady(true)}
              className={`absolute inset-0 -z-20 h-full w-full object-cover transition-opacity duration-[1500ms] ease-in-out ${
  ready && i === index ? "opacity-100" : "opacity-0"
}`}
            />
          ))}
          <div className="absolute inset-0 -z-10 bg-black/55" />

          <div className="mx-auto max-w-3xl space-y-8">
            <h1 className="text-4xl font-bold tracking-tight text-balance sm:text-6xl">
              Ready to Adventure? Take <Wordmark className="h-[0.8em]" /> with you.
            </h1>
            <p className="mx-auto max-w-2xl text-lg leading-relaxed text-white/90">
              Track sessions, share your routes and connect with other adventurers.
            </p>

            <div className="flex flex-col items-center gap-4">
              <div className="flex flex-wrap items-center justify-center gap-4">
                {/* Google's image has built-in padding, hence the larger height */}
                <img
                  src="https://play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png"
                  alt="Get it on Google Play"
                  className="-mx-2.5 h-[60px] w-auto"
                />
                <img
                  src="https://tools.applemediaservices.com/api/badges/download-on-the-app-store/black/en-us?size=250x83"
                  alt="Download on the App Store"
                  className="h-10 w-auto"
                />
              </div>
            </div>
          </div>
        </main>
      </div>
      <Footer />
    </>
  );
}