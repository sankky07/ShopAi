import { getProducts } from "@/lib/products";
import ShopAIClient from "./ShopAIClient";

export default async function Home() {
  const products = await getProducts();

  return <ShopAIClient products={products} />;
}