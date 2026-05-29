import { Router } from "express";
import { db } from "@workspace/db";
import { tripsTable } from "@workspace/db";
import { eq, desc } from "drizzle-orm";

const router = Router();

function serializeTrip(t: typeof tripsTable.$inferSelect) {
  return {
    ...t,
    totalCapacityKg: parseFloat(t.totalCapacityKg),
    usedCapacityKg: parseFloat(t.usedCapacityKg ?? "0"),
    createdAt: t.createdAt.toISOString(),
  };
}

router.get("/trips", async (req, res) => {
  try {
    const { status } = req.query as { status?: string };
    let rows = await db.select().from(tripsTable).orderBy(desc(tripsTable.createdAt));
    if (status) rows = rows.filter(r => r.status === status);
    res.json(rows.map(serializeTrip));
  } catch (err) {
    req.log.error({ err }, "list trips error");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/trips", async (req, res) => {
  try {
    const { route, departureDate, driverName, totalCapacityKg, usedCapacityKg } = req.body;
    const [trip] = await db.insert(tripsTable).values({
      route,
      departureDate,
      driverName,
      totalCapacityKg: String(totalCapacityKg),
      usedCapacityKg: String(usedCapacityKg ?? 0),
      status: "scheduled",
    }).returning();
    res.status(201).json(serializeTrip(trip));
  } catch (err) {
    req.log.error({ err }, "create trip error");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/trips/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const [trip] = await db.select().from(tripsTable).where(eq(tripsTable.id, id));
    if (!trip) return res.status(404).json({ error: "Not found" });
    res.json(serializeTrip(trip));
  } catch (err) {
    req.log.error({ err }, "get trip error");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.patch("/trips/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { route, departureDate, driverName, totalCapacityKg, usedCapacityKg, status } = req.body;
    const updates: Partial<typeof tripsTable.$inferInsert> = {};
    if (route !== undefined) updates.route = route;
    if (departureDate !== undefined) updates.departureDate = departureDate;
    if (driverName !== undefined) updates.driverName = driverName;
    if (totalCapacityKg !== undefined) updates.totalCapacityKg = String(totalCapacityKg);
    if (usedCapacityKg !== undefined) updates.usedCapacityKg = String(usedCapacityKg);
    if (status !== undefined) updates.status = status;
    const [updated] = await db.update(tripsTable).set(updates).where(eq(tripsTable.id, id)).returning();
    if (!updated) return res.status(404).json({ error: "Not found" });
    res.json(serializeTrip(updated));
  } catch (err) {
    req.log.error({ err }, "update trip error");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.delete("/trips/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    await db.delete(tripsTable).where(eq(tripsTable.id, id));
    res.status(204).end();
  } catch (err) {
    req.log.error({ err }, "delete trip error");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
