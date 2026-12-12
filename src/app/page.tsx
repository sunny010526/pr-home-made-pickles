
"use client";

import { useState } from "react";

const products = [
  {
    id: 1,
    name: "Andhra Avakaya",
    category: "Veg Pickles",
    description: "Traditional spicy mango pickle",
    image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=600",
    price: "Price coming soon",
  },
  {
    id: 2,
    name: "Gongura Pickle",
    category: "Veg Pickles",
    description: "Authentic Andhra gongura taste",
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=600",
    price: "Price coming soon",
  },
  {
    id: 3,
    name: "Tomato Pickle",
    category: "Veg Pickles",
    description: "Homemade tangy tomato pickle",
    image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=600",
    price: "Price coming soon",
  },
  {
    id: 4,
    name: "Lemon Pickle",
    category: "Veg Pickles",
    description: "Traditional lemon pickle",
    image: "https://images.unsplash.com/photo-1511690743698-d9d85f2fbf38?w=600",
    price: "Price coming soon",
  },
  {
    id: 5,
    name: "Chicken Pickle",
    category: "Non-Veg Pickles",
    description: "Spicy homemade chicken pickle",
    image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=600",
    price: "Price coming soon",
  },
  {
    id: 6,
    name: "Gongura Chicken",
    category: "Non-Veg Pickles",
    description: "Andhra special gongura chicken",
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600",
    price: "Price coming soon",
  },
  {
    id: 7,
    name: "Karivepaku Karam",
    category: "Karam",
    description: "Homemade curry leaf spice powder",
    image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=600",
    price: "Price coming soon",
  },
  {
    id: 8,
    name: "Nuvvula Karam",
    category: "Karam",
    description: "Traditional sesame spice powder",
    image: "https://images.unsplash.com/photo-1509358271058-acd22cc93898?w=600",
    price: "Price coming soon",
  },
];

const categories = [
  "All",
  "Veg Pickles",
  "Non-Veg Pickles",
  "Karam",
];

