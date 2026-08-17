import { shopifyFetch } from "./shopify";

export type ShopifyProduct = {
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
        priceRange {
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