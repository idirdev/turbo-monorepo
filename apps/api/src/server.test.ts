import { describe, it, expect } from "vitest";
import request from "supertest";
import app from "./server";

describe("GET /health", () => {
  it("returns 200 with ok status", async () => {
    const res = await request(app).get("/health");
    expect(res.status).toBe(200);
    expect(res.body.status).toBe("ok");
  });
  it("includes uptime", async () => {
    const res = await request(app).get("/health");
    expect(typeof res.body.uptime).toBe("number");
  });
  it("includes timestamp", async () => {
    const res = await request(app).get("/health");
    expect(res.body.timestamp).toBeDefined();
  });
});

describe("GET /api/items", () => {
  it("returns 200 with list of items", async () => {
    const res = await request(app).get("/api/items");
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data).toBeInstanceOf(Array);
  });
  it("seeded items are present", async () => {
    const res = await request(app).get("/api/items");
    expect(res.body.data.length).toBeGreaterThan(0);
  });
  it("items have id, name, createdAt fields", async () => {
    const res = await request(app).get("/api/items");
    const item = res.body.data[0];
    expect(item.id).toBeDefined();
    expect(item.name).toBeDefined();
    expect(item.createdAt).toBeDefined();
  });
});

describe("GET /api/items/:id", () => {
  it("returns item by id", async () => {
    const list = await request(app).get("/api/items");
    const firstId = list.body.data[0].id;
    const res = await request(app).get(`/api/items/${firstId}`);
    expect(res.status).toBe(200);
    expect(res.body.data.id).toBe(firstId);
  });
  it("returns 404 for unknown id", async () => {
    const res = await request(app).get("/api/items/nonexistent-id-xyz");
    expect(res.status).toBe(404);
  });
});

describe("POST /api/items", () => {
  it("creates a new item", async () => {
    const res = await request(app)
      .post("/api/items")
      .send({ name: "Test Item" })
      .set("Content-Type", "application/json");
    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.name).toBe("Test Item");
    expect(res.body.data.id).toBeDefined();
  });
  it("returns 400 when name is missing", async () => {
    const res = await request(app)
      .post("/api/items")
      .send({})
      .set("Content-Type", "application/json");
    expect(res.status).toBe(400);
  });
});

describe("404 fallback", () => {
  it("returns 404 for unknown routes", async () => {
    const res = await request(app).get("/nonexistent");
    expect(res.status).toBe(404);
  });
});
