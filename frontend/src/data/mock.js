export const allProducts = [
  {
    id: "mes-pants",
    name: "Men's Pants",
    category: "Fashion",
    price: 129,
    image: "/products/Mes-pants.jpg",
    gallery: ["/products/Mes-pants.jpg", "/products/Mes-pants.jpg", "/products/Mes-pants.jpg"],
    badge: "Best fit",
    rating: 4.8,
    reviews: 124,
    description:
      "Tailored everyday pants with a clean silhouette, breathable feel, and enough stretch for all-day comfort.",
  },
  {
    id: "shoe-1",
    name: "Runner Shoe",
    category: "Footwear",
    price: 249,
    image: "/products/shoe-1.jpg",
    gallery: ["/products/shoe-1.jpg", "/products/shoe-1.jpg", "/products/shoe-1.jpg"],
    badge: "Top rated",
    rating: 4.9,
    reviews: 208,
    description:
      "Performance-focused running shoes with lightweight cushioning, bold lines, and a fast everyday profile.",
  },
  {
    id: "shoe-2",
    name: "Street Sneaker",
    category: "Footwear",
    price: 319,
    image: "/products/shoe-2.jpg",
    gallery: ["/products/shoe-2.jpg", "/products/shoe-2.jpg", "/products/shoe-2.jpg"],
    badge: "New drop",
    rating: 4.7,
    reviews: 91,
    description:
      "A statement sneaker built for streetwear styling, with a sculpted sole and modern layered texture.",
  },
  {
    id: "tailored-weekday",
    name: "Tailored Weekday Pant",
    category: "Fashion",
    price: 149,
    image: "/products/Mes-pants.jpg",
    gallery: ["/products/Mes-pants.jpg", "/products/Mes-pants.jpg", "/products/Mes-pants.jpg"],
    badge: "Work edit",
    rating: 4.6,
    reviews: 76,
    description:
      "Refined weekday trousers with a crisp cut that transitions smoothly from office hours to evening plans.",
  },
  {
    id: "velocity-runner",
    name: "Velocity Runner",
    category: "Footwear",
    price: 229,
    image: "/products/shoe-1.jpg",
    gallery: ["/products/shoe-1.jpg", "/products/shoe-1.jpg", "/products/shoe-1.jpg"],
    badge: "Fast selling",
    rating: 4.9,
    reviews: 186,
    description:
      "A quick, lightweight running silhouette created for daily movement with a strong sport-inspired look.",
  },
  {
    id: "weekend-sneaker",
    name: "Weekend Sneaker",
    category: "Footwear",
    price: 279,
    image: "/products/shoe-2.jpg",
    gallery: ["/products/shoe-2.jpg", "/products/shoe-2.jpg", "/products/shoe-2.jpg"],
    badge: "Weekend pick",
    rating: 4.5,
    reviews: 63,
    description:
      "Relaxed premium sneakers designed for casual outfits, city walks, and versatile weekend styling.",
  },
  {
    id: "smart-casual-pant",
    name: "Smart Casual Pant",
    category: "Fashion",
    price: 139,
    image: "/products/Mes-pants.jpg",
    gallery: ["/products/Mes-pants.jpg", "/products/Mes-pants.jpg", "/products/Mes-pants.jpg"],
    badge: "Editor pick",
    rating: 4.8,
    reviews: 118,
    description:
      "Balanced between polished and relaxed, this pant is ideal for simple styling with a modern fit.",
  },
  {
    id: "urban-pace",
    name: "Urban Pace Shoe",
    category: "Footwear",
    price: 259,
    image: "/products/shoe-1.jpg",
    gallery: ["/products/shoe-1.jpg", "/products/shoe-1.jpg", "/products/shoe-1.jpg"],
    badge: "Fresh restock",
    rating: 4.7,
    reviews: 97,
    description:
      "Sporty urban trainers with balanced cushioning and a design language that fits both activewear and denim.",
  },
  {
    id: "metro-sneaker",
    name: "Metro Sneaker",
    category: "Footwear",
    price: 299,
    image: "/products/shoe-2.jpg",
    gallery: ["/products/shoe-2.jpg", "/products/shoe-2.jpg", "/products/shoe-2.jpg"],
    badge: "City favorite",
    rating: 4.8,
    reviews: 141,
    description:
      "A sleek metro sneaker for elevated everyday wear, built around comfort and visual punch.",
  },
];

export const featuredProducts = allProducts.slice(0, 3);
export const trendingProducts = [allProducts[8], allProducts[6], allProducts[4]];

export const heroStats = [
  { label: "Products curated", value: "120+" },
  { label: "Happy shoppers", value: "8.4k" },
  { label: "Average rating", value: "4.9/5" },
];

export const categories = [
  {
    title: "Footwear",
    description: "Performance runners, daily sneakers, and statement pairs.",
    accent: "from-orange-400/25 via-orange-200/20 to-transparent",
  },
  {
    title: "Fashion",
    description: "Sharp fits built for weekday comfort and weekend style.",
    accent: "from-cyan-400/25 via-teal-200/20 to-transparent",
  },
  {
    title: "Street edit",
    description: "Fresh drops and trending pieces with a modern edge.",
    accent: "from-fuchsia-400/25 via-rose-200/20 to-transparent",
  },
  {
    title: "Essentials",
    description: "Reliable staples that layer into any wardrobe with ease.",
    accent: "from-lime-400/25 via-emerald-200/20 to-transparent",
  },
];

export const testimonials = [
  {
    name: "Arjun N",
    role: "Verified buyer",
    quote:
      "The layout feels premium and the product discovery flow is smooth. It already looks like a real store, not a demo.",
  },
  {
    name: "Nisha R",
    role: "Style enthusiast",
    quote:
      "I loved how fast I could browse collections on mobile. The cards, spacing, and sections feel polished.",
  },
  {
    name: "Rahul K",
    role: "Early customer",
    quote:
      "This kind of homepage builds trust quickly. The hero, offers, and testimonials all work together really well.",
  },
];

export const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "price-low", label: "Price: Low to High" },
  { value: "price-high", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
  { value: "name", label: "Name: A to Z" },
];

export const formatPrice = (price) => `$${price}`;
