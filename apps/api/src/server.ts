import express from "express";
import cors from "cors";
import helmet from "helmet";

const app = express();
const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 4000;

// ---------------------------------------------------------------------------
// Middleware
// ---------------------------------------------------------------------------
app.use(helmet());
app.use(cors());
app.use(express.json());

// ---------------------------------------------------------------------------
// In-memory store (replace with a real DB in production)
// ---------------------------------------------------------------------------
interface Item {
  id: string;
  name: string;
  createdAt: string;
}

const items: Map<string, Item> = new Map();

// Seed some example data
const seed: Item[] = [
  { id: "1", name: "First item", createdAt: new Date().toISOString() },
  { id: "2", name: "Second item", createdAt: new Date().toISOString() },
];
seed.forEach((item) => items.set(item.id, item));

// ---------------------------------------------------------------------------
// Routes
// ---------------------------------------------------------------------------

/** Health check */
app.get("/health", (_req, res) => {
  res.json({
    status: "ok",
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
  });
});

/** List all items */
app.get("/api/items", (_req, res) => {
  res.json({
    success: true,
    data: Array.from(items.values()),
    count: items.size,
  });
});

/** Get single item */
app.get("/api/items/:id", (req, res) => {
  const item = items.get(req.params.id);
  if (!item) {
    res.status(404).json({ success: false, error: "Item not found" });
    return;
  }
  res.json({ success: true, data: item });
});

/** Create item */
app.post("/api/items", (req, res) => {
  const { name } = req.body as { name?: string };
  if (!name || typeof name !== "string" || name.trim().length === 0) {
    res.status(400).json({ success: false, error: "Name is required" });
    return;
  }

  const item: Item = {
    id: Date.now().toString(),
    name: name.trim(),
    createdAt: new Date().toISOString(),
  };
  items.set(item.id, item);

  res.status(201).json({ success: true, data: item });
});

/** Delete item */
app.delete("/api/items/:id", (req, res) => {
  const existed = items.delete(req.params.id);
  if (!existed) {
    res.status(404).json({ success: false, error: "Item not found" });
    return;
  }
  res.json({ success: true, message: "Item deleted" });
});

// ---------------------------------------------------------------------------
// Start
// ---------------------------------------------------------------------------
app.listen(PORT, () => {
  console.log(`API server running on http://localhost:${PORT}`);
});

export default app;
