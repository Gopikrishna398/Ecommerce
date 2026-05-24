import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthShell from "../components/auth/AuthShell.jsx";
import { useAuth } from "../context/AuthContext.jsx";

function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const nextErrors = {};
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!form.firstName.trim()) nextErrors.firstName = "First name is required";
    if (!form.lastName.trim()) nextErrors.lastName = "Last name is required";
    if (!form.email.trim()) nextErrors.email = "Email is required";
    else if (!emailPattern.test(form.email)) nextErrors.email = "Enter a valid email address";
    if (!form.password) nextErrors.password = "Password is required";
    else if (form.password.length < 6) nextErrors.password = "Password must be at least 6 characters";
    if (!form.confirmPassword) nextErrors.confirmPassword = "Please confirm your password";
    else if (form.confirmPassword !== form.password) nextErrors.confirmPassword = "Passwords do not match";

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
      await register(form);
      navigate("/dashboard", { replace: true });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthShell
      eyebrow="Register"
      title="Create an account for your storefront"
      description="This form is responsive, validated, and ready to swap from demo state into your real JWT register API."
    >
      <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="register-first-name" className="mb-2 block text-sm font-semibold">
            First name
          </label>
          <input
            id="register-first-name"
            type="text"
            value={form.firstName}
            onChange={handleChange("firstName")}
            className="input-control"
            placeholder="First name"
          />
          {errors.firstName ? <p className="mt-2 text-sm text-red-500">{errors.firstName}</p> : null}
        </div>

        <div>
          <label htmlFor="register-last-name" className="mb-2 block text-sm font-semibold">
            Last name
          </label>
          <input
            id="register-last-name"
            type="text"
            value={form.lastName}
            onChange={handleChange("lastName")}
            className="input-control"
            placeholder="Last name"
          />
          {errors.lastName ? <p className="mt-2 text-sm text-red-500">{errors.lastName}</p> : null}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="register-email" className="mb-2 block text-sm font-semibold">
            Email address
          </label>
          <input
            id="register-email"
            type="email"
            value={form.email}
            onChange={handleChange("email")}
            className="input-control"
            placeholder="you@example.com"
          />
          {errors.email ? <p className="mt-2 text-sm text-red-500">{errors.email}</p> : null}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="register-password" className="mb-2 block text-sm font-semibold">
            Password
          </label>
          <div className="relative">
            <input
              id="register-password"
              type={showPassword ? "text" : "password"}
              value={form.password}
              onChange={handleChange("password")}
              className="input-control pr-12"
              placeholder="Create password"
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

        <div className="sm:col-span-2">
          <label htmlFor="register-confirm-password" className="mb-2 block text-sm font-semibold">
            Confirm password
          </label>
          <div className="relative">
            <input
              id="register-confirm-password"
              type={showConfirmPassword ? "text" : "password"}
              value={form.confirmPassword}
              onChange={handleChange("confirmPassword")}
              className="input-control pr-12"
              placeholder="Confirm password"
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword((visible) => !visible)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
            >
              {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
          {errors.confirmPassword ? (
            <p className="mt-2 text-sm text-red-500">{errors.confirmPassword}</p>
          ) : null}
        </div>

        <button type="submit" disabled={submitting} className="btn-primary sm:col-span-2 disabled:opacity-60">
          {submitting ? "Creating account..." : "Create account"}
        </button>

        <p className="sm:col-span-2 text-sm text-[var(--text-muted)]">
          Already have an account?{" "}
          <Link to="/login" className="font-semibold text-[var(--brand)]">
            Sign in
          </Link>
        </p>
      </form>
    </AuthShell>
  );
}

export default RegisterPage;
