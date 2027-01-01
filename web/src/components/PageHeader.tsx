import { Link } from "react-router";
import Logo from "@/components/Logo";
import Wordmark from "@/components/WordMark";

export function PageHeader() {
  return (
    <header className="grid shrink-0 items-center justify-items-center gap-4 px-6 py-3 md:grid-cols-[1fr_auto_1fr] md:px-12">
      <Link to="/" className="flex items-center gap-3 md:justify-self-start">
        <Logo className="size-12" />
        <Wordmark className="h-7" />
      </Link>
      <nav className="flex justify-center gap-4 text-sm font-medium whitespace-nowrap text-primary md:gap-6 md:text-base lg:gap-18">
        <Link to="/" className="hover:underline">Home</Link>
        <Link to="/explore" className="hover:underline">Explore Atlas</Link>
        <Link to="/subscriptions" className="hover:underline">Subscription</Link>
        <Link to="/download" className="hover:underline">Download Atlas</Link>
      </nav>
    </header>
  );
}