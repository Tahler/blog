// Cloudflare's always-pass test secret is a fallback for local development only.
const TURNSTILE_TEST_SECRET_KEY = "1x0000000000000000000000000000000AA";

export async function verifyTurnstile(
  token: FormDataEntryValue | null,
): Promise<boolean> {
  if (typeof token !== "string" || !token.trim() || token.length > 2048) {
    return false;
  }

  let secret = import.meta.env.TURNSTILE_SECRET_KEY;
  if (!secret && import.meta.env.DEV) {
    secret = TURNSTILE_TEST_SECRET_KEY;
  }
  if (!secret) {
    console.error("TURNSTILE_SECRET_KEY is missing");
    return false;
  }

  try {
    const response = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        body: new URLSearchParams({ secret, response: token }),
        signal: AbortSignal.timeout(5000),
      },
    );
    if (!response.ok) {
      return false;
    }
    const result = await response.json();
    return result.success === true;
  } catch {
    console.error("Turnstile verification unavailable");
    return false;
  }
}
