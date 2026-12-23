import { useState, useMemo } from "react";
import { useNavigate, useSearchParams, Link } from "react-router-dom";
import { Button, Input } from "@/components/ui";
import { Lock, Eye, EyeOff, Check, X, ArrowLeft } from "lucide-react";
import { useToast } from "@/store/ToastContext";
import apiClient from "@/api/client";

export default function ResetPasswordPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [step, setStep] = useState<"form" | "success">("form");
  const [showPassword, setShowPassword] = useState(false);
  const [showPasswordConfirm, setShowPasswordConfirm] = useState(false);

  const [form, setForm] = useState({
    new_password: "",
    new_password_confirm: "",
  });

  const passwordChecks = useMemo(() => ({
    length: form.new_password.length >= 8,
    uppercase: /[A-Z]/.test(form.new_password),
    lowercase: /[a-z]/.test(form.new_password),
    number: /[0-9]/.test(form.new_password),
    special: /[!@#$%^&*(),.?":{}|<>]/.test(form.new_password),
  }), [form.new_password]);

  const passwordStrength = useMemo(() => {
    const passed = Object.values(passwordChecks).filter(Boolean).length;
    if (passed <= 2) return { label: "Weak", color: "text-danger", bg: "bg-danger" };
    if (passed <= 3) return { label: "Fair", color: "text-warning", bg: "bg-warning" };
    if (passed <= 4) return { label: "Good", color: "text-primary", bg: "bg-primary" };
    return { label: "Strong", color: "text-success", bg: "bg-success" };
  }, [passwordChecks]);

  if (!token) {
    return (
      <div className="animate-fade-in text-center">
        <div className="mb-6 mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-danger/10">
          <X className="h-8 w-8 text-danger" />
        </div>
        <h2 className="text-2xl font-bold text-text">Invalid Link</h2>
        <p className="mt-2 text-sm text-text-secondary">
          This password reset link is invalid or missing a token.
        </p>
        <Link to="/forgot-password" className="mt-6 flex items-center justify-center gap-2 text-sm font-medium text-primary hover:text-primary-dark">
          <ArrowLeft className="h-4 w-4" />
          Request New Reset Link
        </Link>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      if (!form.new_password || !form.new_password_confirm) {
        setError("Please fill in all fields.");
        setLoading(false);
        return;
      }

      if (form.new_password !== form.new_password_confirm) {
        setError("Passwords do not match.");
        setLoading(false);
        return;
      }

      const allPassed = Object.values(passwordChecks).every(Boolean);
      if (!allPassed) {
        setError("Password does not meet all requirements.");
        setLoading(false);
        return;
      }

      await apiClient.post("/auth/reset-password/", {
        token,
        new_password: form.new_password,
        new_password_confirm: form.new_password_confirm,
      });

      setStep("success");
      toast("success", "Password reset successfully!");
    } catch (err: unknown) {
      const msg =
        (err as { response?: { data?: { error?: string } } })?.response?.data?.error ||
        "Failed to reset password. The link may have expired.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  if (step === "success") {
    return (
      <div className="animate-fade-in text-center">
        <div className="mb-6 mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-success/10">
          <Check className="h-8 w-8 text-success" />
        </div>
        <h2 className="text-2xl font-bold text-text">Password Reset</h2>
        <p className="mt-2 text-sm text-text-secondary">
          Your password has been updated successfully.
        </p>
        <Button className="mt-8 w-full" size="lg" onClick={() => navigate("/login")}>
          Sign In
        </Button>
      </div>
    );
  }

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
        <h2 className="text-2xl font-bold text-text">Reset Password</h2>
        <p className="mt-1 text-sm text-text-secondary">Enter your new password</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {error && (
          <div className="rounded-lg bg-danger/10 p-3 text-sm text-danger">{error}</div>
        )}

        <div>
          <label className="mb-1.5 block text-sm font-medium text-text">New Password</label>
          <div className="relative">
            <Input
              type={showPassword ? "text" : "password"}
              icon={<Lock className="h-4 w-4" />}
              placeholder="Min 8 characters"
              value={form.new_password}
              onChange={(e) => setForm((prev) => ({ ...prev, new_password: e.target.value }))}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-text-secondary hover:text-text"
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
          {form.new_password && (
            <div className="mt-2 space-y-1">
              <div className="flex items-center gap-2">
                <div className="h-1 flex-1 rounded-full bg-border overflow-hidden">
                  <div className={`h-full ${passwordStrength.bg} transition-all`} style={{ width: `${(Object.values(passwordChecks).filter(Boolean).length / 5) * 100}%` }} />
                </div>
                <span className={`text-xs font-medium ${passwordStrength.color}`}>{passwordStrength.label}</span>
              </div>
              <div className="grid grid-cols-2 gap-1">
                {[
                  { key: "length", label: "8+ characters" },
                  { key: "uppercase", label: "Uppercase" },
                  { key: "lowercase", label: "Lowercase" },
                  { key: "number", label: "Number" },
                  { key: "special", label: "Special char" },
                ].map(({ key, label }) => (
                  <div key={key} className="flex items-center gap-1">
                    {passwordChecks[key as keyof typeof passwordChecks] ? (
                      <Check className="h-3 w-3 text-success" />
                    ) : (
                      <X className="h-3 w-3 text-text-secondary" />
                    )}
                    <span className="text-xs text-text-secondary">{label}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-text">Confirm Password</label>
          <div className="relative">
            <Input
              type={showPasswordConfirm ? "text" : "password"}
              icon={<Lock className="h-4 w-4" />}
              placeholder="Repeat password"
              value={form.new_password_confirm}
              onChange={(e) => setForm((prev) => ({ ...prev, new_password_confirm: e.target.value }))}
            />
            <button
              type="button"
              onClick={() => setShowPasswordConfirm(!showPasswordConfirm)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-text-secondary hover:text-text"
            >
              {showPasswordConfirm ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
          {form.new_password_confirm && form.new_password !== form.new_password_confirm && (
            <p className="mt-1 text-xs text-danger">Passwords do not match</p>
          )}
        </div>

        <Button type="submit" className="w-full" size="lg" disabled={loading}>
          {loading ? (
            <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
          ) : (
            "Reset Password"
          )}
        </Button>
      </form>

      <Link to="/login" className="mt-6 flex items-center justify-center gap-2 text-sm font-medium text-primary hover:text-primary-dark">
        <ArrowLeft className="h-4 w-4" />
        Back to Sign In
      </Link>
    </div>
  );
}
