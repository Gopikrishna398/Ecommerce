import {
  BarChart3,
  Boxes,
  LayoutDashboard,
  Package,
  PencilLine,
  ShoppingCart,
  TrendingUp,
  Users,
} from "lucide-react";
import { useMemo, useState } from "react";
import { formatPrice } from "../data/mock.js";

const adminSections = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "products", label: "Products", icon: Boxes },
  { id: "orders", label: "Orders", icon: ShoppingCart },
  { id: "users", label: "Users", icon: Users },
  { id: "sales", label: "Sales", icon: BarChart3 },
];

const analyticsCards = [
  { label: "Revenue", value: "$48.2k", change: "+18.4%" },
  { label: "Orders", value: "1,284", change: "+9.2%" },
  { label: "Customers", value: "3,921", change: "+11.7%" },
  { label: "Conversion", value: "5.8%", change: "+1.2%" },
];

const adminProducts = [
  { id: "PR-101", name: "Runner Shoe", category: "Footwear", stock: 38, price: 249, status: "Active" },
  { id: "PR-102", name: "Street Sneaker", category: "Footwear", stock: 14, price: 319, status: "Low stock" },
  { id: "PR-103", name: "Men's Pants", category: "Fashion", stock: 52, price: 129, status: "Active" },
  { id: "PR-104", name: "Velocity Runner", category: "Footwear", stock: 0, price: 229, status: "Draft" },
];

const adminOrders = [
  { id: "#LUMA-1048", customer: "Aarav Sharma", total: 289, status: "Shipped", date: "May 6, 2026" },
  { id: "#LUMA-1046", customer: "Nisha Reddy", total: 149, status: "Processing", date: "May 5, 2026" },
  { id: "#LUMA-1041", customer: "Rahul Kumar", total: 319, status: "Delivered", date: "May 4, 2026" },
];

const adminUsers = [
  { name: "Aarav Sharma", email: "aarav@example.com", orders: 8, status: "Active" },
  { name: "Nisha Reddy", email: "nisha@example.com", orders: 5, status: "VIP" },
  { name: "Rahul Kumar", email: "rahul@example.com", orders: 3, status: "Active" },
  { name: "Meera Jain", email: "meera@example.com", orders: 1, status: "New" },
];

const salesData = [
  { label: "Mon", value: 38 },
  { label: "Tue", value: 52 },
  { label: "Wed", value: 44 },
  { label: "Thu", value: 67 },
  { label: "Fri", value: 72 },
  { label: "Sat", value: 58 },
  { label: "Sun", value: 49 },
];

