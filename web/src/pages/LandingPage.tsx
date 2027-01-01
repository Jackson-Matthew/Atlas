import { Link } from "react-router";
import { MdDirectionsBike, MdDirectionsRun, MdPool } from "react-icons/md";
import Footer from "@/components/Footer";
import Logo from "@/components/Logo";
import { PageHeader } from "@/components/PageHeader";
import Polaroid from "@/components/Polaroid";
import { RopeClimber, TennisPlayer } from "@/components/SportIcons";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import BackgroundVideos from "@/components/BackgroundVideos";
import Wordmark from "@/components/WordMark";

const photos = [
  { image: "/images/run.jpg", label: "Run", left: 1, top: 2, width: 41, rotate: -6 },
  { image: "/images/climb.jpg", label: "Climb", left: 58, top: 8, width: 41, rotate: 6 },
  { image: "/images/cycle.jpg", label: "Cycle", left: 2.5, top: 35, width: 41, rotate: -2 },
  { image: "/images/swim.jpg", label: "Swim", left: 57.5, top: 43, width: 41, rotate: 4 },
  { image: "/images/tennis.jpg", label: "Tennis", left: 1, top: 67, width: 41, rotate: 5 },
];

const icons = [
  { Icon: MdDirectionsRun, left: 50, top: 1, rotate: 5 },
  { Icon: RopeClimber, left: 56, top: 22.5, rotate: 0 },
  { Icon: MdDirectionsBike, left: 50, top: 42.5, rotate: 11 },
  { Icon: MdPool, left: 51, top: 61.5, rotate: -35 },
  { Icon: TennisPlayer, left: 47.5, top: 77.2, rotate: 18 },
];

const pins = [
  [138, 12],
  [502, 48],
  [149, 222],
  [499, 260],
  [138, 402],
];

const stringPath = [
  "M138 12 C185 16 215 4 259 4 S365 10 408 15 S485 28 502 48",
  "C475 52 430 50 405 48 S372 68 372 100 S364 140 362 160 S345 208 310 212 S200 214 149 222",
  "C155 238 185 243 215 244 S295 248 327 256 S400 246 440 250 S482 252 499 260",
  "C500 280 470 284 438 288 S385 302 350 332 S300 355 285 378 S235 414 205 413 S155 408 138 402",
  "C165 432 190 444 221 450 S275 456 300 464 S365 492 395 510 S430 526 452 526",
].join(" ");

const pill = "h-11 w-full rounded-full text-base";

export default function LandingPage() {
  return (
    <>
      <div className="flex min-h-svh flex-col overflow-x-hidden lg:h-svh lg:min-h-[600px]">
        <PageHeader />

        <main className="grid min-h-0 flex-1 lg:grid-cols-2">
          <section className="relative flex min-h-[620px] items-center justify-center p-6 lg:min-h-0">
            <div className="absolute inset-0 [mask-image:linear-gradient(to_bottom,black_80%,transparent)] lg:right-[-30%] lg:[mask-image:linear-gradient(to_right,black_90%,transparent)]">
              <BackgroundVideos videos={["/videos/landing-1.mp4", "/videos/landing-2.mp4", "/videos/landing-3.mp4"]} />
            </div>

            <div className="relative flex w-full max-w-md flex-col justify-center gap-10 rounded-3xl border border-white/60 bg-white/70 px-8 py-12 text-center text-foreground shadow-2xl backdrop-blur-md lg:min-h-[68%]">
              <div>
                <h1 className="text-4xl font-bold">
                  Welcome to <Wordmark className="h-[0.9em] align-baseline translate-y-[0.1em]" />
                </h1>
                <p className="mt-3 text-lg font-medium">
                  Atlas is an outdoor and fitness app that lets you track activities, share routes and connect with other adventurers.
                </p>
              </div>

              <div className="flex flex-col gap-3">
                <Button
                  variant="outline"
                  className={cn(pill, "text-primary")}
                >
                  <GoogleIcon className="size-4" />
                  Sign up with Google
                </Button>
                <Link
                  to="/signup"
                  className={cn(buttonVariants(), pill, "bg-gold text-primary hover:bg-gold/85")}
                >
                  Sign up with email
                </Link>
                <Link to="/login" className={cn(buttonVariants(), pill)}>
                  Already joined Atlas? Log in
                </Link>
              </div>
            </div>
          </section>

          <section className="relative min-h-0 px-6 py-12 lg:py-7">
            <div className="flex h-full items-center justify-center lg:[container-type:size]">
              <div className="relative aspect-[16/15] w-full max-w-xl lg:w-[min(100cqw,106cqh)] lg:max-w-none">
                {photos.map((photo) => (
                  <Polaroid key={photo.label} {...photo} />
                ))}

                <svg
                  viewBox="0 0 640 600"
                  className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
                  aria-hidden="true"
                >
                  <path d={stringPath} fill="none" className="stroke-primary" strokeWidth="2.5" />
                  {pins.map(([x, y]) => (
                    <circle
                      key={`${x}-${y}`}
                      cx={x}
                      cy={y}
                      r="6"
                      className="fill-gold stroke-primary"
                    />
                  ))}
                </svg>

                {icons.map(({ Icon, left, top, rotate }) => (
                  <Icon
                    key={top}
                    className="absolute h-auto w-[6%] -translate-x-1/2 -translate-y-full text-primary"
                    style={{ left: `${left}%`, top: `${top}%`, transform: `rotate(${rotate}deg)` }}
                    aria-hidden="true"
                  />
                ))}

                <Logo className="absolute top-[80%] left-[72%] w-[14%]" />
              </div>
            </div>
          </section>
        </main>
      </div>

      <Footer />
    </>
  );
}
function GoogleIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.63z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z"
      />
    </svg>
  );
}