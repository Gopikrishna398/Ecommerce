import { Search, SlidersHorizontal } from "lucide-react";
import { useMemo, useState } from "react";
import Pagination from "../components/shared/Pagination.jsx";
import ProductCard from "../components/shared/ProductCard.jsx";
import SectionHeading from "../components/shared/SectionHeading.jsx";
import { allProducts, sortOptions } from "../data/mock.js";

const ITEMS_PER_PAGE = 6;

function ProductsPage() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedSort, setSelectedSort] = useState("featured");
  const [maxPrice, setMaxPrice] = useState(350);
  const [currentPage, setCurrentPage] = useState(1);

  const categories = useMemo(
    () => ["All", ...new Set(allProducts.map((product) => product.category))],
    [],
  );

  const filteredProducts = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    const visibleProducts = allProducts.filter((product) => {
      const matchesSearch =
        !normalizedSearch ||
        product.name.toLowerCase().includes(normalizedSearch) ||
        product.category.toLowerCase().includes(normalizedSearch);

      const matchesCategory =
        selectedCategory === "All" || product.category === selectedCategory;

      const matchesPrice = product.price <= maxPrice;

      return matchesSearch && matchesCategory && matchesPrice;
    });

    switch (selectedSort) {
      case "price-low":
        return [...visibleProducts].sort((a, b) => a.price - b.price);
      case "price-high":
        return [...visibleProducts].sort((a, b) => b.price - a.price);
      case "rating":
        return [...visibleProducts].sort((a, b) => b.rating - a.rating);
      case "name":
        return [...visibleProducts].sort((a, b) => a.name.localeCompare(b.name));
      default:
        return visibleProducts;
    }
  }, [maxPrice, search, selectedCategory, selectedSort]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / ITEMS_PER_PAGE));
  const visibleCurrentPage = Math.min(currentPage, totalPages);

  const paginatedProducts = useMemo(() => {
    const start = (visibleCurrentPage - 1) * ITEMS_PER_PAGE;
    return filteredProducts.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredProducts, visibleCurrentPage]);

  const updateFilter = (setter) => (value) => {
    setter(value);
    setCurrentPage(1);
  };

  return (
    <section className="section-wrap space-y-8">
      <div className="surface-card px-6 py-7">
        <div className="flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
          <SectionHeading
            eyebrow="Catalog"
            title="Browse the storefront collection"
            description="Search, filter, sort, and page through the catalog with reusable UI that can later plug into your backend product API."
          />

          <div className="grid gap-4 sm:grid-cols-2 xl:w-[720px] xl:grid-cols-[1.25fr_0.85fr_0.8fr]">
            <label className="relative block">
              <Search
                size={18}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
              />
              <input
                value={search}
                onChange={(event) => updateFilter(setSearch)(event.target.value)}
                type="search"
                placeholder="Search products or categories"
                className="input-control pl-11"
              />
            </label>

            <select
              value={selectedCategory}
              onChange={(event) => updateFilter(setSelectedCategory)(event.target.value)}
              className="input-control"
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>

            <select
              value={selectedSort}
              onChange={(event) => updateFilter(setSelectedSort)(event.target.value)}
              className="input-control"
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-6 grid gap-5 rounded-[26px] bg-[var(--panel-strong)] p-5 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-[var(--text-muted)]">
              <SlidersHorizontal size={16} />
              Price filter
            </div>
            <p className="mt-3 text-sm text-[var(--text-muted)]">
              Show products priced up to <span className="font-semibold text-[var(--text-primary)]">${maxPrice}</span>
            </p>
            <input
              value={maxPrice}
              onChange={(event) => updateFilter(setMaxPrice)(Number(event.target.value))}
              type="range"
              min="100"
              max="350"
              step="10"
              className="mt-4 w-full accent-[var(--brand)]"
            />
          </div>

          <div className="rounded-[22px] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--text-muted)]">
            {filteredProducts.length} product{filteredProducts.length === 1 ? "" : "s"} found
          </div>
        </div>
      </div>

      {paginatedProducts.length ? (
        <>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {paginatedProducts.map((product) => (
              <ProductCard key={product.id} product={product} size="tall" />
            ))}
          </div>

          <Pagination
            currentPage={visibleCurrentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </>
      ) : (
        <div className="surface-card px-6 py-12 text-center">
          <p className="text-lg font-semibold">No products match these filters</p>
          <p className="copy-muted mt-3">Try a different search term, category, or price range.</p>
        </div>
      )}
    </section>
  );
}

export default ProductsPage;
