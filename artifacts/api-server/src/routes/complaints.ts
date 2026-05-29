import { Router } from "express";
import { db } from "@workspace/db";
import { complaintsTable } from "@workspace/db";
import { eq, desc } from "drizzle-orm";

const router = Router();

function serializeComplaint(c: typeof complaintsTable.$inferSelect) {
  return {
    ...c,
    createdAt: c.createdAt.toISOString(),
  };
}

router.get("/complaints", async (req, res) => {
  try {
    const { status } = req.query as { status?: string };
    let rows = await db.select().from(complaintsTable).orderBy(desc(complaintsTable.createdAt));
    if (status) rows = rows.filter(r => r.status === status);
    res.json(rows.map(serializeComplaint));
  } catch (err) {
    req.log.error({ err }, "list complaints error");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/complaints", async (req, res) => {
  try {
    const { clientId, clientName, type, notes } = req.body;
    const today = new Date().toISOString().split("T")[0];
    const [complaint] = await db.insert(complaintsTable).values({
      clientId: clientId ?? null,
      clientName,
      type,
      date: today,
      status: "open",
      notes: notes ?? null,
    }).returning();
    res.status(201).json(serializeComplaint(complaint));
  } catch (err) {
    req.log.error({ err }, "create complaint error");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.patch("/complaints/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { status, notes } = req.body;
    const updates: Partial<typeof complaintsTable.$inferInsert> = {};
    if (status !== undefined) updates.status = status;
    if (notes !== undefined) updates.notes = notes;
    const [updated] = await db.update(complaintsTable).set(updates).where(eq(complaintsTable.id, id)).returning();
    if (!updated) return res.status(404).json({ error: "Not found" });
    res.json(serializeComplaint(updated));
  } catch (err) {
    req.log.error({ err }, "update complaint error");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
