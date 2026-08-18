"use client";

import { useState } from "react";

const suggestions = [
  "Find earbuds",
  "Best headphones for travel",
  "Find a power bank under ₹2500",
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
  const [response, setResponse] = useState("");
const [searchResults, setSearchResults] = useState<Product[]>(products);
  const [loading, setLoading] = useState(false);

  const handleSuggestion = (suggestion: string) => {
    setMessage(suggestion);
  };

  const handleSearch = async () => {
    if (!message.trim() || loading) {
      return;
    }

    setLoading(true);
    setResponse("");
    setSearchResults([]);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Something went wrong");
      }

      setResponse(data.message);
      setSearchResults(data.products || []);
    } catch (error) {
      console.error("Search error:", error);
      setResponse("Sorry, something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-white text-gray-900">
      {/* Header */}
      <header className="border-b border-gray-200">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <div className="text-xl font-bold tracking-tight">SHOPAI</div>

          <button className="rounded-full border border-gray-300 px-4 py-2 text-sm font-medium transition hover:bg-gray-100">
            🛒 Cart
          </button>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto flex max-w-5xl flex-col items-center px-6 py-20 text-center">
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

        {/* Search */}
        <div className="mt-10 w-full max-w-2xl">
          <div className="flex items-center rounded-2xl border border-gray-300 bg-white p-2 shadow-sm transition focus-within:border-gray-500 focus-within:shadow-md">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleSearch();
                }
              }}
              placeholder="What are you looking for?"
              className="flex-1 bg-transparent px-4 py-3 text-base outline-none placeholder:text-gray-400"
            />

            <button
              onClick={handleSearch}
              disabled={loading}
              className="rounded-xl bg-black px-5 py-3 text-sm font-medium text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? "Searching..." : "Ask"}
            </button>
          </div>

          {/* Suggestions */}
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

        {/* Shopify Connection */}
        <div className="mt-8">
          <p className="text-sm text-gray-400">
            Connected to Shopify · {products.length} products available
          </p>
        </div>

        {/* AI Response */}
        {response && (
          <div className="mt-8 w-full max-w-2xl rounded-2xl border border-gray-200 bg-gray-50 p-6 text-left">
            <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-400">
              ShopAI
            </div>

            <p className="whitespace-pre-line text-sm leading-7 text-gray-700">
              {response}
            </p>
          </div>
        )}

        {/* Search Results */}
        {searchResults.length > 0 && (
          <section className="mt-10 w-full text-left">
            <div className="mb-5 flex items-end justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
                  Shopify Catalog
                </p>

                <h2 className="mt-1 text-2xl font-semibold">
                  Recommended Products
                </h2>
              </div>

              <p className="text-sm text-gray-400">
                {searchResults.length} results
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {searchResults.map((product) => (
                <div
                  key={product.id}
                  className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="flex h-48 items-center justify-center overflow-hidden rounded-xl bg-gray-100">
  {product.featuredImage ? (
    <img
      src={product.featuredImage.url}
      alt={product.featuredImage.altText || product.title}
      className="h-full w-full object-contain"
    />
  ) : (
    <span className="text-4xl">🎧</span>
  )}
</div>

                  <div className="mt-4">
                    <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                      {product.vendor}
                    </p>

                    <h3 className="mt-1 text-lg font-semibold">
                      {product.title}
                    </h3>

                    <p className="mt-2 line-clamp-3 text-sm leading-6 text-gray-500">
                      {product.description}
                    </p>

                    <div className="mt-4 flex items-center justify-between">
                      <span className="font-semibold">
  {product.priceRangeV2.minVariantPrice.currencyCode === "INR"
    ? "₹"
    : product.priceRangeV2.minVariantPrice.currencyCode}{" "}
  {Number(
    product.priceRangeV2.minVariantPrice.amount
  ).toLocaleString("en-IN", {
    maximumFractionDigits: 0,
  })}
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
        )}

        {/* Features */}
        <div className="mt-16 grid w-full max-w-2xl grid-cols-1 gap-4 sm:grid-cols-3">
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