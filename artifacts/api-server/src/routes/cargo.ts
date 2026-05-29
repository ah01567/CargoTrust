import { Router } from "express";
import { db } from "@workspace/db";
import { cargoPartnersTable, cargoListingsTable } from "@workspace/db";
import { desc } from "drizzle-orm";

const router = Router();

function serializePartner(p: typeof cargoPartnersTable.$inferSelect) {
  return {
    ...p,
    availableCapacityKg: parseFloat(p.availableCapacityKg),
    rating: parseFloat(p.rating ?? "4.5"),
    createdAt: p.createdAt.toISOString(),
  };
}

function serializeListing(l: typeof cargoListingsTable.$inferSelect) {
  return {
    ...l,
    availableCapacityKg: parseFloat(l.availableCapacityKg),
    createdAt: l.createdAt.toISOString(),
  };
}

router.get("/cargo-share/partners", async (req, res) => {
  try {
    const rows = await db.select().from(cargoPartnersTable).orderBy(desc(cargoPartnersTable.rating));
    res.json(rows.map(serializePartner));
  } catch (err) {
    req.log.error({ err }, "list cargo partners error");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/cargo-share/listings", async (req, res) => {
  try {
    const rows = await db.select().from(cargoListingsTable).orderBy(desc(cargoListingsTable.createdAt));
    res.json(rows.map(serializeListing));
  } catch (err) {
    req.log.error({ err }, "list cargo listings error");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/cargo-share/listings", async (req, res) => {
  try {
    const { route, departureDate, availableCapacityKg } = req.body;
    const [listing] = await db.insert(cargoListingsTable).values({
      route,
      departureDate,
      availableCapacityKg: String(availableCapacityKg),
      status: "active",
      requestCount: 0,
    }).returning();
    res.status(201).json(serializeListing(listing));
  } catch (err) {
    req.log.error({ err }, "create cargo listing error");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