export default function Home() {
  const [category, setCategory] = useState("All");
  const [cartCount, setCartCount] = useState(0);

  const filteredProducts =
    category === "All"
      ? products
      : products.filter((product) => product.category === category);

  return (
    <main className="min-h-screen bg-[#fffaf1] text-[#30251d]">
      {/* Announcement */}
      <div className="bg-[#344b32] px-4 py-2 text-center text-sm text-white">
        Homemade Andhra Pickles | Delivering Across Andhra Pradesh
      </div>

      {/* Navigation */}
      <header className="sticky top-0 z-20 border-b border-[#eee2d2] bg-[#fffaf1]/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <a href="#" className="text-2xl font-black tracking-tight text-[#344b32]">
            PR <span className="text-[#b45d32]">Pickles</span>
          </a>

          <nav className="hidden gap-8 text-sm font-semibold md:flex">
            <a href="#" className="hover:text-[#b45d32]">Home</a>
            <a href="#shop" className="hover:text-[#b45d32]">Our Products</a>
            <a href="#about" className="hover:text-[#b45d32]">Our Story</a>
            <a href="#contact" className="hover:text-[#b45d32]">Contact</a>
          </nav>

          <button
            onClick={() => document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" })}
            className="rounded-full bg-[#344b32] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#263b25]"
          >
            🛒 Cart ({cartCount})
          </button>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#344b32]">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=1600')] bg-cover bg-center opacity-20" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-6 py-24 md:grid-cols-2 md:py-32">
          <div>
            <p className="mb-5 text-sm font-bold uppercase tracking-[0.25em] text-[#f0c58c]">
              A Taste of Andhra Tradition
            </p>
            <h1 className="max-w-xl text-5xl font-black leading-tight text-white md:text-7xl">
              Homemade Taste.
              <span className="block text-[#efc38c]">Made with Love.</span>
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-8 text-[#eee8d9]">
              Discover the authentic flavours of Andhra with PR home made
              Pickles. Traditional recipes, delicious taste and homemade care.
            </p>
            <a
              href="#shop"
              className="mt-9 inline-block rounded-full bg-[#e8b66f] px-8 py-4 font-bold text-[#30251d] transition hover:bg-white"
            >
              Explore Our Pickles →
            </a>
          </div>

          <div className="rounded-3xl border border-white/20 bg-white/10 p-4 shadow-2xl backdrop-blur-sm">
            <img
              src="https://images.unsplash.com/photo-1547592180-85f173990554?w=900"
              alt="Traditional homemade food"
              className="h-80 w-full rounded-2xl object-cover md:h-[420px]"
            />
            <p className="pt-4 text-center text-sm font-semibold text-white">
              Every jar carries a taste of home ❤️
            </p>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-4 px-6 py-12 sm:grid-cols-3">
        {[
          ["🏡", "Homemade Goodness", "Prepared with care"],
          ["🌶️", "Authentic Andhra Taste", "Traditional flavours"],
          ["📦", "Andhra Pradesh Delivery", "Order from your home"],
        ].map(([icon, title, desc]) => (
          <div key={title} className="rounded-2xl border border-[#eee2d2] bg-white p-6 text-center">
            <div className="text-3xl">{icon}</div>
            <h3 className="mt-3 font-bold">{title}</h3>
            <p className="mt-1 text-sm text-[#887b6c]">{desc}</p>
          </div>
        ))}
      </section>

      {/* Products */}
      <section id="shop" className="mx-auto max-w-7xl px-6 py-16">
        <div className="text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-[#b45d32]">
            Our Collection
          </p>
          <h2 className="mt-3 text-4xl font-black text-[#344b32]">
            Explore Our Products
          </h2>
          <p className="mt-3 text-[#887b6c]">
            Find your favourite homemade Andhra flavours.
          </p>
        </div>

        <div className="mt-9 flex flex-wrap justify-center gap-3">
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={`rounded-full px-6 py-3 text-sm font-bold transition ${
                category === item
                  ? "bg-[#344b32] text-white"
                  : "border border-[#ddd0bd] bg-white hover:border-[#344b32]"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {filteredProducts.map((product) => (
            <article
              key={product.id}
              className="overflow-hidden rounded-2xl border border-[#eee2d2] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-52 w-full object-cover"
                />
                <span className="absolute left-3 top-3 rounded-full bg-[#fffaf1] px-3 py-1 text-xs font-bold text-[#344b32]">
                  {product.category}
                </span>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold">{product.name}</h3>
                <p className="mt-2 min-h-10 text-sm text-[#887b6c]">
                  {product.description}
                </p>
                <p className="mt-3 text-sm font-bold text-[#b45d32]">
                  {product.price}
                </p>
                <button
                  onClick={() => setCartCount((count) => count + 1)}
                  className="mt-4 w-full rounded-full bg-[#344b32] py-3 text-sm font-bold text-white hover:bg-[#263b25]"
                >
                  + Add to Cart
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* About */}
      <section id="about" className="bg-[#f0e8d9] px-6 py-20">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-[#b45d32]">
            Our Story
          </p>
          <h2 className="mt-3 text-4xl font-black text-[#344b32]">
            Made at Home, Shared with Love
          </h2>
          <p className="mt-6 text-lg leading-8 text-[#665849]">
            PR home made Pickles brings the traditional flavours of Andhra
            into your home. Our goal is to share delicious homemade pickles
            and karam with families across Andhra Pradesh.
          </p>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="bg-[#344b32] px-6 py-16 text-center text-white">
        <h2 className="text-3xl font-black">Bring Home the Taste of Andhra!</h2>
        <p className="mt-4 text-[#e4ddce]">
          Have questions about our products? Get in touch with us.
        </p>
        <p className="mt-5 font-semibold text-[#efc38c]">
          WhatsApp ordering integration coming next.
        </p>
      </section>

      <footer className="bg-[#263b25] px-6 py-6 text-center text-sm text-white/70">
        © 2026 PR home made Pickles. Made with ❤️ in Andhra Pradesh.
      </footer>
    </main>
  );
}
