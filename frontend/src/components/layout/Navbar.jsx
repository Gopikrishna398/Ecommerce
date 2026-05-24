import { Heart, Menu, Moon, ShoppingBag, Sun, UserRound, X } from "lucide-react";
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";
import { useShop } from "../../context/ShopContext.jsx";
import { useTheme } from "../../context/ThemeContext.jsx";

const navItems = [
  { label: "Home", to: "/" },
  { label: "Products", to: "/products" },
  { label: "Wishlist", to: "/wishlist" },
  { label: "Cart", to: "/cart" },
  { label: "Dashboard", to: "/dashboard" },
  { label: "Admin", to: "/admin" },
];

function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { cartCount, wishlistCount, openCart } = useShop();
  const { isAuthenticated, logout, user } = useAuth();

  const linkClassName = ({ isActive }) =>
    [
      "rounded-full px-4 py-2 text-sm font-medium transition",
      isActive
        ? "bg-[var(--panel-strong)] text-[var(--text-primary)] shadow-sm"
        : "text-[var(--text-muted)] hover:bg-[var(--panel-strong)] hover:text-[var(--text-primary)]",
    ].join(" ");

  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-6">
      <div className="section-wrap">
        <div className="surface-card flex items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Link to="/" className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--brand)] text-white shadow-lg shadow-orange-500/20">
              <ShoppingBag size={20} />
            </span>
            <div>
              <p className="text-lg font-semibold">LumaCart</p>
              <p className="text-xs uppercase tracking-[0.24em] text-[var(--text-muted)]">
                MERN starter
              </p>
            </div>
          </Link>

          <nav className="hidden items-center gap-2 lg:flex">
            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to} className={linkClassName}>
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-3 sm:flex">
            <Link
              to="/wishlist"
              className="relative flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--panel-strong)] text-[var(--text-primary)] transition hover:-translate-y-0.5"
              aria-label="Open wishlist"
            >
              <Heart size={18} />
              {wishlistCount ? (
                <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--brand)] px-1 text-[10px] font-semibold text-white">
                  {wishlistCount}
                </span>
              ) : null}
            </Link>
            <button
              type="button"
              onClick={openCart}
              className="relative flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--panel-strong)] text-[var(--text-primary)] transition hover:-translate-y-0.5"
              aria-label="Open cart drawer"
            >
              <ShoppingBag size={18} />
              {cartCount ? (
                <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--brand)] px-1 text-[10px] font-semibold text-white">
                  {cartCount}
                </span>
              ) : null}
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--panel-strong)] text-[var(--text-primary)] transition hover:-translate-y-0.5"
              aria-label="Toggle color mode"
            >
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            {isAuthenticated ? (
              <button type="button" onClick={logout} className="btn-secondary">
                <UserRound size={16} />
                {user?.firstName ? `Logout ${user.firstName}` : "Logout"}
              </button>
            ) : (
              <Link to="/login" className="btn-secondary">
                <UserRound size={16} />
                Sign in
              </Link>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--panel-strong)] text-[var(--text-primary)] lg:hidden"
            aria-label="Toggle mobile menu"
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="surface-card mt-3 flex flex-col gap-2 p-4 lg:hidden">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={linkClassName}
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label}
              </NavLink>
            ))}
            <div className="mt-2 grid grid-cols-3 gap-3">
              <Link
                to="/wishlist"
                className="relative flex h-11 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--panel-strong)] text-[var(--text-primary)]"
                onClick={() => setMobileMenuOpen(false)}
              >
                <Heart size={18} />
                {wishlistCount ? (
                  <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--brand)] px-1 text-[10px] font-semibold text-white">
                    {wishlistCount}
                  </span>
                ) : null}
              </Link>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  openCart();
                }}
                className="relative flex h-11 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--panel-strong)] text-[var(--text-primary)]"
              >
                <ShoppingBag size={18} />
                {cartCount ? (
                  <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--brand)] px-1 text-[10px] font-semibold text-white">
                    {cartCount}
                  </span>
                ) : null}
              </button>
              <button
                type="button"
                onClick={toggleTheme}
                className="flex h-11 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--panel-strong)] text-[var(--text-primary)]"
                aria-label="Toggle color mode"
              >
                {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
              </button>
            </div>
            {isAuthenticated ? (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  logout();
                }}
                className="btn-secondary mt-2"
              >
                <UserRound size={16} />
                {user?.firstName ? `Logout ${user.firstName}` : "Logout"}
              </button>
            ) : (
              <Link
                to="/login"
                className="btn-secondary mt-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                <UserRound size={16} />
                Sign in
              </Link>
            )}
          </div>
        )}
      </div>
    </header>
  );
}

export default Navbar;
