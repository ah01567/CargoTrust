import { Router } from "express";
import { db } from "@workspace/db";
import { parcelsTable } from "@workspace/db";
import { eq, ilike, desc } from "drizzle-orm";

const router = Router();

function serializeParcel(p: typeof parcelsTable.$inferSelect) {
  return {
    ...p,
    weightKg: parseFloat(p.weightKg),
    createdAt: p.createdAt.toISOString(),
    updatedAt: p.updatedAt.toISOString(),
  };
}

function generateTracking(): string {
  return `CT-2026-${Math.floor(Math.random() * 90000) + 10000}`;
}

router.get("/parcels", async (req, res) => {
  try {
    const { status, search } = req.query as { status?: string; search?: string };
    let rows = await db.select().from(parcelsTable).orderBy(desc(parcelsTable.createdAt));
    if (status) rows = rows.filter(r => r.status === status);
    if (search) {
      const s = search.toLowerCase();
      rows = rows.filter(r =>
        r.trackingNumber.toLowerCase().includes(s) ||
        r.clientName.toLowerCase().includes(s) ||
        r.origin.toLowerCase().includes(s) ||
        r.destination.toLowerCase().includes(s)
      );
    }
    res.json(rows.map(serializeParcel));
  } catch (err) {
    req.log.error({ err }, "list parcels error");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/parcels", async (req, res) => {
  try {
    const { clientId, clientName, origin, destination, weightKg, tripId } = req.body;
    const [parcel] = await db.insert(parcelsTable).values({
      trackingNumber: generateTracking(),
      clientId: clientId ?? null,
      clientName,
      origin,
      destination,
      weightKg: String(weightKg),
      tripId: tripId ?? null,
      status: "pending",
    }).returning();
    res.status(201).json(serializeParcel(parcel));
  } catch (err) {
    req.log.error({ err }, "create parcel error");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/parcels/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const [parcel] = await db.select().from(parcelsTable).where(eq(parcelsTable.id, id));
    if (!parcel) return res.status(404).json({ error: "Not found" });
    res.json(serializeParcel(parcel));
  } catch (err) {
    req.log.error({ err }, "get parcel error");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.patch("/parcels/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { clientName, origin, destination, weightKg, status, tripId } = req.body;
    const updates: Partial<typeof parcelsTable.$inferInsert> = {};
    if (clientName !== undefined) updates.clientName = clientName;
    if (origin !== undefined) updates.origin = origin;
    if (destination !== undefined) updates.destination = destination;
    if (weightKg !== undefined) updates.weightKg = String(weightKg);
    if (status !== undefined) updates.status = status;
    if (tripId !== undefined) updates.tripId = tripId;
    updates.updatedAt = new Date();
    const [updated] = await db.update(parcelsTable).set(updates).where(eq(parcelsTable.id, id)).returning();
    if (!updated) return res.status(404).json({ error: "Not found" });
    res.json(serializeParcel(updated));
  } catch (err) {
    req.log.error({ err }, "update parcel error");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.delete("/parcels/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    await db.delete(parcelsTable).where(eq(parcelsTable.id, id));
    res.status(204).end();
  } catch (err) {
    req.log.error({ err }, "delete parcel error");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/parcels/:id/timeline", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const [parcel] = await db.select().from(parcelsTable).where(eq(parcelsTable.id, id));
    if (!parcel) return res.status(404).json({ error: "Not found" });
    const steps = buildTimeline(parcel.status);
    res.json(steps);
  } catch (err) {
    req.log.error({ err }, "get parcel timeline error");
    res.status(500).json({ error: "Internal server error" });
  }
});

function buildTimeline(status: string) {
  const steps = [
    { id: 1, label: "Colis enregistré", location: "Agence Casablanca", done: true, timestamp: new Date().toISOString() },
    { id: 2, label: "En cours de traitement", location: "Entrepôt Casablanca", done: status !== "pending", timestamp: status !== "pending" ? new Date().toISOString() : null },
    { id: 3, label: "En transit", location: "Frontière Tanger-Med", done: status === "transit" || status === "delivered", timestamp: status === "transit" || status === "delivered" ? new Date().toISOString() : null },
    { id: 4, label: "Livré au destinataire", location: "Destination finale", done: status === "delivered", timestamp: status === "delivered" ? new Date().toISOString() : null },
  ];
  return steps;
}

export default router;
