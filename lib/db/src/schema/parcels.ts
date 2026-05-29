import { pgTable, serial, text, numeric, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const parcelsTable = pgTable("parcels", {
  id: serial("id").primaryKey(),
  trackingNumber: text("tracking_number").notNull().unique(),
  clientId: integer("client_id"),
  clientName: text("client_name").notNull(),
  origin: text("origin").notNull(),
  destination: text("destination").notNull(),
  weightKg: numeric("weight_kg", { precision: 10, scale: 2 }).notNull(),
  status: text("status").notNull().default("pending"),
  tripId: integer("trip_id"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const insertParcelSchema = createInsertSchema(parcelsTable).omit({ id: true, createdAt: true, updatedAt: true, trackingNumber: true });
export type InsertParcel = z.infer<typeof insertParcelSchema>;
export type Parcel = typeof parcelsTable.$inferSelect;
