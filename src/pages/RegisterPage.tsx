import { useState, useMemo } from "react";
import { useNavigate, Navigate, Link } from "react-router-dom";
import { Button, Input, Select } from "@/components/ui";
import { Lock, User, Mail, Phone, Building, Eye, EyeOff, Check, X } from "lucide-react";
import { useAuth } from "@/store/AuthContext";
import { useToast } from "@/store/ToastContext";
import { apiRegister } from "@/api/hooks";

const SELF_REGISTERABLE_ROLES = [
  { value: "contractor", label: "Contractor" },
  { value: "vendor", label: "Vendor" },
  { value: "driver", label: "Driver" },
  { value: "inspector", label: "Inspector" },
  { value: "viewer", label: "Viewer" },
];

const ORG_TYPES = [
  { value: "vendor", label: "Vendor" },
  { value: "contractor", label: "Contractor" },
  { value: "government", label: "Government" },
  { value: "internal", label: "Internal" },
  { value: "dot", label: "DOT" },
];

export default function RegisterPage() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [step, setStep] = useState<"form" | "success">("form");
  const [showPassword, setShowPassword] = useState(false);
  const [showPasswordConfirm, setShowPasswordConfirm] = useState(false);

  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    password_confirm: "",
    first_name: "",
    last_name: "",
    phone: "",
    role: "contractor",
    organization_id: "",
    organization_name: "",
    organization_type: "contractor",
  });

  const passwordChecks = useMemo(() => ({
    length: form.password.length >= 8,
    uppercase: /[A-Z]/.test(form.password),
    lowercase: /[a-z]/.test(form.password),
    number: /[0-9]/.test(form.password),
    special: /[!@#$%^&*(),.?":{}|<>]/.test(form.password),
  }), [form.password]);

  const passwordStrength = useMemo(() => {
    const passed = Object.values(passwordChecks).filter(Boolean).length;
    if (passed <= 2) return { label: "Weak", color: "text-danger", bg: "bg-danger" };
    if (passed <= 3) return { label: "Fair", color: "text-warning", bg: "bg-warning" };
    if (passed <= 4) return { label: "Good", color: "text-primary", bg: "bg-primary" };
    return { label: "Strong", color: "text-success", bg: "bg-success" };
  }, [passwordChecks]);

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  const updateField = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const needsOrg = form.role === "contractor" || form.role === "vendor";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      if (!form.username || !form.email || !form.password || !form.first_name || !form.last_name) {
        setError("Please fill in all required fields.");
        setLoading(false);
        return;
      }

      if (form.password !== form.password_confirm) {
        setError("Passwords do not match.");
        setLoading(false);
        return;
      }

      if (form.password.length < 8) {
        setError("Password must be at least 8 characters.");
        setLoading(false);
        return;
      }

      const payload: Record<string, string | number | null> = {
        username: form.username,
        email: form.email,
        password: form.password,
        password_confirm: form.password_confirm,
        first_name: form.first_name,
        last_name: form.last_name,
        phone: form.phone,
        role: form.role,
      };

      if (needsOrg) {
        if (form.organization_id) {
          payload.organization_id = Number(form.organization_id);
        } else if (form.organization_name) {
          payload.organization_name = form.organization_name;
          payload.organization_type = form.organization_type;
        }
      }

      await apiRegister(payload);
      setStep("success");
    } catch (err: unknown) {
      const msg =
        (err as { response?: { data?: { error?: string; [key: string]: unknown } } })?.response?.data?.error ||
        "Registration failed. Please try again.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  if (step === "success") {
    return (
      <div className="animate-fade-in text-center">
        <div className="mb-6 mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-success/10">
          <svg className="h-8 w-8 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-text">Registration Submitted</h2>
        <p className="mt-2 text-sm text-text-secondary">
          Your account is pending admin approval. You will be able to sign in once your account is approved.
        </p>
        <Button className="mt-8 w-full" size="lg" onClick={() => navigate("/login")}>
          Back to Sign In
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
        <h2 className="text-2xl font-bold text-text">Create Account</h2>
        <p className="mt-1 text-sm text-text-secondary">Register to join the platform</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="rounded-lg bg-danger/10 p-3 text-sm text-danger">{error}</div>
        )}

        <div>
          <label className="mb-1.5 block text-sm font-medium text-text">Role *</label>
          <Select
            value={form.role}
            onChange={(e) => updateField("role", e.target.value)}
            options={SELF_REGISTERABLE_ROLES}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-text">First Name *</label>
            <Input
              icon={<User className="h-4 w-4" />}
              placeholder="First name"
              value={form.first_name}
              onChange={(e) => updateField("first_name", e.target.value)}
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-text">Last Name *</label>
            <Input
              icon={<User className="h-4 w-4" />}
              placeholder="Last name"
              value={form.last_name}
              onChange={(e) => updateField("last_name", e.target.value)}
            />
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-text">Username *</label>
          <Input
            icon={<User className="h-4 w-4" />}
            placeholder="Choose a username"
            value={form.username}
            onChange={(e) => updateField("username", e.target.value)}
          />
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-text">Email *</label>
          <Input
            type="email"
            icon={<Mail className="h-4 w-4" />}
            placeholder="you@example.com"
            value={form.email}
            onChange={(e) => updateField("email", e.target.value)}
          />
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-text">Phone</label>
          <Input
            icon={<Phone className="h-4 w-4" />}
            placeholder="Phone number"
            value={form.phone}
            onChange={(e) => updateField("phone", e.target.value)}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-text">Password *</label>
            <div className="relative">
              <Input
                type={showPassword ? "text" : "password"}
                icon={<Lock className="h-4 w-4" />}
                placeholder="Min 8 characters"
                value={form.password}
                onChange={(e) => updateField("password", e.target.value)}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-text-secondary hover:text-text"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            {form.password && (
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
            <label className="mb-1.5 block text-sm font-medium text-text">Confirm Password *</label>
            <div className="relative">
              <Input
                type={showPasswordConfirm ? "text" : "password"}
                icon={<Lock className="h-4 w-4" />}
                placeholder="Repeat password"
                value={form.password_confirm}
                onChange={(e) => updateField("password_confirm", e.target.value)}
              />
              <button
                type="button"
                onClick={() => setShowPasswordConfirm(!showPasswordConfirm)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-text-secondary hover:text-text"
              >
                {showPasswordConfirm ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            {form.password_confirm && form.password !== form.password_confirm && (
              <p className="mt-1 text-xs text-danger">Passwords do not match</p>
            )}
          </div>
        </div>

        {needsOrg && (
          <div className="rounded-lg border border-border p-4 space-y-4">
            <p className="text-sm font-medium text-text">Organization</p>
            <div>
              <label className="mb-1.5 block text-sm text-text-secondary">Select Existing</label>
              <Input
                icon={<Building className="h-4 w-4" />}
                placeholder="Organization ID (optional)"
                value={form.organization_id}
                onChange={(e) => updateField("organization_id", e.target.value)}
              />
            </div>
            <div className="text-center text-xs text-text-secondary">— or create new —</div>
            <div>
              <label className="mb-1.5 block text-sm text-text-secondary">New Organization Name</label>
              <Input
                icon={<Building className="h-4 w-4" />}
                placeholder="Organization name"
                value={form.organization_name}
                onChange={(e) => updateField("organization_name", e.target.value)}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm text-text-secondary">Organization Type</label>
              <Select
                value={form.organization_type}
                onChange={(e) => updateField("organization_type", e.target.value)}
                options={ORG_TYPES}
              />
            </div>
          </div>
        )}

        <Button type="submit" className="w-full" size="lg" disabled={loading}>
          {loading ? (
            <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
          ) : (
            "Create Account"
          )}
        </Button>
      </form>

      <p className="mt-6 text-center text-xs text-text-secondary">
        Already have an account?{" "}
        <Link to="/login" className="font-medium text-primary hover:text-primary-dark">
          Sign In
        </Link>
      </p>
    </div>
  );
}
