import { Link } from "react-router";
import Footer from "@/components/Footer";
import Logo from "@/components/Logo";

const sections = [
  {
    title: "1. Data We Collect",
    body: "We collect account details (such as email and profile info), logged workouts, GPS/route coordinates you record or share, and minimal operational diagnostics needed for API reliability.",
  },
  {
    title: "2. How We Use Data",
    body: "Your data powers authentication, activity history, route sharing, social connections, and security controls. We do not sell personal data.",
  },
  {
    title: "3. Storage & Access Control",
    body: "Account and activity records are stored in Supabase with authenticated access and row-level policies, while API middleware enforces authorization checks.",
  },
  {
    title: "4. Visibility & Sharing",
    body: "Routes and profile details follow the privacy preferences you select. Avoid publishing sensitive home locations as public start/end points.",
  },
  {
    title: "5. Retention & Deletion",
    body: "You can update profile details or request account and route deletion through your account controls or the Contact page.",
  },
];

export default function PrivacyPolicyPage() {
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
                Privacy Policy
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
              <Link to="/terms" className="hover:underline">Terms and Conditions</Link>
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