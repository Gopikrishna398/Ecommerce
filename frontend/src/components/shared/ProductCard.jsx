import { Heart, ShoppingBag } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { formatPrice } from "../../data/mock.js";
import { useShop } from "../../context/ShopContext.jsx";
import RatingStars from "./RatingStars.jsx";

function ProductCard({ product, size = "default" }) {
  const navigate = useNavigate();
  const { addToCart, isWishlisted, toggleWishlist } = useShop();
  const imageHeight = size === "tall" ? "h-64 sm:h-72" : "h-52";
  const wishlisted = isWishlisted(product.id);

  return (
    <article
      onClick={() => navigate(`/products/${product.id}`)}
      className="surface-card group block cursor-pointer overflow-hidden p-4 transition duration-300 hover:-translate-y-1.5"
    >
      <div className="relative overflow-hidden rounded-[24px]">
        <img
          src={product.image}
          alt={product.name}
          className={`${imageHeight} w-full object-cover transition duration-500 group-hover:scale-[1.04]`}
        />
        {product.badge ? (
          <span className="absolute left-3 top-3 rounded-full bg-[var(--panel-strong)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-primary)]">
            {product.badge}
          </span>
        ) : null}
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            toggleWishlist(product.id);
          }}
          className={[
            "absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full border bg-[var(--panel-strong)] transition",
            wishlisted
              ? "border-[var(--brand)] text-[var(--brand)]"
              : "border-[var(--border-strong)] text-[var(--text-primary)]",
          ].join(" ")}
          aria-label="Toggle wishlist"
        >
          <Heart size={18} className={wishlisted ? "fill-current" : ""} />
        </button>
      </div>

      <div className="mt-5 flex items-start justify-between gap-3">
        <div>
          <p className="text-sm uppercase tracking-[0.18em] text-[var(--text-muted)]">
            {product.category}
          </p>
          <h3 className="mt-2 text-xl font-semibold sm:text-2xl">{product.name}</h3>
        </div>
        <span className="rounded-full bg-[var(--panel-strong)] px-3 py-2 text-sm font-semibold">
          {formatPrice(product.price)}
        </span>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <RatingStars rating={product.rating} reviews={product.reviews} compact />
        <span className="text-sm font-semibold text-[var(--brand)]">View details</span>
      </div>

      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          addToCart(product.id);
        }}
        className="btn-primary mt-5 w-full"
      >
        <ShoppingBag size={16} />
        Add to cart
      </button>
    </article>
  );
}

export default ProductCard;
