import { Link } from "react-router";
import {
  MdDirectionsBike,
  MdDirectionsRun,
  MdHiking,
  MdPool,
  MdSportsTennis,
} from "react-icons/md";
import Logo from "@/components/Logo";
import Polaroid from "@/components/Polaroid";
import Footer from "@/components/Footer";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const photos = [
  { image: "/images/run.jpg", label: "Run", left: 1, top: 2, width: 41, rotate: -6 },
  { image: "/images/climb.jpg", label: "Climb", left: 58, top: 8, width: 41, rotate: 6 },
  { image: "/images/cycle.jpg", label: "Cycle", left: 2.5, top: 35, width: 41, rotate: -2 },
  { image: "/images/swim.jpg", label: "Swim", left: 57.5, top: 43, width: 41, rotate: 4 },
  { image: "/images/tennis.jpg", label: "Tennis", left: 1, top: 67, width: 41, rotate: 5 },
];

const icons = [
  { Icon: MdDirectionsRun, left: 50, top: 2 },
  { Icon: MdHiking, left: 51, top: 22.5 },
  { Icon: MdDirectionsBike, left: 51, top: 36 },
  { Icon: MdPool, left: 51, top: 55.5 },
  { Icon: MdSportsTennis, left: 51, top: 77 },
];

const pins = [
  [138, 12],
  [502, 48],
  [147, 210],
  [499, 258],
  [138, 402],
];

const stringPath = [
  "M138 12 C185 30 230 -2 290 10 S430 30 502 48",
  "C485 110 400 110 330 140 S200 160 147 210",
  "C210 228 260 200 325 222 S440 230 499 258",
  "C480 320 400 310 325 340 S190 360 138 402",
  "C200 400 240 455 310 465 S400 540 461 525",
].join(" ");

const pill = "h-11 w-full rounded-full text-base";

export default function LandingPage() {
  return (
    <>
      <div className="flex min-h-svh flex-col overflow-x-hidden lg:h-svh lg:min-h-[600px]">
        <header className="grid shrink-0 items-center justify-items-center gap-4 px-6 pb-3 md:grid-cols-[1fr_auto_1fr] md:px-12">
          <Link to="/" className="flex items-center gap-4 md:justify-self-start">
            <Logo className="mt-3 size-12" />
            <span className="rounded-b-3xl border border-t-0 bg-card px-8 pt-4 pb-3 text-2xl font-bold text-primary">
              Atlas
            </span>
          </Link>
          <nav className="flex gap-6 text-sm font-medium text-primary md:gap-12 md:text-base">
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/download">Download Atlas</Link>
          </nav>
        </header>

        <main className="grid min-h-0 flex-1 lg:grid-cols-2">
          <section className="relative flex min-h-[620px] items-center justify-center p-6 lg:min-h-0">
            <div className="absolute inset-0 [mask-image:linear-gradient(to_bottom,black_80%,transparent)] lg:right-[-30%] lg:[mask-image:linear-gradient(to_right,black_60%,transparent)]">
              <img src="/images/hero.jpg" alt="" className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-black/25" />
            </div>

            <div className="relative flex w-full max-w-md flex-col justify-center gap-10 rounded-3xl border border-white/60 bg-white/70 px-8 py-12 text-center text-foreground shadow-2xl backdrop-blur-md lg:min-h-[68%]">
              <div>
                <h1 className="text-4xl font-bold">
                  Welcome to <span className="text-primary">Atlas</span>!
                </h1>
                <p className="mt-3 text-lg font-medium">
                  Ready to start your next adventure?
                </p>
                <p className="mt-3 text-sm text-foreground/80">
                  Atlas keeps your runs, climbs, rides, swims and matches in one
                  place, so you can see how far you've come.
                </p>
              </div>

              <div className="flex flex-col gap-3">
                <Button
                  variant="outline"
                  className={cn(pill, "text-primary disabled:opacity-70")}
                  disabled
                >
                  Sign up with Google (soon)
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

                {icons.map(({ Icon, left, top }) => (
                  <Icon
                    key={top}
                    className="absolute h-auto w-[5%] -translate-x-1/2 -translate-y-full text-primary"
                    style={{ left: `${left}%`, top: `${top}%` }}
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