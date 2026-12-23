import { useState } from "react";
import { useNavigate, Navigate, Link } from "react-router-dom";
import { Button, Input } from "@/components/ui";
import { Lock, User } from "lucide-react";
import { useAuth } from "@/store/AuthContext";
import { useToast } from "@/store/ToastContext";
import { apiLogin } from "@/api/hooks";

export default function LoginPage() {
  const navigate = useNavigate();
  const { login, isAuthenticated } = useAuth();
  const { toast } = useToast();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      if (!username || !password) {
        setError("Please enter username and password");
        setLoading(false);
        return;
      }
      const { data } = await apiLogin(username, password);
      localStorage.setItem("auth_refresh", data.refresh);
      login(data.access, data.user);
      toast("success", "Welcome back!");
      navigate("/dashboard");
    } catch (err: unknown) {
      const msg =
        (err as { response?: { data?: { error?: string } } })?.response?.data?.error ||
        "Invalid credentials";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-fade-in">
      <div className="mb-8 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary">
          <svg className="h-6 w-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
          </svg>
        </div>
        <div>
          <h1 className="text-lg font-bold text-text">HMTS</h1>
          <p className="text-xs text-text-secondary">Highway Material Tracking</p>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="text-2xl font-bold text-text">Welcome back</h2>
        <p className="mt-1 text-sm text-text-secondary">Sign in to your account to continue</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {error && (
          <div className="rounded-lg bg-danger/10 p-3 text-sm text-danger">{error}</div>
        )}

        <div>
          <label className="mb-1.5 block text-sm font-medium text-text">Username</label>
          <Input
            icon={<User className="h-4 w-4" />}
            placeholder="Enter your username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-text">Password</label>
          <Input
            type="password"
            icon={<Lock className="h-4 w-4" />}
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="h-4 w-4 rounded border-border text-primary focus:ring-primary/20"
            />
            <span className="text-sm text-text-secondary">Remember Me</span>
          </label>
          <Link to="/forgot-password" className="text-sm font-medium text-primary hover:text-primary-dark">
            Forgot Password?
          </Link>
        </div>

        <Button type="submit" className="w-full" size="lg" disabled={loading}>
          {loading ? (
            <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
          ) : (
            "Sign In"
          )}
        </Button>
      </form>

      <p className="mt-8 text-center text-xs text-text-secondary">
        Don't have an account?{" "}
        <a href="/register" className="font-medium text-primary hover:text-primary-dark">
          Register
        </a>
      </p>
      <p className="mt-2 text-center text-xs text-text-secondary">
        Highway Material Tracking System v1.0
      </p>
    </div>
  );
}