function AdminDashboardPage() {
  const [activeSection, setActiveSection] = useState("overview");

  const highestSalesValue = useMemo(
    () => Math.max(...salesData.map((item) => item.value)),
    [],
  );

  const renderOverview = () => (
    <div className="space-y-5">
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {analyticsCards.map((card) => (
          <div key={card.label} className="surface-card px-6 py-6">
            <p className="text-sm uppercase tracking-[0.18em] text-[var(--text-muted)]">{card.label}</p>
            <p className="mt-4 text-4xl font-semibold">{card.value}</p>
            <p className="mt-3 text-sm font-medium text-emerald-600 dark:text-emerald-300">
              {card.change} this month
            </p>
          </div>
        ))}
      </div>

      <div className="grid gap-5 xl:grid-cols-[1.05fr_0.95fr]">
        <div className="surface-card px-6 py-7">
          <div className="flex items-center gap-3">
            <TrendingUp size={18} />
            <h2 className="title-lg">Sales performance</h2>
          </div>
          <div className="mt-8 grid h-72 grid-cols-7 items-end gap-4">
            {salesData.map((item) => (
              <div key={item.label} className="flex h-full flex-col items-center justify-end gap-3">
                <div className="flex h-full w-full items-end">
                  <div
                    className="w-full rounded-t-3xl bg-gradient-to-t from-[var(--brand)] to-orange-300"
                    style={{ height: `${(item.value / highestSalesValue) * 100}%` }}
                  />
                </div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="surface-card px-6 py-7">
          <h2 className="title-lg">Recent orders</h2>
          <div className="mt-6 space-y-4">
            {adminOrders.map((order) => (
              <div key={order.id} className="rounded-[22px] bg-[var(--panel-strong)] p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold">{order.id}</p>
                    <p className="mt-1 text-sm text-[var(--text-muted)]">{order.customer}</p>
                  </div>
                  <span className="rounded-full bg-[var(--bg)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em]">
                    {order.status}
                  </span>
                </div>
                <div className="mt-4 flex items-center justify-between text-sm text-[var(--text-muted)]">
                  <span>{order.date}</span>
                  <span className="font-semibold text-[var(--text-primary)]">
                    {formatPrice(order.total)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderProducts = () => (
    <div className="space-y-5">
      <div className="grid gap-5 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="surface-card overflow-hidden">
          <div className="border-b border-[var(--border-soft)] px-6 py-5">
            <h2 className="title-lg">Product management</h2>
            <p className="copy-muted mt-3">Review stock, pricing, categories, and product status.</p>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-[var(--panel-strong)] text-[var(--text-muted)]">
                <tr>
                  <th className="px-6 py-4 font-semibold">Product</th>
                  <th className="px-6 py-4 font-semibold">Category</th>
                  <th className="px-6 py-4 font-semibold">Stock</th>
                  <th className="px-6 py-4 font-semibold">Price</th>
                  <th className="px-6 py-4 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody>
                {adminProducts.map((product) => (
                  <tr key={product.id} className="border-t border-[var(--border-soft)]">
                    <td className="px-6 py-4">
                      <p className="font-semibold">{product.name}</p>
                      <p className="mt-1 text-xs uppercase tracking-[0.14em] text-[var(--text-muted)]">
                        {product.id}
                      </p>
                    </td>
                    <td className="px-6 py-4">{product.category}</td>
                    <td className="px-6 py-4">{product.stock}</td>
                    <td className="px-6 py-4">{formatPrice(product.price)}</td>
                    <td className="px-6 py-4">
                      <span className="rounded-full bg-[var(--panel-strong)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em]">
                        {product.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="surface-card px-6 py-7">
          <div className="flex items-center gap-3">
            <PencilLine size={18} />
            <h2 className="title-lg">Add / Edit product</h2>
          </div>
          <form className="mt-6 grid gap-4">
            <input className="input-control" type="text" placeholder="Product name" />
            <div className="grid gap-4 sm:grid-cols-2">
              <input className="input-control" type="text" placeholder="Category" />
              <input className="input-control" type="number" placeholder="Price" />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <input className="input-control" type="number" placeholder="Stock" />
              <select className="input-control" defaultValue="Active">
                <option>Active</option>
                <option>Draft</option>
                <option>Low stock</option>
              </select>
            </div>
            <textarea className="input-control min-h-32" placeholder="Short description" />
            <div className="flex flex-wrap gap-3">
              <button type="button" className="btn-primary">Save product</button>
              <button type="button" className="btn-secondary">Reset form</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );

  const renderOrders = () => (
    <div className="space-y-5">
      <div className="surface-card px-6 py-7">
        <h2 className="title-lg">Order management UI</h2>
        <p className="copy-muted mt-3">Monitor customer orders, update status, and manage fulfillment flow.</p>
      </div>
      <div className="grid gap-4">
        {adminOrders.map((order) => (
          <div key={order.id} className="surface-card px-6 py-6">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.18em] text-[var(--text-muted)]">{order.date}</p>
                <h3 className="mt-2 text-2xl font-semibold">{order.id}</h3>
                <p className="mt-2 text-sm text-[var(--text-muted)]">{order.customer}</p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-[var(--panel-strong)] px-4 py-2 text-sm font-semibold">
                  {formatPrice(order.total)}
                </span>
                <select className="input-control min-w-40 py-2" defaultValue={order.status}>
                  <option>Processing</option>
                  <option>Shipped</option>
                  <option>Delivered</option>
                  <option>Cancelled</option>
                </select>
                <button type="button" className="btn-secondary">View details</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderUsers = () => (
    <div className="space-y-5">
      <div className="surface-card px-6 py-7">
        <h2 className="title-lg">User management</h2>
        <p className="copy-muted mt-3">Track customer activity, status, and purchase volume from one place.</p>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        {adminUsers.map((user) => (
          <div key={user.email} className="surface-card px-6 py-7">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-2xl font-semibold">{user.name}</h3>
                <p className="mt-2 text-sm text-[var(--text-muted)]">{user.email}</p>
              </div>
              <span className="rounded-full bg-[var(--panel-strong)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em]">
                {user.status}
              </span>
            </div>
            <div className="mt-6 rounded-[22px] bg-[var(--panel-strong)] p-4">
              <p className="text-sm uppercase tracking-[0.16em] text-[var(--text-muted)]">Orders</p>
              <p className="mt-2 text-3xl font-semibold">{user.orders}</p>
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              <button type="button" className="btn-secondary">View profile</button>
              <button type="button" className="btn-secondary">Manage access</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderSales = () => (
    <div className="space-y-5">
      <div className="surface-card px-6 py-7">
        <h2 className="title-lg">Sales charts</h2>
        <p className="copy-muted mt-3">A visual summary of weekly sales performance, revenue rhythm, and demand peaks.</p>
      </div>

      <div className="grid gap-5 xl:grid-cols-[1.15fr_0.85fr]">
        <div className="surface-card px-6 py-7">
          <h3 className="text-2xl font-semibold">Weekly revenue trend</h3>
          <div className="mt-8 grid h-72 grid-cols-7 items-end gap-4">
            {salesData.map((item) => (
              <div key={item.label} className="flex h-full flex-col items-center justify-end gap-3">
                <div className="flex h-full w-full items-end">
                  <div
                    className="w-full rounded-t-3xl bg-gradient-to-t from-cyan-500 to-emerald-300"
                    style={{ height: `${(item.value / highestSalesValue) * 100}%` }}
                  />
                </div>
                <div className="text-center">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
                    {item.label}
                  </p>
                  <p className="mt-1 text-sm font-medium">{formatPrice(item.value * 100)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="surface-card px-6 py-7">
          <h3 className="text-2xl font-semibold">Top channels</h3>
          <div className="mt-6 space-y-4">
            {[
              { label: "Organic search", value: "38%" },
              { label: "Direct traffic", value: "26%" },
              { label: "Social media", value: "19%" },
              { label: "Referral partners", value: "17%" },
            ].map((channel) => (
              <div key={channel.label} className="rounded-[22px] bg-[var(--panel-strong)] p-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-medium">{channel.label}</span>
                  <span className="text-sm font-semibold text-[var(--brand)]">{channel.value}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderActiveSection = () => {
    switch (activeSection) {
      case "products":
        return renderProducts();
      case "orders":
        return renderOrders();
      case "users":
        return renderUsers();
      case "sales":
        return renderSales();
      default:
        return renderOverview();
    }
  };

  return (
    <section className="section-wrap">
      <div className="grid gap-6 xl:grid-cols-[290px_minmax(0,1fr)]">
        <aside className="surface-card h-fit px-4 py-4 sm:px-5">
          <div className="border-b border-[var(--border-soft)] px-2 pb-4">
            <p className="text-sm uppercase tracking-[0.18em] text-[var(--text-muted)]">
              Admin workspace
            </p>
            <h1 className="mt-3 text-2xl font-semibold">Commerce control center</h1>
            <p className="mt-2 text-sm text-[var(--text-muted)]">
              Manage catalog, customers, orders, and sales from one modern dashboard.
            </p>
          </div>

          <nav className="mt-4 grid gap-2">
            {adminSections.map((section) => {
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
              <Package size={18} />
              <p className="font-semibold">Inventory alert</p>
            </div>
            <p className="mt-3 text-sm text-[var(--text-muted)]">
              4 products need stock attention this week. Review the product tab for details.
            </p>
          </div>
        </aside>

        <div>{renderActiveSection()}</div>
      </div>
    </section>
  );
}

export default AdminDashboardPage;
