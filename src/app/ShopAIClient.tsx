"use client";

import { useState } from "react";

const suggestions = [
  "Running shoes under ₹5,000",
  "Best headphones for travel",
  "Laptop backpack for college",
];

type Product = {
  id: string;
  title: string;
  handle: string;
  description: string;
  vendor: string;
  productType: string;
  priceRange: {
    minVariantPrice: {
      amount: string;
      currencyCode: string;
    };
  };
};

export default function ShopAIClient({
  products,
}: {
  products: Product[];
}) {
  const [message, setMessage] = useState("");

  const handleSuggestion = (suggestion: string) => {
    setMessage(suggestion);
  };

  return (
    <main className="min-h-screen bg-white text-gray-900">
      <header className="border-b border-gray-200">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <div className="text-xl font-bold tracking-tight">SHOPAI</div>

          <button className="rounded-full border border-gray-300 px-4 py-2 text-sm font-medium transition hover:bg-gray-100">
            🛒 Cart
          </button>
        </div>
      </header>

      <section className="mx-auto flex min-h-[calc(100vh-64px)] max-w-4xl flex-col items-center justify-center px-6 text-center">
        <div className="mb-4 rounded-full bg-gray-100 px-4 py-2 text-sm font-medium text-gray-600">
          AI-Powered Shopping Assistant
        </div>

        <h1 className="max-w-3xl text-5xl font-bold tracking-tight sm:text-6xl">
          Find exactly what
          <span className="block text-gray-500">
            you&apos;re looking for.
          </span>
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-500">
          Tell ShopAI what you need. I&apos;ll search the store, compare
          products, and help you choose the right one.
        </p>

        <div className="mt-10 w-full max-w-2xl">
          <div className="flex items-center rounded-2xl border border-gray-300 bg-white p-2 shadow-sm transition focus-within:border-gray-500 focus-within:shadow-md">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && message.trim()) {
                  console.log("User message:", message);
                }
              }}
              placeholder="What are you looking for?"
              className="flex-1 bg-transparent px-4 py-3 text-base outline-none placeholder:text-gray-400"
            />

            <button
              onClick={() => {
                if (message.trim()) {
                  console.log("User message:", message);
                }
              }}
              className="rounded-xl bg-black px-5 py-3 text-sm font-medium text-white transition hover:bg-gray-800"
            >
              Ask
            </button>
          </div>

          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {suggestions.map((suggestion) => (
              <button
                key={suggestion}
                onClick={() => handleSuggestion(suggestion)}
                className="rounded-full border border-gray-200 px-4 py-2 text-sm text-gray-600 transition hover:border-gray-400 hover:text-gray-900"
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12">
          <p className="text-sm text-gray-400">
            Connected to Shopify · {products.length} products available
          </p>
        </div>
            {/* Shopify Products */}
<section className="mt-12 w-full max-w-5xl text-left">
  <div className="mb-6 flex items-end justify-between">
    <div>
      <p className="text-sm font-medium text-gray-400">
        SHOPIFY CATALOG
      </p>

      <h2 className="mt-1 text-2xl font-semibold">
        Products
      </h2>
    </div>

    <p className="text-sm text-gray-400">
      {products.length} products
    </p>
  </div>

  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
    {products.map((product) => (
      <div
        key={product.id}
        className="rounded-2xl border border-gray-200 bg-white p-5 transition hover:-translate-y-1 hover:shadow-md"
      >
        <div className="flex h-40 items-center justify-center rounded-xl bg-gray-100">
          <span className="text-4xl">🎧</span>
        </div>

        <div className="mt-4">
          <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
            {product.vendor}
          </p>

          <h3 className="mt-1 font-semibold text-gray-900">
            {product.title}
          </h3>

          <p className="mt-2 line-clamp-2 text-sm text-gray-500">
            {product.description}
          </p>

          <div className="mt-4 flex items-center justify-between">
            <span className="font-semibold">
              {product.priceRange.minVariantPrice.currencyCode === "INR"
                ? "₹"
                : product.priceRange.minVariantPrice.currencyCode}{" "}
              {Number(
                product.priceRange.minVariantPrice.amount
              ).toLocaleString("en-IN")}
            </span>

            <button className="rounded-lg bg-black px-3 py-2 text-xs font-medium text-white transition hover:bg-gray-800">
              View
            </button>
          </div>
        </div>
      </div>
    ))}
  </div>
</section>
        <div className="mt-8 grid w-full max-w-2xl grid-cols-1 gap-4 sm:grid-cols-3">
          <Feature
            title="Discover"
            description="Find products using natural language."
          />

          <Feature
            title="Compare"
            description="Compare products based on what matters."
          />

          <Feature
            title="Shop"
            description="Add products directly to your cart."
          />
        </div>
      </section>
    </main>
  );
}

function Feature({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-2xl border border-gray-200 p-5 text-left">
      <h2 className="font-semibold">{title}</h2>

      <p className="mt-2 text-sm leading-6 text-gray-500">
        {description}
      </p>
    </div>
  );
}