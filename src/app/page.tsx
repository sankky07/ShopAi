"use client";

import { useState } from "react";

const suggestions = [
  "Running shoes under ₹5,000",
  "Best headphones for travel",
  "Laptop backpack for college",
];

export default function Home() {
  const [message, setMessage] = useState("");

  const handleSuggestion = (suggestion: string) => {
    setMessage(suggestion);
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
      <section className="mx-auto flex min-h-[calc(100vh-64px)] max-w-4xl flex-col items-center justify-center px-6 text-center">
        <div className="mb-4 rounded-full bg-gray-100 px-4 py-2 text-sm font-medium text-gray-600">
          AI-Powered Shopping Assistant
        </div>

        <h1 className="max-w-3xl text-5xl font-bold tracking-tight sm:text-6xl">
          Find exactly what
          <span className="block text-gray-500">you&apos;re looking for.</span>
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-500">
          Tell ShopAI what you need. I&apos;ll search the store, compare
          products, and help you choose the right one.
        </p>

        {/* Search / Chat Box */}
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

        {/* Feature indicators */}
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
      <p className="mt-2 text-sm leading-6 text-gray-500">{description}</p>
    </div>
  );
}