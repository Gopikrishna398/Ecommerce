import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="border-t border-[var(--border-soft)] py-8">
      <div className="section-wrap flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xl font-semibold">LumaCart</p>
          <p className="copy-muted mt-2 max-w-xl">
            A scalable React + Vite storefront starter built for learning full-stack ecommerce
            architecture.
          </p>
        </div>
        <div className="flex flex-wrap gap-4 text-sm text-[var(--text-muted)]">
          <Link to="/">Home</Link>
          <Link to="/products">Products</Link>
          <Link to="/cart">Cart</Link>
          <Link to="/dashboard">Dashboard</Link>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
