import { getCloudflareContext } from "@opennextjs/cloudflare";

type Limiter = { limit(options: { key: string }): Promise<{ success: boolean }> };

/* Returns false when this visitor has used up the chat allowance for the current window.
   The limit is set in wrangler.jsonc ("ratelimits"). If the limiter is unavailable, the request is allowed. */
export async function allowChatRequest(request: Request): Promise<boolean> {
  try {
    const { env } = await getCloudflareContext({ async: true });
    const limiter = (env as unknown as { CHAT_RATE_LIMITER?: Limiter }).CHAT_RATE_LIMITER;
    if (!limiter) {
      return true;
    }

    const key = request.headers.get("cf-connecting-ip") ?? "unknown";
    const { success } = await limiter.limit({ key });
    return success;
  } catch {
    return true;
  }
}
