import { useState } from "react";
import { Link } from "react-router-dom";
import AuthShell from "../components/auth/AuthShell.jsx";
import { useAuth } from "../context/AuthContext.jsx";

function ForgotPasswordPage() {
  const { forgotPassword } = useAuth();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!email.trim()) {
      setError("Email is required");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      setError("Enter a valid email address");
      return;
    }

    setError("");
    setSubmitting(true);
    try {
      await forgotPassword({ email: email.trim() });
      setEmail("");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthShell
      eyebrow="Forgot password"
      title="Reset your password"
      description="Enter your email address and we will prepare the next step for password recovery."
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label htmlFor="forgot-email" className="mb-2 block text-sm font-semibold">
            Email address
          </label>
          <input
            id="forgot-email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="input-control"
            placeholder="you@example.com"
          />
          {error ? <p className="mt-2 text-sm text-red-500">{error}</p> : null}
        </div>

        <button type="submit" disabled={submitting} className="btn-primary w-full disabled:opacity-60">
          {submitting ? "Sending..." : "Send reset link"}
        </button>

        <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-[var(--text-muted)]">
          <Link to="/login" className="text-[var(--brand)]">
            Back to login
          </Link>
          <Link to="/register" className="text-[var(--brand)]">
            Create account
          </Link>
        </div>
      </form>
    </AuthShell>
  );
}

export default ForgotPasswordPage;
