import assert from "node:assert/strict";
import test from "node:test";
import { createChatHandler } from "../netlify/functions/chat.mjs";

class MemoryFirestore {
  constructor() {
    this.documents = new Map();
  }

  collection(name) {
    return {
      doc: (id) => ({ path: `${name}/${id}` }),
    };
  }

  async runTransaction(callback) {
    const writes = [];
    const transaction = {
      get: async (reference) => {
        const document = this.documents.get(reference.path);
        return {
          exists: document !== undefined,
          data: () => document,
        };
      },
      set: (reference, value) => writes.push([reference.path, value]),
    };

    const result = await callback(transaction);
    writes.forEach(([path, value]) => this.documents.set(path, value));
    return result;
  }
}

function createHarness() {
  const db = new MemoryFirestore();
  let providerCalls = 0;
  const handler = createChatHandler({
    env: {
      FIREBASE_SERVICE_ACCOUNT_JSON: "{}",
      GEMINI_API_KEY: "test-key",
    },
    fetchImpl: async () => {
      providerCalls += 1;
      return {
        ok: true,
        status: 200,
        json: async () => ({
          candidates: [{ content: { parts: [{ text: "iServiceWeb answer" }] } }],
        }),
      };
    },
    getDb: () => db,
    now: () => new Date("2026-12-19T12:00:00.000Z"),
  });

  return {
    getProviderCalls: () => providerCalls,
    handler,
  };
}

function eventFor(visitorId, text = "What services do you offer?") {
  return {
    body: JSON.stringify({
      messages: [{ role: "user", text }],
      visitorId,
    }),
    httpMethod: "POST",
  };
}

test("limits each browser identifier to three questions per Pacific day", async () => {
  const { getProviderCalls, handler } = createHarness();
  const visitorId = "visitor-000000000001";

  for (let question = 0; question < 3; question += 1) {
    const response = await handler(eventFor(visitorId));
    assert.equal(response.statusCode, 200);
    assert.equal(
      JSON.parse(response.body).questionsRemaining,
      2 - question,
    );
  }

  const blocked = await handler(eventFor(visitorId));
  assert.equal(blocked.statusCode, 429);
  assert.equal(JSON.parse(blocked.body).code, "visitor-limit");
  assert.equal(getProviderCalls(), 3);
});

test("enforces the ten-question site-wide daily cap", async () => {
  const { getProviderCalls, handler } = createHarness();

  for (let request = 0; request < 10; request += 1) {
    const response = await handler(
      eventFor(`visitor-${String(request).padStart(16, "0")}`),
    );
    assert.equal(response.statusCode, 200);
  }

  const blocked = await handler(eventFor("visitor-extra-000001"));
  assert.equal(blocked.statusCode, 429);
  assert.equal(JSON.parse(blocked.body).code, "daily-limit");
  assert.equal(getProviderCalls(), 10);
});

test("does not call Gemini when required server configuration is missing", async () => {
  let providerCalls = 0;
  const handler = createChatHandler({
    env: {},
    fetchImpl: async () => {
      providerCalls += 1;
    },
  });

  const response = await handler(eventFor("visitor-000000000001"));
  assert.equal(response.statusCode, 503);
  assert.equal(JSON.parse(response.body).code, "not-configured");
  assert.equal(providerCalls, 0);
});

test("rejects malformed or oversized chat requests before using quota", async () => {
  let databaseCalls = 0;
  const handler = createChatHandler({
    env: {
      FIREBASE_SERVICE_ACCOUNT_JSON: "{}",
      GEMINI_API_KEY: "test-key",
    },
    getDb: () => {
      databaseCalls += 1;
      return new MemoryFirestore();
    },
  });

  const invalid = await handler({
    body: JSON.stringify({ visitorId: "short", messages: [] }),
    httpMethod: "POST",
  });
  const oversized = await handler({
    body: "x".repeat(12001),
    httpMethod: "POST",
  });

  assert.equal(invalid.statusCode, 400);
  assert.equal(oversized.statusCode, 413);
  assert.equal(databaseCalls, 0);
});
