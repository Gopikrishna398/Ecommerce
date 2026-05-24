import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { Link } from "react-router-dom";
import { formatPrice } from "../../data/mock.js";
import { useShop } from "../../context/ShopContext.jsx";

function CartDrawer() {
  const {
    cartItems,
    cartSubtotal,
    tax,
    grandTotal,
    isCartOpen,
    closeCart,
    removeFromCart,
    updateCartQuantity,
  } = useShop();

  return (
    <>
      <div
        onClick={closeCart}
        className={[
          "fixed inset-0 z-40 bg-slate-950/40 transition",
          isCartOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0",
        ].join(" ")}
      />

      <aside
        className={[
          "fixed right-0 top-0 z-50 flex h-screen w-full max-w-md flex-col border-l border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-2xl transition-transform duration-300",
          isCartOpen ? "translate-x-0" : "translate-x-full",
        ].join(" ")}
      >
        <div className="flex items-center justify-between border-b border-[var(--border-soft)] px-5 py-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--panel-strong)]">
              <ShoppingBag size={18} />
            </span>
            <div>
              <p className="font-semibold">Your cart</p>
              <p className="text-sm text-[var(--text-muted)]">{cartItems.length} items ready</p>
            </div>
          </div>
          <button
            type="button"
            onClick={closeCart}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--panel-strong)]"
          >
            <X size={18} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5">
          {cartItems.length ? (
            <div className="space-y-4">
              {cartItems.map((item) => (
                <div key={item.id} className="rounded-[24px] bg-[var(--panel)] p-4">
                  <div className="flex gap-4">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-24 w-24 rounded-[18px] object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="font-semibold">{item.name}</p>
                          <p className="mt-1 text-sm text-[var(--text-muted)]">{item.category}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.id)}
                          className="text-[var(--text-muted)]"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>

                      <div className="mt-4 flex items-center justify-between">
                        <div className="flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--panel-strong)] px-2 py-1">
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                            className="flex h-8 w-8 items-center justify-center rounded-full"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="min-w-8 text-center text-sm font-semibold">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                            className="flex h-8 w-8 items-center justify-center rounded-full"
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                        <span className="font-semibold">{formatPrice(item.total)}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <p className="text-xl font-semibold">Your cart is empty</p>
              <p className="mt-3 max-w-xs text-sm text-[var(--text-muted)]">
                Add products from the catalog and they will appear here instantly.
              </p>
            </div>
          )}
        </div>

        <div className="border-t border-[var(--border-soft)] px-5 py-5">
          <div className="space-y-3 text-sm text-[var(--text-muted)]">
            <div className="flex items-center justify-between">
              <span>Subtotal</span>
              <span className="font-semibold text-[var(--text-primary)]">
                {formatPrice(cartSubtotal)}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span>Tax</span>
              <span className="font-semibold text-[var(--text-primary)]">{formatPrice(tax)}</span>
            </div>
            <div className="flex items-center justify-between text-base">
              <span className="font-semibold text-[var(--text-primary)]">Total</span>
              <span className="font-semibold text-[var(--text-primary)]">
                {formatPrice(grandTotal)}
              </span>
            </div>
          </div>

          <div className="mt-5 grid gap-3">
            <Link to="/cart" onClick={closeCart} className="btn-primary w-full">
              Go to cart
            </Link>
            <Link to="/products" onClick={closeCart} className="btn-secondary w-full">
              Continue shopping
            </Link>
          </div>
        </div>
      </aside>
    </>
  );
}

export default CartDrawer;
