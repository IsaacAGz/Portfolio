type Limiter = { limit(options: { key: string }): Promise<{ success: boolean }> };

export type ChatAllowance = "allowed" | "limited" | "unavailable";

type Options = {
  /* In production a missing or failing limiter refuses the chat (fail closed). Locally there is no limiter, so it allows. */
  production?: boolean;
  /* Where the limiter comes from. Tests pass their own; the site reads the Cloudflare binding. */
  getLimiter?: () => Promise<Limiter | undefined>;
};

async function cloudflareLimiter(): Promise<Limiter | undefined> {
  const { getCloudflareContext } = await import("@opennextjs/cloudflare");
  const { env } = await getCloudflareContext({ async: true });
  return (env as unknown as { CHAT_RATE_LIMITER?: Limiter }).CHAT_RATE_LIMITER;
}

/* "limited" when this visitor has used up the chat allowance for the current window (limit in wrangler.jsonc,
   "ratelimits"); "unavailable" in production when the limiter is missing or fails, so the chat is refused rather
   than left unlimited. Requests without a visitor IP share one "unknown" bucket. */
export async function allowChatRequest(
  request: Request,
  {
    production = process.env.NODE_ENV === "production",
    getLimiter = cloudflareLimiter,
  }: Options = {},
): Promise<ChatAllowance> {
  const fallback: ChatAllowance = production ? "unavailable" : "allowed";
  try {
    const limiter = await getLimiter();
    if (!limiter) {
      return fallback;
    }

    const key = request.headers.get("cf-connecting-ip") ?? "unknown";
    const { success } = await limiter.limit({ key });
    return success ? "allowed" : "limited";
  } catch {
    return fallback;
  }
}
