import { Link } from "react-router";
import Footer from "@/components/Footer";
import Logo from "@/components/Logo";

const sections = [
  {
    title: "1. Acceptance of Terms",
    body: "By accessing or using Atlas across web or mobile, you agree to these Terms and Conditions. If you do not agree, do not use the platform.",
  },
  {
    title: "2. Accounts & Authorization",
    body: "You are responsible for keeping your credentials secure and for activity performed under your account. Atlas may restrict or suspend accounts that breach platform rules.",
  },
  {
    title: "3. Activities, Routes & User Content",
    body: "You retain ownership of the activities, routes, photos, and posts you submit. Sharing routes publicly grants Atlas permission to display and distribute them within the service.",
  },
  {
    title: "4. Outdoor Safety Disclaimer",
    body: "Outdoor training and routes carry inherent risk. Always verify terrain, weather, gear, and personal limits before starting. Atlas is not liable for injuries, losses, or damages arising from user-shared routes.",
  },
  {
    title: "5. Changes to the Service",
    body: "Features, endpoints, and terms may evolve as Atlas develops. Continued use after updates constitutes acceptance of the revised terms.",
  },
];

export default function TermsAndConditionsPage() {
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
            <Link to="/about" className="hover:underline">About</Link>
            <Link to="/explore" className="hover:underline">Explore</Link>
            <Link to="/download" className="hover:underline">Download Atlas</Link>
          </nav>
        </header>

        <main className="flex-1 px-6 py-10 md:px-12">
          <article className="mx-auto max-w-3xl space-y-7 rounded-3xl border border-primary/15 bg-white/75 p-8 shadow-lg backdrop-blur-md md:p-12">
            <div className="border-b border-foreground/10 pb-5">
              <h1 className="text-3xl font-bold tracking-tight text-primary md:text-4xl">
                Terms and Conditions
              </h1>
              <p className="mt-2 text-sm text-foreground/70">
                Effective date: {new Date().toLocaleDateString()}
              </p>
            </div>

            {sections.map((section) => (
              <section key={section.title} className="space-y-2">
                <h2 className="text-lg font-bold text-foreground">{section.title}</h2>
                <p className="text-sm leading-relaxed text-foreground/85 md:text-base">
                  {section.body}
                </p>
              </section>
            ))}

            <div className="flex flex-wrap gap-6 border-t border-foreground/10 pt-5 text-sm font-medium text-primary">
              <Link to="/privacy" className="hover:underline">Privacy Policy</Link>
              <Link to="/about" className="hover:underline">About Atlas</Link>
              <Link to="/contact" className="hover:underline">Contact</Link>
            </div>
          </article>
        </main>
      </div>

      <Footer />
    </>
  );
}