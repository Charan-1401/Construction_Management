import { useState } from "react";
import { Link } from "react-router-dom";
import { Button, Input } from "@/components/ui";
import { Mail, ArrowLeft } from "lucide-react";
import { useToast } from "@/store/ToastContext";
import apiClient from "@/api/client";

export default function ForgotPasswordPage() {
  const { toast } = useToast();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      if (!email) {
        setError("Please enter your email address.");
        setLoading(false);
        return;
      }

      await apiClient.post("/auth/forgot-password/", { email });
      setSent(true);
      toast("success", "If an account exists, a reset link has been sent.");
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (sent) {
    return (
      <div className="animate-fade-in text-center">
        <div className="mb-6 mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
          <Mail className="h-8 w-8 text-primary" />
        </div>
        <h2 className="text-2xl font-bold text-text">Check Your Email</h2>
        <p className="mt-2 text-sm text-text-secondary">
          If an account exists with <span className="font-medium text-text">{email}</span>,
          we've sent a password reset link.
        </p>
        <p className="mt-4 text-xs text-text-secondary">
          Didn't receive the email? Check your spam folder or try again.
        </p>
        <Button className="mt-8 w-full" size="lg" onClick={() => setSent(false)}>
          Try Again
        </Button>
        <Link to="/login" className="mt-4 flex items-center justify-center gap-2 text-sm font-medium text-primary hover:text-primary-dark">
          <ArrowLeft className="h-4 w-4" />
          Back to Sign In
        </Link>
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
        <h2 className="text-2xl font-bold text-text">Forgot Password?</h2>
        <p className="mt-1 text-sm text-text-secondary">
          Enter your email and we'll send you a reset link
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {error && (
          <div className="rounded-lg bg-danger/10 p-3 text-sm text-danger">{error}</div>
        )}

        <div>
          <label className="mb-1.5 block text-sm font-medium text-text">Email Address</label>
          <Input
            type="email"
            icon={<Mail className="h-4 w-4" />}
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <Button type="submit" className="w-full" size="lg" disabled={loading}>
          {loading ? (
            <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
          ) : (
            "Send Reset Link"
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
