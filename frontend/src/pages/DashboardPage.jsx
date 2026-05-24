import {
  Bell,
  CreditCard,
  Lock,
  MapPin,
  Package,
  Settings,
  ShieldCheck,
  Truck,
  UserRound,
} from "lucide-react";
import { useMemo, useState } from "react";
import { formatPrice } from "../data/mock.js";
import { useAuth } from "../context/AuthContext.jsx";

const dashboardSections = [
  { id: "profile", label: "Profile", icon: UserRound },
  { id: "orders", label: "My Orders", icon: Package },
  { id: "addresses", label: "Address Management", icon: MapPin },
  { id: "settings", label: "Account Settings", icon: Settings },
  { id: "tracking", label: "Order Tracking", icon: Truck },
];

const orderItems = [
  {
    id: "#LUMA-1048",
    date: "May 6, 2026",
    status: "Shipped",
    total: 289,
    items: 2,
  },
  {
    id: "#LUMA-1042",
    date: "May 2, 2026",
    status: "Delivered",
    total: 149,
    items: 1,
  },
  {
    id: "#LUMA-1037",
    date: "April 28, 2026",
    status: "Processing",
    total: 319,
    items: 3,
  },
];

const addressItems = [
  {
    title: "Home",
    recipient: "Demo User",
    address: "12 Palm Residency, Madhapur, Hyderabad, Telangana 500081",
    phone: "+91 98765 43210",
    primary: true,
  },
  {
    title: "Work",
    recipient: "Demo User",
    address: "Level 4, Orion Tech Park, Hitech City, Hyderabad, Telangana 500084",
    phone: "+91 91234 56789",
    primary: false,
  },
];

const trackingSteps = [
  { label: "Order placed", date: "May 6, 2026", complete: true },
  { label: "Packed", date: "May 6, 2026", complete: true },
  { label: "Shipped", date: "May 7, 2026", complete: true },
  { label: "Out for delivery", date: "Expected May 9, 2026", complete: false },
];

