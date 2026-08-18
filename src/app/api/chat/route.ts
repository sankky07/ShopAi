import { searchProducts } from "@/lib/products";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const message = body.message;

    if (!message || typeof message !== "string") {
      return Response.json(
        { error: "Message is required" },
        { status: 400 }
      );
    }

    const products = await searchProducts(message);

    if (products.length === 0) {
      return Response.json({
        message:
          "I couldn't find any products matching your request.",
        products: [],
      });
    }

    const productList = products
      .slice(0, 5)
      .map(
        (product) =>
          `• ${product.title} — ₹${Number(
            product.priceRangeV2.minVariantPrice.amount
          ).toLocaleString("en-IN")}`
      )
      .join("\n");

    return Response.json({
      message: `I found ${products.length} product${
        products.length === 1 ? "" : "s"
      } that may match your request:\n\n${productList}`,
      products: products.slice(0, 5),
    });
  } catch (error) {
    console.error("Chat API error:", error);

    return Response.json(
      { error: "Failed to process your request" },
      { status: 500 }
    );
  }
}