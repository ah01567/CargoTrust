import { Router } from "express";
import { db } from "@workspace/db";
import { invoicesTable } from "@workspace/db";
import { eq, desc } from "drizzle-orm";

const router = Router();

function generateInvoiceNumber() {
  return `FAC-2026-${String(Math.floor(Math.random() * 900) + 100).padStart(3, "0")}`;
}

function serializeInvoice(i: typeof invoicesTable.$inferSelect) {
  return {
    ...i,
    amountDh: parseFloat(i.amountDh),
  };
}

router.get("/invoices", async (req, res) => {
  try {
    const { status } = req.query as { status?: string };
    let rows = await db.select().from(invoicesTable).orderBy(desc(invoicesTable.id));
    if (status) rows = rows.filter(r => r.status === status);
    res.json(rows.map(serializeInvoice));
  } catch (err) {
    req.log.error({ err }, "list invoices error");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/invoices", async (req, res) => {
  try {
    const { clientId, clientName, amountDh, dueDate } = req.body;
    const today = new Date().toISOString().split("T")[0];
    const [invoice] = await db.insert(invoicesTable).values({
      invoiceNumber: generateInvoiceNumber(),
      clientId: clientId ?? null,
      clientName,
      amountDh: String(amountDh),
      issuedAt: today,
      dueDate,
      status: "pending",
    }).returning();
    res.status(201).json(serializeInvoice(invoice));
  } catch (err) {
    req.log.error({ err }, "create invoice error");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.patch("/invoices/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { status, amountDh, dueDate } = req.body;
    const updates: Partial<typeof invoicesTable.$inferInsert> = {};
    if (status !== undefined) updates.status = status;
    if (amountDh !== undefined) updates.amountDh = String(amountDh);
    if (dueDate !== undefined) updates.dueDate = dueDate;
    const [updated] = await db.update(invoicesTable).set(updates).where(eq(invoicesTable.id, id)).returning();
    if (!updated) return res.status(404).json({ error: "Not found" });
    res.json(serializeInvoice(updated));
  } catch (err) {
    req.log.error({ err }, "update invoice error");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.delete("/invoices/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    await db.delete(invoicesTable).where(eq(invoicesTable.id, id));
    res.status(204).end();
  } catch (err) {
    req.log.error({ err }, "delete invoice error");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
