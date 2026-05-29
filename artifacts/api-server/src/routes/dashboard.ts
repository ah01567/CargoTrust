import { Router } from "express";
import { db } from "@workspace/db";
import { parcelsTable, tripsTable, invoicesTable, complaintsTable } from "@workspace/db";
import { eq, count, sum, and } from "drizzle-orm";

const router = Router();

router.get("/dashboard/stats", async (req, res) => {
  try {
    const [activeParcelsRes] = await db
      .select({ c: count() })
      .from(parcelsTable)
      .where(eq(parcelsTable.status, "transit"));

    const [deliveredTodayRes] = await db
      .select({ c: count() })
      .from(parcelsTable)
      .where(eq(parcelsTable.status, "delivered"));

    const [tripsThisMonthRes] = await db
      .select({ c: count() })
      .from(tripsTable);

    const invoiceRows = await db
      .select({ amount: invoicesTable.amountDh })
      .from(invoicesTable)
      .where(eq(invoicesTable.status, "paid"));
    const revenueThisMonth = invoiceRows.reduce((sum, r) => sum + parseFloat(r.amount ?? "0"), 0);

    const [openComplaintsRes] = await db
      .select({ c: count() })
      .from(complaintsTable)
      .where(eq(complaintsTable.status, "open"));

    res.json({
      activeParcels: Number(activeParcelsRes?.c ?? 0),
      tripsThisMonth: Number(tripsThisMonthRes?.c ?? 0),
      revenueThisMonth,
      satisfactionScore: 4.8,
      deliveredToday: Number(deliveredTodayRes?.c ?? 0),
      openComplaints: Number(openComplaintsRes?.c ?? 0),
    });
  } catch (err) {
    req.log.error({ err }, "dashboard stats error");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/dashboard/recent-parcels", async (req, res) => {
  try {
    const rows = await db
      .select()
      .from(parcelsTable)
      .orderBy(parcelsTable.createdAt)
      .limit(5);
    res.json(rows.map(serializeParcel));
  } catch (err) {
    req.log.error({ err }, "dashboard recent parcels error");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/dashboard/upcoming-trip", async (req, res) => {
  try {
    const [trip] = await db
      .select()
      .from(tripsTable)
      .where(eq(tripsTable.status, "scheduled"))
      .orderBy(tripsTable.createdAt)
      .limit(1);
    if (!trip) return res.status(404).json({ error: "No upcoming trip" });
    res.json(serializeTrip(trip));
  } catch (err) {
    req.log.error({ err }, "dashboard upcoming trip error");
    res.status(500).json({ error: "Internal server error" });
  }
});

function serializeParcel(p: typeof parcelsTable.$inferSelect) {
  return {
    ...p,
    weightKg: parseFloat(p.weightKg),
    createdAt: p.createdAt.toISOString(),
    updatedAt: p.updatedAt.toISOString(),
  };
}

function serializeTrip(t: typeof tripsTable.$inferSelect) {
  return {
    ...t,
    totalCapacityKg: parseFloat(t.totalCapacityKg),
    usedCapacityKg: parseFloat(t.usedCapacityKg ?? "0"),
    createdAt: t.createdAt.toISOString(),
  };
}

export default router;
