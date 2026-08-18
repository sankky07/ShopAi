import { shopifyFetch } from "./shopify";

export type ShopifyProduct = {
  id: string;
  title: string;
  handle: string;
  description: string;
  vendor: string;
  productType: string;

  featuredImage: {
  url: string;
  altText: string | null;
} | null;

  priceRangeV2: {
    minVariantPrice: {
      amount: string;
      currencyCode: string;
    };
  };
};

type ProductsResponse = {
  products: {
    nodes: ShopifyProduct[];
  };
};

const PRODUCTS_QUERY = `
  query GetProducts($first: Int!) {
    products(first: $first) {
      nodes {
        id
        title
        handle
        description
        vendor
        productType

        featuredImage {
          url
          altText
        }

        priceRangeV2 {
          minVariantPrice {
            amount
            currencyCode
          }
        }
      }
    }
  }
`;

export async function getProducts() {
  const data = await shopifyFetch<ProductsResponse>(
    PRODUCTS_QUERY,
    {
      first: 20,
    }
  );

  return data.products.nodes;
}

type ShoppingIntent = {
  maxPrice?: number;
  minPrice?: number;
  category?: string;
  features: string[];
};

function parseShoppingIntent(query: string): ShoppingIntent {
  const normalized = query.toLowerCase();

  const intent: ShoppingIntent = {
    features: [],
  };

  // -----------------------------
  // Price
  // -----------------------------

  const underPriceMatch = normalized.match(
    /(?:under|below|less than|upto|up to)\s*(?:₹|rs\.?|inr)?\s*([\d,]+)/
  );

  if (underPriceMatch) {
    intent.maxPrice = Number(
      underPriceMatch[1].replace(/,/g, "")
    );
  }

  // Also support:
  // ₹5000
  // 5000 rs
  // 5000 rupees
  const explicitPriceMatch = normalized.match(
    /(?:₹|rs\.?|inr)\s*([\d,]+)/
  );

  if (
    !intent.maxPrice &&
    explicitPriceMatch &&
    !normalized.includes("over")
  ) {
    intent.maxPrice = Number(
      explicitPriceMatch[1].replace(/,/g, "")
    );
  }

  // -----------------------------
  // Category
  // -----------------------------

  const categories = [
    "earbuds",
    "headphones",
    "speaker",
    "speakers",
    "power bank",
    "power banks",
    "smartwatch",
    "smart watch",
    "charger",
    "chargers",
  ];

  for (const category of categories) {
    if (normalized.includes(category)) {
      intent.category = category;
      break;
    }
  }

  // -----------------------------
  // Features
  // -----------------------------

  const featureKeywords = [
    "anc",
    "noise cancellation",
    "bluetooth",
    "multipoint",
    "wireless",
    "gaming",
    "low latency",
    "water resistant",
    "water resistance",
    "fast charging",
    "wireless charging",
  ];

  for (const feature of featureKeywords) {
    if (normalized.includes(feature)) {
      intent.features.push(feature);
    }
  }

  return intent;
}

export async function searchProducts(query: string) {
  const products = await getProducts();

  const normalizedQuery = query.toLowerCase();

  const intent = parseShoppingIntent(query);

  const results = products
    .map((product) => {
      const searchableText = `
        ${product.title}
        ${product.description}
        ${product.vendor}
        ${product.productType}
      `.toLowerCase();

      let score = 0;

      // -----------------------------
      // Price filter
      // -----------------------------

      const price = Number(
        product.priceRangeV2.minVariantPrice.amount
      );

      if (
        intent.maxPrice !== undefined &&
        price > intent.maxPrice
      ) {
        return null;
      }

      if (
        intent.minPrice !== undefined &&
        price < intent.minPrice
      ) {
        return null;
      }

      // -----------------------------
      // Category matching
      // -----------------------------

      if (intent.category) {
        const category =
          intent.category === "speakers"
            ? "speaker"
            : intent.category === "power banks"
            ? "power bank"
            : intent.category === "smart watch"
            ? "smartwatch"
            : intent.category;

        if (searchableText.includes(category)) {
          score += 10;
        } else {
          return null;
        }
      }

      // -----------------------------
      // Feature matching
      // -----------------------------

      for (const feature of intent.features) {
        if (searchableText.includes(feature)) {
          score += 5;
        }
      }

      // -----------------------------
      // General keyword matching
      // -----------------------------

      const ignoredWords = new Set([
        "find",
        "show",
        "me",
        "best",
        "good",
        "under",
        "below",
        "less",
        "than",
        "with",
        "for",
        "the",
        "a",
        "an",
        "and",
        "in",
        "₹",
        "rs",
        "inr",
      ]);

      const keywords = normalizedQuery
        .replace(/[₹,]/g, " ")
        .split(/\s+/)
        .filter(
          (word) =>
            word.length > 2 &&
            !ignoredWords.has(word) &&
            !/^\d+$/.test(word)
        );

      for (const keyword of keywords) {
        if (searchableText.includes(keyword)) {
          score += 1;
        }
      }

      return {
        product,
        score,
      };
    })
    .filter(
      (
        result
      ): result is {
        product: ShopifyProduct;
        score: number;
      } => result !== null
    )
    .filter((result) => result.score > 0)
    .sort((a, b) => b.score - a.score);

  return results.map((result) => result.product);
}