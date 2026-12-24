import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { FaApple, FaGoogle } from "react-icons/fa6";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { Link, useNavigate } from "react-router";
import Logo from "@/components/Logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { api, type User } from "@/lib/api";

const slides = [
  { image: "/images/kitesurf.jpg", label: "Kite Surf" },
  { image: "/images/skate.jpg", label: "Skate" },
  { image: "/images/surf.jpg", label: "Surf" },
  { image: "/images/climbing.jpg", label: "Climb" },
  { image: "/images/ski.jpg", label: "Ski" },
  { image: "/images/paraglide.jpg", label: "Paraglide" },
  { image: "/images/running.jpg", label: "Run" },
  { image: "/images/snowboard.jpg", label: "Snowboard" },
  { image: "/images/swimming.jpg", label: "Swim" },
  { image: "/images/iceskate.jpg", label: "Ice Skate" },
];

export default function SignupPage() {
  const navigate = useNavigate();
  const [activeSlide, setActiveSlide] = useState(0);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const id = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 4500);
    return () => window.clearInterval(id);
  }, []);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setLoading(true);

    try {
      await api<User>("/api/auth/signup", {
        method: "POST",
        body: JSON.stringify({ username, email, password }),
      });

      const data = await api<{ token: string; user: User }>("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });

      localStorage.setItem("token", data.token);
      navigate("/dashboard");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-svh items-center justify-center bg-neutral-200/80 p-4 md:p-6 lg:h-svh lg:overflow-hidden">
      <div className="grid w-full max-w-6xl overflow-hidden rounded-3xl bg-white shadow-2xl md:grid-cols-2 lg:h-[96%] lg:max-h-[760px]">
        {/* Left Portrait Image Panel (50%) */}
        <div className="relative hidden min-h-[560px] overflow-hidden bg-neutral-950 md:block lg:min-h-0">
          {slides.map((slide, index) => (
            <img
              key={slide.image}
              src={slide.image}
              alt={slide.label}
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${index === activeSlide ? "opacity-100" : "opacity-0"
                }`}
            />
          ))}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

          <div className="absolute right-8 bottom-8 left-8 flex items-end justify-between gap-4 text-white">
            <div className="max-w-md">
              <h2 className="text-3xl font-bold tracking-tight">Welcome to Atlas</h2>
              <p className="mt-2 text-sm leading-relaxed text-white/85">
                Track activities, share routes, and connect with adventurers across every discipline.
              </p>
            </div>
            <div className="flex shrink-0 gap-1.5 pb-1">
              {slides.map((slide, index) => (
                <button
                  key={slide.image}
                  type="button"
                  onClick={() => setActiveSlide(index)}
                  aria-label={`Show ${slide.label}`}
                  className={`h-1.5 rounded-full transition-all ${index === activeSlide ? "w-6 bg-gold" : "w-1.5 bg-white/45 hover:bg-white/80"
                    }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Right Auth Panel (50%, centered) */}
        <div className="flex flex-col justify-between overflow-hidden p-7 sm:p-9 lg:p-10">
          <div className="flex items-center justify-between">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-1.5 text-sm font-bold text-white transition hover:bg-emerald-700 active:scale-[0.98]"
            >
              ← Back to home
            </Link>
            <Link to="/" className="flex items-center gap-2 rounded-xl bg-primary px-3 py-1.5 text-primary-foreground">
              <Logo className="size-6" />
              <span className="text-sm font-bold">Atlas</span>
            </Link>
          </div>

          <div className="mx-auto my-auto flex w-full max-w-sm flex-col items-center text-center">
            <h1 className="text-3xl font-bold tracking-tight text-foreground">Create your account</h1>
            <p className="mt-1.5 text-sm text-muted-foreground">
              Already have an account?{" "}
              <Link to="/login" className="font-medium text-primary underline underline-offset-4">
                Log in
              </Link>
            </p>

            <form onSubmit={handleSubmit} className="mt-5 flex w-full flex-col gap-3 text-left">
              <div className="grid gap-1">
                <Label htmlFor="username">Username</Label>
                <Input
                  id="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
              </div>

              <div className="grid gap-1">
                <Label htmlFor="email">Email address</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="example@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="grid gap-1">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    minLength={8}
                    className="pr-10"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute top-1/2 right-3 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {showPassword ? <FiEyeOff className="size-4" /> : <FiEye className="size-4" />}
                  </button>
                </div>
              </div>

              <div className="grid gap-1">
                <Label htmlFor="confirmPassword">Confirm password</Label>
                <Input
                  id="confirmPassword"
                  type={showPassword ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                />
              </div>

              {error && <p className="text-center text-sm text-destructive">{error}</p>}

              <Button
                type="submit"
                className="mt-0.5 h-11 rounded-lg bg-gold font-semibold text-primary hover:bg-gold/85"
                disabled={loading}
              >
                {loading ? "Creating account..." : "Create account"}
              </Button>

              <div className="relative my-0.5 flex items-center justify-center">
                <span className="bg-white px-3 text-xs text-muted-foreground">Or</span>
              </div>

              <Button type="button" className="h-11 gap-2 rounded-lg">
                <GoogleIcon className="size-4" />
                Sign up with Google
              </Button>

              <Button
                type="button"
                className="h-11 gap-2 rounded-lg bg-neutral-950 text-white hover:bg-neutral-900">
                <FaApple className="size-4" />
                Sign up with Apple
              </Button>
            </form>
          </div>
          <div />
        </div>

      </div>
    </div>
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