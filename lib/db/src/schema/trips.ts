import { pgTable, serial, text, numeric, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const tripsTable = pgTable("trips", {
  id: serial("id").primaryKey(),
  route: text("route").notNull(),
  departureDate: text("departure_date").notNull(),
  driverName: text("driver_name").notNull(),
  totalCapacityKg: numeric("total_capacity_kg", { precision: 10, scale: 2 }).notNull(),
  usedCapacityKg: numeric("used_capacity_kg", { precision: 10, scale: 2 }).notNull().default("0"),
  status: text("status").notNull().default("scheduled"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertTripSchema = createInsertSchema(tripsTable).omit({ id: true, createdAt: true });
export type InsertTrip = z.infer<typeof insertTripSchema>;
export type Trip = typeof tripsTable.$inferSelect;
