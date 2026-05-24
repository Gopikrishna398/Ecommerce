import { Heart, ShoppingBag, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import SectionHeading from "../components/shared/SectionHeading.jsx";
import { formatPrice } from "../data/mock.js";
import { useShop } from "../context/ShopContext.jsx";

function WishlistPage() {
  const { wishlistItems, moveWishlistItemToCart, toggleWishlist } = useShop();

  return (
    <section className="section-wrap space-y-8">
      <SectionHeading
        eyebrow="Wishlist"
        title="Saved pieces for later"
        description="Your wishlist stays in local storage so the products you like are still here when you return."
      />

      {wishlistItems.length ? (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {wishlistItems.map((item) => (
            <article key={item.id} className="surface-card overflow-hidden p-4">
              <img
                src={item.image}
                alt={item.name}
                className="h-64 w-full rounded-[24px] object-cover"
              />
              <div className="mt-5 flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm uppercase tracking-[0.18em] text-[var(--text-muted)]">
                    {item.category}
                  </p>
                  <h3 className="mt-2 text-xl font-semibold">{item.name}</h3>
                </div>
                <span className="rounded-full bg-[var(--panel-strong)] px-3 py-2 text-sm font-semibold">
                  {formatPrice(item.price)}
                </span>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => moveWishlistItemToCart(item.id)}
                  className="btn-primary w-full"
                >
                  <ShoppingBag size={16} />
                  Add to cart
                </button>
                <button
                  type="button"
                  onClick={() => toggleWishlist(item.id)}
                  className="btn-secondary w-full"
                >
                  <Trash2 size={16} />
                  Remove
                </button>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="surface-card px-6 py-12 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[var(--panel-strong)]">
            <Heart size={24} />
          </div>
          <p className="mt-5 text-xl font-semibold">Your wishlist is empty</p>
          <p className="mt-3 text-sm text-[var(--text-muted)]">
            Save products from the catalog or details page to keep track of what you want.
          </p>
          <Link to="/products" className="btn-primary mt-6">
            Browse products
          </Link>
        </div>
      )}
    </section>
  );
}

export default WishlistPage;
