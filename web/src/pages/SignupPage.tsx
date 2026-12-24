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
  { image: "/images/run.jpg", label: "Run" },
  { image: "/images/climb.jpg", label: "Climb" },
  { image: "/images/cycle.jpg", label: "Cycle" },
  { image: "/images/swim.jpg", label: "Swim" },
  { image: "/images/tennis.jpg", label: "Tennis" },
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
      <div className="grid w-full max-w-6xl overflow-hidden rounded-3xl bg-white shadow-2xl md:grid-cols-[1.2fr_1fr] lg:h-[96%] lg:max-h-[760px]">
        {/* Large Left Portrait Image Panel */}
        <div className="relative hidden min-h-[560px] overflow-hidden bg-neutral-950 md:block lg:min-h-0">
          {slides.map((slide, index) => (
            <img
              key={slide.label}
              src={slide.image}
              alt={slide.label}
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
                index === activeSlide ? "opacity-100" : "opacity-0"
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
                  key={slide.label}
                  type="button"
                  onClick={() => setActiveSlide(index)}
                  aria-label={`Show ${slide.label}`}
                  className={`h-1.5 rounded-full transition-all ${
                    index === activeSlide ? "w-6 bg-gold" : "w-1.5 bg-white/45 hover:bg-white/80"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Right Auth Panel */}
        <div className="flex flex-col justify-between overflow-hidden p-7 sm:p-9 lg:p-10">
          <div className="flex items-center justify-between">
            <Link to="/" className="text-xs font-medium text-muted-foreground hover:text-primary">
              ← Back to home
            </Link>
            <Link to="/" className="flex items-center gap-2 rounded-xl bg-primary px-3 py-1.5 text-primary-foreground">
              <Logo className="size-6" />
              <span className="text-sm font-bold">Atlas</span>
            </Link>
          </div>

          <div className="mx-auto my-auto w-full max-w-sm">
            <h1 className="text-3xl font-bold tracking-tight text-foreground">Create your account</h1>
            <p className="mt-1.5 text-sm text-muted-foreground">
              Already have an account?{" "}
              <Link to="/login" className="font-medium text-primary underline underline-offset-4">
                Log in
              </Link>
            </p>

            <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-3">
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

              {error && <p className="text-sm text-destructive">{error}</p>}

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

              <Button type="button" variant="outline" className="h-11 gap-2 rounded-lg" disabled>
                <FaGoogle className="size-4 text-primary" />
                Sign up with Google (Coming soon)
              </Button>

              <Button
                type="button"
                className="h-11 gap-2 rounded-lg bg-neutral-950 text-white hover:bg-neutral-900"
                disabled
              >
                <FaApple className="size-4" />
                Sign up with Apple (Coming soon)
              </Button>
            </form>
          </div>

          <div />
        </div>
      </div>
    </div>
  );
}