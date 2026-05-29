import { Router } from "express";
import { db } from "@workspace/db";
import { employeesTable } from "@workspace/db";
import { eq, desc } from "drizzle-orm";

const router = Router();

function serializeEmployee(e: typeof employeesTable.$inferSelect) {
  return {
    ...e,
    createdAt: e.createdAt.toISOString(),
  };
}

router.get("/employees", async (req, res) => {
  try {
    const rows = await db.select().from(employeesTable).orderBy(desc(employeesTable.createdAt));
    res.json(rows.map(serializeEmployee));
  } catch (err) {
    req.log.error({ err }, "list employees error");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/employees", async (req, res) => {
  try {
    const { name, role, email, sinceDate } = req.body;
    const today = new Date().toISOString().split("T")[0];
    const [employee] = await db.insert(employeesTable).values({
      name,
      role,
      email,
      status: "active",
      sinceDate: sinceDate ?? today,
    }).returning();
    res.status(201).json(serializeEmployee(employee));
  } catch (err) {
    req.log.error({ err }, "create employee error");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.patch("/employees/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { name, role, email, status } = req.body;
    const updates: Partial<typeof employeesTable.$inferInsert> = {};
    if (name !== undefined) updates.name = name;
    if (role !== undefined) updates.role = role;
    if (email !== undefined) updates.email = email;
    if (status !== undefined) updates.status = status;
    const [updated] = await db.update(employeesTable).set(updates).where(eq(employeesTable.id, id)).returning();
    if (!updated) return res.status(404).json({ error: "Not found" });
    res.json(serializeEmployee(updated));
  } catch (err) {
    req.log.error({ err }, "update employee error");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.delete("/employees/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    await db.delete(employeesTable).where(eq(employeesTable.id, id));
    res.status(204).end();
  } catch (err) {
    req.log.error({ err }, "delete employee error");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