function DashboardPage() {
  const { user } = useAuth();
  const [activeSection, setActiveSection] = useState("profile");

  const displayName = useMemo(() => {
    if (!user) return "Guest User";
    return [user.firstName, user.lastName].filter(Boolean).join(" ") || user.email;
  }, [user]);

  const renderSection = () => {
    switch (activeSection) {
      case "orders":
        return (
          <div className="space-y-5">
            <div className="surface-card px-6 py-7">
              <h2 className="title-lg">My Orders</h2>
              <p className="copy-muted mt-3">
                Track past purchases, current order states, and total spend in one place.
              </p>
            </div>

            <div className="grid gap-4">
              {orderItems.map((order) => (
                <div key={order.id} className="surface-card px-6 py-6">
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                    <div>
                      <p className="text-sm uppercase tracking-[0.18em] text-[var(--text-muted)]">
                        {order.date}
                      </p>
                      <h3 className="mt-2 text-2xl font-semibold">{order.id}</h3>
                      <p className="mt-2 text-sm text-[var(--text-muted)]">
                        {order.items} item{order.items > 1 ? "s" : ""} • {formatPrice(order.total)}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-3">
                      <span className="rounded-full bg-[var(--panel-strong)] px-4 py-2 text-sm font-semibold">
                        {order.status}
                      </span>
                      <button type="button" className="btn-secondary">
                        View order
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case "addresses":
        return (
          <div className="space-y-5">
            <div className="surface-card px-6 py-7">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="title-lg">Address Management</h2>
                  <p className="copy-muted mt-3">
                    Save delivery locations and mark a primary address for faster checkout.
                  </p>
                </div>
                <button type="button" className="btn-primary">
                  Add new address
                </button>
              </div>
            </div>

            <div className="grid gap-5 lg:grid-cols-2">
              {addressItems.map((address) => (
                <div key={address.title} className="surface-card px-6 py-7">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-2xl font-semibold">{address.title}</h3>
                      <p className="mt-2 text-sm font-medium text-[var(--text-muted)]">
                        {address.recipient}
                      </p>
                    </div>
                    {address.primary ? (
                      <span className="rounded-full bg-[var(--brand)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-white">
                        Primary
                      </span>
                    ) : null}
                  </div>
                  <p className="copy-muted mt-4">{address.address}</p>
                  <p className="mt-4 text-sm text-[var(--text-muted)]">{address.phone}</p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <button type="button" className="btn-secondary">
                      Edit
                    </button>
                    <button type="button" className="btn-secondary">
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case "settings":
        return (
          <div className="space-y-5">
            <div className="surface-card px-6 py-7">
              <h2 className="title-lg">Account Settings</h2>
              <p className="copy-muted mt-3">
                Manage your preferences, password, and notification choices.
              </p>
            </div>

            <div className="grid gap-5 xl:grid-cols-2">
              <div className="surface-card px-6 py-7">
                <div className="flex items-center gap-3">
                  <Lock size={18} />
                  <h3 className="text-2xl font-semibold">Security</h3>
                </div>
                <div className="mt-5 grid gap-4">
                  <input className="input-control" type="password" placeholder="Current password" />
                  <input className="input-control" type="password" placeholder="New password" />
                  <input className="input-control" type="password" placeholder="Confirm password" />
                </div>
                <button type="button" className="btn-primary mt-5">
                  Update password
                </button>
              </div>

              <div className="surface-card px-6 py-7">
                <div className="flex items-center gap-3">
                  <Bell size={18} />
                  <h3 className="text-2xl font-semibold">Notifications</h3>
                </div>
                <div className="mt-5 space-y-4">
                  {[
                    "Order status updates",
                    "Flash sale alerts",
                    "New collection announcements",
                  ].map((setting) => (
                    <label
                      key={setting}
                      className="flex items-center justify-between rounded-[22px] bg-[var(--panel-strong)] px-4 py-4"
                    >
                      <span className="text-sm font-medium">{setting}</span>
                      <input type="checkbox" className="h-4 w-4 accent-[var(--brand)]" defaultChecked />
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );

      case "tracking":
        return (
          <div className="space-y-5">
            <div className="surface-card px-6 py-7">
              <h2 className="title-lg">Order Tracking UI</h2>
              <p className="copy-muted mt-3">
                A visual timeline helps users understand where their shipment currently is.
              </p>
            </div>

            <div className="surface-card px-6 py-7">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.18em] text-[var(--text-muted)]">
                    Tracking for
                  </p>
                  <h3 className="mt-2 text-2xl font-semibold">#LUMA-1048</h3>
                </div>
                <span className="rounded-full bg-[var(--panel-strong)] px-4 py-2 text-sm font-semibold">
                  In transit
                </span>
              </div>

              <div className="mt-8 space-y-6">
                {trackingSteps.map((step, index) => (
                  <div key={step.label} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div
                        className={[
                          "flex h-10 w-10 items-center justify-center rounded-full border",
                          step.complete
                            ? "border-[var(--brand)] bg-[var(--brand)] text-white"
                            : "border-[var(--border-strong)] bg-[var(--panel-strong)] text-[var(--text-muted)]",
                        ].join(" ")}
                      >
                        {index + 1}
                      </div>
                      {index < trackingSteps.length - 1 ? (
                        <div className="h-12 w-px bg-[var(--border-strong)]" />
                      ) : null}
                    </div>
                    <div className="pt-1">
                      <p className="font-semibold">{step.label}</p>
                      <p className="mt-1 text-sm text-[var(--text-muted)]">{step.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      default:
        return (
          <div className="space-y-5">
            <div className="surface-card px-6 py-7">
              <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <p className="eyebrow">Profile</p>
                  <h2 className="title-lg mt-5">Welcome back, {displayName}</h2>
                  <p className="copy-muted mt-3 max-w-2xl">
                    This is your account overview for profile details, saved activity, and account
                    health.
                  </p>
                </div>
                <div className="grid gap-3 sm:grid-cols-3">
                  {[
                    { label: "Orders placed", value: "12" },
                    { label: "Wishlist items", value: "5" },
                    { label: "Saved addresses", value: "2" },
                  ].map((item) => (
                    <div key={item.label} className="rounded-[24px] bg-[var(--panel-strong)] p-4">
                      <p className="text-2xl font-semibold">{item.value}</p>
                      <p className="mt-1 text-sm text-[var(--text-muted)]">{item.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid gap-5 xl:grid-cols-[1fr_0.8fr]">
              <div className="surface-card px-6 py-7">
                <h3 className="text-2xl font-semibold">Personal information</h3>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-[22px] bg-[var(--panel-strong)] p-4">
                    <p className="text-sm uppercase tracking-[0.18em] text-[var(--text-muted)]">
                      Full name
                    </p>
                    <p className="mt-2 font-semibold">{displayName}</p>
                  </div>
                  <div className="rounded-[22px] bg-[var(--panel-strong)] p-4">
                    <p className="text-sm uppercase tracking-[0.18em] text-[var(--text-muted)]">
                      Email
                    </p>
                    <p className="mt-2 font-semibold">{user?.email || "demo@lumacart.com"}</p>
                  </div>
                </div>
              </div>

              <div className="surface-card px-6 py-7">
                <div className="flex items-center gap-3">
                  <ShieldCheck size={18} />
                  <h3 className="text-2xl font-semibold">Account health</h3>
                </div>
                <div className="mt-6 space-y-4">
                  {[
                    "Email verified",
                    "Strong password enabled",
                    "Default address saved",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center justify-between rounded-[22px] bg-[var(--panel-strong)] px-4 py-4"
                    >
                      <span className="text-sm font-medium">{item}</span>
                      <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-emerald-600 dark:text-emerald-300">
                        Done
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <section className="section-wrap">
      <div className="grid gap-6 xl:grid-cols-[280px_minmax(0,1fr)]">
        <aside className="surface-card h-fit px-4 py-4 sm:px-5">
          <div className="border-b border-[var(--border-soft)] px-2 pb-4">
            <p className="text-sm uppercase tracking-[0.18em] text-[var(--text-muted)]">
              User dashboard
            </p>
            <h1 className="mt-3 text-2xl font-semibold">{displayName}</h1>
            <p className="mt-2 text-sm text-[var(--text-muted)]">{user?.email}</p>
          </div>

          <nav className="mt-4 grid gap-2">
            {dashboardSections.map((section) => {
              const Icon = section.icon;
              const active = activeSection === section.id;

              return (
                <button
                  key={section.id}
                  type="button"
                  onClick={() => setActiveSection(section.id)}
                  className={[
                    "flex items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-semibold transition",
                    active
                      ? "bg-[var(--brand)] text-white"
                      : "bg-transparent text-[var(--text-muted)] hover:bg-[var(--panel-strong)] hover:text-[var(--text-primary)]",
                  ].join(" ")}
                >
                  <Icon size={18} />
                  <span>{section.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="mt-5 rounded-[22px] bg-[var(--panel-strong)] p-4">
            <div className="flex items-center gap-3">
              <CreditCard size={18} />
              <p className="font-semibold">Rewards</p>
            </div>
            <p className="mt-3 text-sm text-[var(--text-muted)]">
              You are 2 purchases away from unlocking premium member perks.
            </p>
          </div>
        </aside>

        <div>{renderSection()}</div>
      </div>
    </section>
  );
}

export default DashboardPage;
