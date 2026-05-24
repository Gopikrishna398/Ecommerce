import { Heart, ShieldCheck, Truck } from "lucide-react";
import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import ProductCard from "../components/shared/ProductCard.jsx";
import RatingStars from "../components/shared/RatingStars.jsx";
import SectionHeading from "../components/shared/SectionHeading.jsx";
import { allProducts, formatPrice } from "../data/mock.js";
import { useShop } from "../context/ShopContext.jsx";

function ProductDetailsPage() {
  const { productId } = useParams();
  const product = allProducts.find((item) => item.id === productId) || allProducts[0];
  const [activeImage, setActiveImage] = useState("");
  const selectedImage = product.gallery.includes(activeImage) ? activeImage : product.gallery[0];
  const { addToCart, isWishlisted, toggleWishlist } = useShop();

  const relatedProducts = useMemo(
    () =>
      allProducts
        .filter((item) => item.id !== product.id && item.category === product.category)
        .slice(0, 3),
    [product.category, product.id],
  );

  return (
    <section className="section-wrap space-y-10">
      <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="surface-card p-5 sm:p-6">
          <img
            src={selectedImage}
            alt={product.name}
            className="h-[420px] w-full rounded-[28px] object-cover sm:h-[500px]"
          />
          <div className="mt-4 grid grid-cols-3 gap-3">
            {product.gallery.map((image, index) => {
              const selected = image === selectedImage;
              return (
                <button
                  key={`${image}-${index}`}
                  type="button"
                  onClick={() => setActiveImage(image)}
                  className={[
                    "overflow-hidden rounded-[20px] border bg-[var(--panel-strong)] p-1 transition",
                    selected ? "border-[var(--brand)]" : "border-[var(--border-strong)]",
                  ].join(" ")}
                >
                  <img
                    src={image}
                    alt={`${product.name} preview ${index + 1}`}
                    className="h-24 w-full rounded-[16px] object-cover"
                  />
                </button>
              );
            })}
          </div>
        </div>

        <div className="surface-card px-6 py-8">
          <p className="text-sm uppercase tracking-[0.2em] text-[var(--text-muted)]">
            {product.category}
          </p>
          <h1 className="title-lg mt-4">{product.name}</h1>
          <div className="mt-4">
            <RatingStars rating={product.rating} reviews={product.reviews} />
          </div>

          <div className="mt-6 flex items-center gap-3">
            <span className="rounded-full bg-[var(--panel-strong)] px-4 py-2 text-2xl font-semibold">
              {formatPrice(product.price)}
            </span>
            {product.badge ? (
              <span className="rounded-full border border-[var(--border-strong)] px-4 py-2 text-sm font-semibold uppercase tracking-[0.14em] text-[var(--brand)]">
                {product.badge}
              </span>
            ) : null}
          </div>

          <p className="copy-muted mt-6">{product.description}</p>

          <div className="mt-8 grid gap-4">
            <div className="rounded-[24px] bg-[var(--panel-strong)] p-4">
              <div className="flex items-center gap-3">
                <Truck size={18} />
                <p className="font-semibold">Free shipping on orders above $199</p>
              </div>
            </div>
            <div className="rounded-[24px] bg-[var(--panel-strong)] p-4">
              <div className="flex items-center gap-3">
                <ShieldCheck size={18} />
                <p className="font-semibold">7-day easy return and secure checkout</p>
              </div>
            </div>
            <div className="rounded-[24px] bg-[var(--panel-strong)] p-4">
              <div className="flex items-center gap-3">
                <Heart size={18} />
                <p className="font-semibold">Save to wishlist and compare later</p>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <button type="button" onClick={() => addToCart(product.id)} className="btn-primary">
              Add to cart
            </button>
            <button
              type="button"
              onClick={() => toggleWishlist(product.id)}
              className="btn-secondary"
            >
              {isWishlisted(product.id) ? "Remove from wishlist" : "Save to wishlist"}
            </button>
          </div>
        </div>
      </div>

      <div className="surface-card px-6 py-7">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <SectionHeading
            eyebrow="Product details"
            title="A flexible details view ready for real backend content"
            description="This structure supports gallery images, ratings, pricing, description, and product-level call-to-actions."
          />
          <Link to="/products" className="btn-secondary w-full sm:w-auto">
            Back to products
          </Link>
        </div>
      </div>

      <div>
        <SectionHeading
          eyebrow="Related products"
          title="More items shoppers may also like"
          description="Use category-aware recommendations to keep the browsing flow going."
        />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {relatedProducts.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProductDetailsPage;
