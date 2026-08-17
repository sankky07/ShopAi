const SHOPIFY_SHOP = process.env.SHOPIFY_SHOP;
const SHOPIFY_CLIENT_ID = process.env.SHOPIFY_CLIENT_ID;
const SHOPIFY_CLIENT_SECRET = process.env.SHOPIFY_CLIENT_SECRET;

const SHOPIFY_API_VERSION = "2026-07";

if (!SHOPIFY_SHOP) {
  throw new Error("Missing SHOPIFY_SHOP");
}

if (!SHOPIFY_CLIENT_ID) {
  throw new Error("Missing SHOPIFY_CLIENT_ID");
}

if (!SHOPIFY_CLIENT_SECRET) {
  throw new Error("Missing SHOPIFY_CLIENT_SECRET");
}

let cachedToken: string | null = null;
let tokenExpiresAt = 0;

async function getAccessToken(): Promise<string> {
  const now = Date.now();

  if (cachedToken && now < tokenExpiresAt) {
    return cachedToken;
  }

  const response = await fetch(
    `https://${SHOPIFY_SHOP}.myshopify.com/admin/oauth/access_token`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({
        grant_type: "client_credentials",
        client_id: SHOPIFY_CLIENT_ID,
        client_secret: SHOPIFY_CLIENT_SECRET,
      }),
      cache: "no-store",
    }
  );

  const data = await response.json();

  if (!response.ok) {
    console.error("Shopify token error:", data);

    throw new Error(
      `Shopify authentication failed: ${data.error || response.statusText}`
    );
  }

  cachedToken = data.access_token;

  // Refresh 5 minutes before the 24-hour expiry.
  tokenExpiresAt = now + (data.expires_in - 300) * 1000;

  return cachedToken;
}

export async function shopifyFetch<T>(
  query: string,
  variables?: Record<string, unknown>
): Promise<T> {
  const accessToken = await getAccessToken();

  const response = await fetch(
    `https://${SHOPIFY_SHOP}.myshopify.com/admin/api/${SHOPIFY_API_VERSION}/graphql.json`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Shopify-Access-Token": accessToken,
      },
      body: JSON.stringify({
        query,
        variables,
      }),
      cache: "no-store",
    }
  );

  const result = await response.json();

  if (!response.ok) {
    console.error("Shopify API Error:", result);

    throw new Error(
      `Shopify API request failed: ${response.status} ${response.statusText}`
    );
  }

  if (result.errors) {
    console.error("Shopify GraphQL errors:", result.errors);

    throw new Error("Shopify GraphQL request failed");
  }

  return result.data;
}