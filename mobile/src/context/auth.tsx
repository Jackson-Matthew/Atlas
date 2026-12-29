import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { api, ApiError } from "@/lib/api";
import { clearToken, getToken, saveToken } from "@/lib/auth";

type User = { user_id: string; username: string; email: string };

type Auth = {
  loading: boolean;
  loggedIn: boolean;
  user: User | null;
  logIn: (email: string, password: string) => Promise<void>;
  signUp: (username: string, email: string, password: string) => Promise<void>;
  logOut: () => Promise<void>;
};

const AuthContext = createContext<Auth | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [loading, setLoading] = useState(true);
  const [loggedIn, setLoggedIn] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  async function logOut() {
    await clearToken();
    setUser(null);
    setLoggedIn(false);
  }

  // On startup, check for a saved token that still works
  useEffect(() => {
    async function restore() {
      try {
        if (!(await getToken())) return;
        setLoggedIn(true);
        setUser(await api<User>("/api/auth/me"));
      } catch (err) {
        // Expired token or deleted user. Network errors keep you logged in
        if (err instanceof ApiError && (err.status === 401 || err.status === 404)) {
          await logOut();
        }
      } finally {
        setLoading(false);
      }
    }
    void restore();
  }, []);

  async function logIn(email: string, password: string) {
    const data = await api<{ token: string; user: User }>("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });
    await saveToken(data.token);
    setUser(data.user);
    setLoggedIn(true);
  }

  // Sign-up doesn't return a token, so log in straight after
  async function signUp(username: string, email: string, password: string) {
    await api("/api/auth/signup", {
      method: "POST",
      body: JSON.stringify({ username, email, password }),
    });
    await logIn(email, password);
  }

  return (
    <AuthContext.Provider value={{ loading, loggedIn, user, logIn, signUp, logOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const auth = useContext(AuthContext);
  if (!auth) throw new Error("useAuth must be used inside AuthProvider");
  return auth;
}