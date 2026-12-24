import { Link } from "react-router";
import Footer from "@/components/Footer";
import Logo from "@/components/Logo";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const pillars = [
  {
    title: "Track Activities",
    description:
      "Log runs, climbs, cycles, swims, and court sessions with clear distance, pace, and elevation metrics.",
  },
  {
    title: "Share Routes",
    description:
      "Publish favorite trails and loops, then explore routes mapped by other outdoor athletes.",
  },
  {
    title: "Connect",
    description:
      "Follow fellow adventurers, compare outings, and plan your next session together.",
  },
];

export default function AboutPage() {
  return (
    <>
      <div className="flex min-h-svh flex-col overflow-x-hidden bg-background text-foreground">
        <header className="grid shrink-0 items-center justify-items-center gap-4 px-6 py-3 md:grid-cols-[1fr_auto_1fr] md:px-12">
          <Link to="/" className="flex items-center gap-3 md:justify-self-start">
            <Logo className="size-12" />
            <span className="text-2xl font-bold text-primary">Atlas</span>
          </Link>
          <nav className="flex justify-center gap-4 text-sm font-medium whitespace-nowrap text-primary md:gap-6 md:text-base lg:gap-18">
            <Link to="/" className="hover:underline">Home</Link>
            <Link to="/about" className="underline underline-offset-4">About</Link>
            <Link to="/explore" className="hover:underline">Explore</Link>
            <Link to="/download" className="hover:underline">Download Atlas</Link>
          </nav>
        </header>

        <main className="relative flex flex-1 items-center justify-center px-6 py-12 md:px-12">
          <div className="absolute inset-0 [mask-image:linear-gradient(to_bottom,black_75%,transparent)]">
            <img src="/images/hero.jpg" alt="" className="h-full w-full object-cover opacity-35" />
            <div className="absolute inset-0 bg-black/25" />
          </div>

          <div className="relative w-full max-w-4xl space-y-8 rounded-3xl border border-white/60 bg-white/75 p-8 shadow-2xl backdrop-blur-md md:p-12">
            <div className="space-y-3 text-center md:text-left">
              <h1 className="text-4xl font-bold tracking-tight">
                About <span className="text-primary">Atlas</span>
              </h1>
              <p className="text-lg font-medium text-foreground/90">
                Atlas is an outdoor and fitness app that lets you track activities, share routes and connect with other adventurers.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              {pillars.map((pillar) => (
                <section
                  key={pillar.title}
                  className="rounded-2xl border border-primary/15 bg-background/80 p-6"
                >
                  <h2 className="text-lg font-bold text-primary">{pillar.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/80">
                    {pillar.description}
                  </p>
                </section>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-foreground/10 pt-6">
              <p className="text-sm text-foreground/75">
                Built for web and mobile (Expo for iOS &amp; Android) backed by Supabase.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  to="/signup"
                  className={cn(buttonVariants(), "rounded-full bg-gold px-6 text-primary hover:bg-gold/85")}
                >
                  Join Atlas
                </Link>
                <Link to="/contact" className={cn(buttonVariants({ variant: "outline" }), "rounded-full px-6")}>
                  Contact
                </Link>
              </div>
            </div>
          </div>
        </main>
      </div>

      <Footer />
    </>
  );
}