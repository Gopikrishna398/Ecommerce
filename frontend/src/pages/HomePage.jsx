import { ArrowRight, BadgePercent, MoveRight, ShoppingCart, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import ProductCard from "../components/shared/ProductCard.jsx";
import SectionHeading from "../components/shared/SectionHeading.jsx";
import {
  categories,
  featuredProducts,
  heroStats,
  testimonials,
  trendingProducts,
} from "../data/mock.js";

const sectionVariant = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

function HomePage() {
  return (
    <div className="space-y-10 sm:space-y-14">
      <section className="section-wrap">
        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <motion.div
            variants={sectionVariant}
            initial="hidden"
            animate="visible"
            className="surface-card overflow-hidden px-6 py-8 sm:px-8 sm:py-10"
          >
            <span className="eyebrow">Modern fashion marketplace</span>
            <h1 className="title-xl mt-5 max-w-3xl">
              Fresh fits, trending sneakers, and premium essentials in one refined storefront.
            </h1>
            <p className="copy-muted mt-4 max-w-2xl">
              Discover elevated everyday style with curated collections, limited-time offers, and
              product browsing designed for a modern ecommerce experience.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/products" className="btn-primary">
                Shop collection
                <ArrowRight size={16} />
              </Link>
              <Link to="/cart" className="btn-secondary">
                <ShoppingCart size={16} />
                View cart
              </Link>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {heroStats.map((item) => (
                <div key={item.label} className="rounded-[24px] bg-[var(--panel-strong)] p-4">
                  <p className="text-2xl font-semibold">{item.value}</p>
                  <p className="mt-1 text-sm text-[var(--text-muted)]">{item.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            variants={sectionVariant}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.08, duration: 0.5, ease: "easeOut" }}
            className="surface-card p-4 sm:p-5"
          >
            <div className="grid h-full gap-4 sm:grid-cols-2">
              <div className="rounded-[28px] bg-gradient-to-br from-orange-500 via-amber-300 to-orange-100 p-5 text-slate-950">
                <p className="text-xs font-semibold uppercase tracking-[0.24em]">New season</p>
                <h2 className="mt-4 text-3xl font-semibold">Urban motion</h2>
                <p className="mt-3 text-sm leading-6 text-slate-800/80">
                  Lightweight fits and performance footwear built for everyday movement.
                </p>
              </div>
              <div className="flex flex-col gap-4">
                <div className="rounded-[28px] bg-[var(--panel-strong)] p-5">
                  <div className="flex items-center gap-3 text-[var(--brand)]">
                    <Sparkles size={18} />
                    <p className="text-sm font-semibold uppercase tracking-[0.18em]">
                      Curated picks
                    </p>
                  </div>
                  <p className="mt-4 text-lg font-semibold">
                    Handpicked products that look sharp on desktop and mobile.
                  </p>
                </div>
                <div className="rounded-[28px] bg-[var(--panel-strong)] p-5">
                  <div className="flex items-center gap-3 text-[var(--brand)]">
                    <BadgePercent size={18} />
                    <p className="text-sm font-semibold uppercase tracking-[0.18em]">Flash deal</p>
                  </div>
                  <p className="mt-4 text-lg font-semibold">
                    Save up to 40% on select styles until this weekend.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <motion.section
        variants={sectionVariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="section-wrap"
      >
        <SectionHeading
          eyebrow="Featured products"
          title="Best picks from our curated drop"
          description="These flagship products lead the homepage and set the tone for your catalog experience."
        />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </motion.section>

      <motion.section
        variants={sectionVariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="section-wrap"
      >
        <SectionHeading
          eyebrow="Trending now"
          title="Fast-moving styles shoppers are loving"
          description="A second product block keeps the homepage feeling rich and gives room for demand-driven merchandising."
        />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {trendingProducts.map((product) => (
            <ProductCard key={product.id} product={product} size="tall" />
          ))}
        </div>
      </motion.section>

      <motion.section
        variants={sectionVariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="section-wrap"
      >
        <SectionHeading
          eyebrow="Categories"
          title="Shop by mood, category, and style direction"
          description="Category blocks help users enter the catalog from a more visual starting point."
        />
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {categories.map((category) => (
            <div
              key={category.title}
              className={`surface-card bg-gradient-to-br ${category.accent} px-6 py-7`}
            >
              <h3 className="text-2xl font-semibold">{category.title}</h3>
              <p className="copy-muted mt-3">{category.description}</p>
              <Link
                to="/products"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[var(--brand)]"
              >
                Explore
                <MoveRight size={16} />
              </Link>
            </div>
          ))}
        </div>
      </motion.section>

      <motion.section
        variants={sectionVariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="section-wrap"
      >
        <div className="surface-card overflow-hidden px-6 py-8 sm:px-8 sm:py-10">
          <div className="grid gap-6 lg:grid-cols-[1fr_0.7fr] lg:items-center">
            <div>
              <span className="eyebrow">Flash sale</span>
              <h2 className="title-lg mt-5">Weekend deals up to 40% off on footwear and menswear</h2>
              <p className="copy-muted mt-4 max-w-2xl">
                Create urgency with an offer-led banner. This section is perfect for countdowns,
                promo codes, or campaign launches.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/products" className="btn-primary">
                  Shop flash sale
                </Link>
                <button type="button" className="btn-secondary">
                  Use code: FLASH40
                </button>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {["12h", "24m", "36s"].map((time, index) => (
                <div key={time} className="rounded-[24px] bg-[var(--panel-strong)] p-5 text-center">
                  <p className="text-3xl font-semibold">{time}</p>
                  <p className="mt-2 text-xs uppercase tracking-[0.2em] text-[var(--text-muted)]">
                    {index === 0 ? "Hours" : index === 1 ? "Minutes" : "Seconds"}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.section>

      <motion.section
        variants={sectionVariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="section-wrap"
      >
        <SectionHeading
          eyebrow="Testimonials"
          title="What customers are saying about the experience"
          description="Social proof helps the homepage feel more complete and trustworthy."
        />
        <div className="grid gap-5 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <div key={testimonial.name} className="surface-card px-6 py-7">
              <p className="text-lg leading-8 text-[var(--text-primary)]">"{testimonial.quote}"</p>
              <div className="mt-6">
                <p className="font-semibold">{testimonial.name}</p>
                <p className="text-sm text-[var(--text-muted)]">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.section>

      <motion.section
        variants={sectionVariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="section-wrap"
      >
        <div className="surface-card px-6 py-8 sm:px-8 sm:py-10">
          <div className="grid gap-6 lg:grid-cols-[1fr_0.8fr] lg:items-center">
            <div>
              <span className="eyebrow">Newsletter</span>
              <h2 className="title-lg mt-5">Get launch drops, style edits, and exclusive sale access</h2>
              <p className="copy-muted mt-4 max-w-2xl">
                Keep shoppers engaged with a lightweight signup section that can later connect to
                your backend or email provider.
              </p>
            </div>
            <form className="grid gap-3 sm:grid-cols-[1fr_auto]">
              <input
                type="email"
                placeholder="Enter your email"
                className="input-control"
              />
              <button type="submit" className="btn-primary sm:px-8">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </motion.section>
    </div>
  );
}

export default HomePage;
