import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import SectionHeading from "../components/shared/SectionHeading.jsx";
import { formatPrice } from "../data/mock.js";
import { useShop } from "../context/ShopContext.jsx";

function CartPage() {
  const {
    cartItems,
    cartSubtotal,
    tax,
    grandTotal,
    removeFromCart,
    updateCartQuantity,
  } = useShop();

  return (
    <section className="section-wrap space-y-8">
      <SectionHeading
        eyebrow="Cart"
        title="Review your selected products"
        description="Update quantities, remove items, and keep an eye on your totals before checkout."
      />

      {cartItems.length ? (
        <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
          <div className="surface-card px-6 py-7">
            <div className="space-y-4">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col gap-4 rounded-[24px] bg-[var(--panel-strong)] p-4 sm:flex-row sm:items-center"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-24 w-full rounded-[20px] object-cover sm:w-24"
                  />
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-xl font-semibold">{item.name}</p>
                        <p className="copy-muted mt-2">{item.category}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id)}
                        className="text-[var(--text-muted)]"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2 rounded-full border border-[var(--border-strong)] px-2 py-1">
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                          className="flex h-9 w-9 items-center justify-center rounded-full"
                        >
                          <Minus size={15} />
                        </button>
                        <span className="min-w-8 text-center font-semibold">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                          className="flex h-9 w-9 items-center justify-center rounded-full"
                        >
                          <Plus size={15} />
                        </button>
                      </div>
                      <span className="text-lg font-semibold">{formatPrice(item.total)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <aside className="surface-card px-6 py-7">
            <h2 className="title-lg">Order summary</h2>
            <div className="mt-6 space-y-4 text-sm text-[var(--text-muted)]">
              <div className="flex items-center justify-between">
                <span>Subtotal</span>
                <span className="font-semibold text-[var(--text-primary)]">
                  {formatPrice(cartSubtotal)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span>Shipping</span>
                <span className="font-semibold text-[var(--text-primary)]">$0</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Tax estimate</span>
                <span className="font-semibold text-[var(--text-primary)]">
                  {formatPrice(tax)}
                </span>
              </div>
              <div className="flex items-center justify-between border-t border-[var(--border-soft)] pt-4 text-base">
                <span className="font-semibold text-[var(--text-primary)]">Grand total</span>
                <span className="font-semibold text-[var(--text-primary)]">
                  {formatPrice(grandTotal)}
                </span>
              </div>
            </div>
            <button type="button" className="btn-primary mt-8 w-full">
              Proceed to checkout
            </button>
          </aside>
        </div>
      ) : (
        <div className="surface-card px-6 py-12 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[var(--panel-strong)]">
            <ShoppingBag size={24} />
          </div>
          <p className="mt-5 text-xl font-semibold">Your cart is empty</p>
          <p className="mt-3 text-sm text-[var(--text-muted)]">
            Start adding products from the catalog and they will appear here automatically.
          </p>
          <Link to="/products" className="btn-primary mt-6">
            Browse products
          </Link>
        </div>
      )}
    </section>
  );
}

export default CartPage;
