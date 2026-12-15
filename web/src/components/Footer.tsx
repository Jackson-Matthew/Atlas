import { Link } from "react-router";
import { FaInstagram, FaStrava, FaXTwitter, FaYoutube } from "react-icons/fa6";
import Logo from "@/components/Logo";

const columns = [
  {
    title: "Activities",
    links: [
      { label: "Running", to: "/activities/running" },
      { label: "Climbing", to: "/activities/climbing" },
      { label: "Cycling", to: "/activities/cycling" },
      { label: "Swimming", to: "/activities/swimming" },
      { label: "Tennis", to: "/activities/tennis" },
    ],
  },
  {
    title: "Atlas",
    links: [
      { label: "About", to: "/about" },
      { label: "Download", to: "/download" },
      { label: "Sign up", to: "/signup" },
      { label: "Log in", to: "/login" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Contact", to: "/contact" },
      { label: "Privacy", to: "/privacy" },
      { label: "Terms", to: "/terms" },
    ],
  },
];

const socials = [
  { label: "X", href: "https://x.com", Icon: FaXTwitter },
  { label: "Instagram", href: "https://instagram.com", Icon: FaInstagram },
  { label: "YouTube", href: "https://youtube.com", Icon: FaYoutube },
];

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="grid grid-cols-2 gap-10 px-6 py-14 md:grid-cols-4 md:px-12">
        <div className="col-span-2 md:col-span-1">
          <Logo className="size-14" />
          <div className="mt-6 flex gap-5">
            {socials.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="hover:text-gold"
              >
                <Icon className="size-6" />
              </a>
            ))}
          </div>
        </div>

        {columns.map((column) => (
          <div key={column.title}>
            <h2 className="font-semibold text-gold">{column.title}</h2>
            <ul className="mt-5 flex flex-col gap-3 text-sm">
              {column.links.map((link) => (
                <li key={link.label}>
                  <Link to={link.to} className="hover:underline">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <p className="border-t border-white/15 px-6 py-5 text-sm opacity-80 md:px-12">
        © {new Date().getFullYear()} Atlas
      </p>
    </footer>
  );
}