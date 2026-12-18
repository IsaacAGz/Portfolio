import assert from "node:assert/strict";
import { test } from "node:test";
import { allowChatRequest } from "./chat-rate-limit.ts";

const request = (ip?: string) =>
  new Request("https://isaacangulo.com/api/chat", { method: "POST", headers: ip ? { "cf-connecting-ip": ip } : {} });

const limiter = (success: boolean, keys: string[] = []) => async () => ({
  limit: async ({ key }: { key: string }) => {
    keys.push(key);
    return { success };
  },
});

test("allows a visitor under the limit, keyed by IP", async () => {
  const keys: string[] = [];
  assert.equal(await allowChatRequest(request("203.0.113.7"), { production: true, getLimiter: limiter(true, keys) }), "allowed");
  assert.deepEqual(keys, ["203.0.113.7"]);
});

test("limits a visitor over the limit", async () => {
  assert.equal(await allowChatRequest(request("203.0.113.7"), { production: true, getLimiter: limiter(false) }), "limited");
});

test("requests without an IP share the unknown bucket", async () => {
  const keys: string[] = [];
  await allowChatRequest(request(), { production: true, getLimiter: limiter(true, keys) });
  assert.deepEqual(keys, ["unknown"]);
});

test("fails closed in production when the limiter is missing or throws", async () => {
  assert.equal(await allowChatRequest(request("1.2.3.4"), { production: true, getLimiter: async () => undefined }), "unavailable");
  const broken = async () => ({
    limit: async () => {
      throw new Error("limiter down");
    },
  });
  assert.equal(await allowChatRequest(request("1.2.3.4"), { production: true, getLimiter: broken }), "unavailable");
  assert.equal(
    await allowChatRequest(request("1.2.3.4"), {
      production: true,
      getLimiter: async () => {
        throw new Error("no Cloudflare context");
      },
    }),
    "unavailable",
  );
});

test("allows when there is no limiter outside production (local dev)", async () => {
  assert.equal(await allowChatRequest(request(), { production: false, getLimiter: async () => undefined }), "allowed");
});
