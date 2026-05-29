import { Router } from "express";
import { db } from "@workspace/db";
import { clientsTable } from "@workspace/db";
import { eq, desc } from "drizzle-orm";

const router = Router();

function serializeClient(c: typeof clientsTable.$inferSelect) {
  return {
    ...c,
    totalSpentDh: parseFloat(c.totalSpentDh ?? "0"),
    lastSeenAt: c.lastSeenAt ? c.lastSeenAt.toISOString() : null,
    createdAt: c.createdAt.toISOString(),
  };
}

router.get("/clients", async (req, res) => {
  try {
    const { search } = req.query as { search?: string };
    let rows = await db.select().from(clientsTable).orderBy(desc(clientsTable.createdAt));
    if (search) {
      const s = search.toLowerCase();
      rows = rows.filter(r =>
        r.name.toLowerCase().includes(s) ||
        r.city.toLowerCase().includes(s) ||
        r.phone.includes(s)
      );
    }
    res.json(rows.map(serializeClient));
  } catch (err) {
    req.log.error({ err }, "list clients error");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/clients", async (req, res) => {
  try {
    const { name, city, phone, email } = req.body;
    const [client] = await db.insert(clientsTable).values({
      name,
      city,
      phone,
      email: email ?? null,
    }).returning();
    res.status(201).json(serializeClient(client));
  } catch (err) {
    req.log.error({ err }, "create client error");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/clients/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const [client] = await db.select().from(clientsTable).where(eq(clientsTable.id, id));
    if (!client) return res.status(404).json({ error: "Not found" });
    res.json(serializeClient(client));
  } catch (err) {
    req.log.error({ err }, "get client error");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.patch("/clients/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { name, city, phone, email } = req.body;
    const updates: Partial<typeof clientsTable.$inferInsert> = {};
    if (name !== undefined) updates.name = name;
    if (city !== undefined) updates.city = city;
    if (phone !== undefined) updates.phone = phone;
    if (email !== undefined) updates.email = email;
    const [updated] = await db.update(clientsTable).set(updates).where(eq(clientsTable.id, id)).returning();
    if (!updated) return res.status(404).json({ error: "Not found" });
    res.json(serializeClient(updated));
  } catch (err) {
    req.log.error({ err }, "update client error");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.delete("/clients/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    await db.delete(clientsTable).where(eq(clientsTable.id, id));
    res.status(204).end();
  } catch (err) {
    req.log.error({ err }, "delete client error");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
