import { Eye, EyeOff, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import AuthShell from "../components/auth/AuthShell.jsx";
import { useAuth } from "../context/AuthContext.jsx";

function AdminLoginPage() {
  const { adminLogin } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from || "/admin";

  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const nextErrors = {};
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!form.email.trim()) nextErrors.email = "Email is required";
    else if (!emailPattern.test(form.email)) nextErrors.email = "Enter a valid email address";
    if (!form.password) nextErrors.password = "Password is required";
    else if (form.password.length < 6) nextErrors.password = "Password must be at least 6 characters";

    return nextErrors;
  };

  const handleChange = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }));
    setErrors((current) => ({ ...current, [field]: "" }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = validate();
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      return;
    }

    setSubmitting(true);
    try {
      await adminLogin(form);
      navigate(redirectTo, { replace: true });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthShell
      eyebrow="Admin"
      title="Admin sign in"
      description="Access is limited to accounts with the admin role in the shared users collection."
      aside={
        <div className="surface-card px-6 py-7">
          <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--brand-soft)] text-[var(--brand)]">
            <ShieldCheck size={24} />
          </div>
          <h2 className="text-xl font-semibold">Store operations</h2>
          <p className="mt-3 text-sm leading-6 text-[var(--text-muted)]">
            Use the same backend and user database with stricter role checks for admin-only tools.
          </p>
        </div>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label htmlFor="admin-login-email" className="mb-2 block text-sm font-semibold">
            Admin email
          </label>
          <input
            id="admin-login-email"
            type="email"
            value={form.email}
            onChange={handleChange("email")}
            className="input-control"
            placeholder="admin@example.com"
          />
          {errors.email ? <p className="mt-2 text-sm text-red-500">{errors.email}</p> : null}
        </div>

        <div>
          <label htmlFor="admin-login-password" className="mb-2 block text-sm font-semibold">
            Password
          </label>
          <div className="relative">
            <input
              id="admin-login-password"
              type={showPassword ? "text" : "password"}
              value={form.password}
              onChange={handleChange("password")}
              className="input-control pr-12"
              placeholder="Enter admin password"
            />
            <button
              type="button"
              onClick={() => setShowPassword((visible) => !visible)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
          {errors.password ? <p className="mt-2 text-sm text-red-500">{errors.password}</p> : null}
        </div>

        <button type="submit" disabled={submitting} className="btn-primary w-full disabled:opacity-60">
          {submitting ? "Signing in..." : "Sign in as admin"}
        </button>

        <p className="text-sm text-[var(--text-muted)]">
          Customer account?{" "}
          <Link to="/login" className="font-semibold text-[var(--brand)]">
            Use customer login
          </Link>
        </p>
      </form>
    </AuthShell>
  );
}

export default AdminLoginPage;
