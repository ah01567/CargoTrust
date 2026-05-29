import { pgTable, serial, text, numeric, integer, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const cargoPartnersTable = pgTable("cargo_partners", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  city: text("city").notNull(),
  destinations: text("destinations").notNull(),
  availableCapacityKg: numeric("available_capacity_kg", { precision: 10, scale: 2 }).notNull(),
  rating: numeric("rating", { precision: 3, scale: 1 }).notNull().default("4.5"),
  verified: boolean("verified").notNull().default(false),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const cargoListingsTable = pgTable("cargo_listings", {
  id: serial("id").primaryKey(),
  route: text("route").notNull(),
  departureDate: text("departure_date").notNull(),
  availableCapacityKg: numeric("available_capacity_kg", { precision: 10, scale: 2 }).notNull(),
  status: text("status").notNull().default("active"),
  requestCount: integer("request_count").notNull().default(0),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertCargoPartnerSchema = createInsertSchema(cargoPartnersTable).omit({ id: true, createdAt: true });
export type InsertCargoPartner = z.infer<typeof insertCargoPartnerSchema>;
export type CargoPartner = typeof cargoPartnersTable.$inferSelect;

export const insertCargoListingSchema = createInsertSchema(cargoListingsTable).omit({ id: true, requestCount: true, createdAt: true });
export type InsertCargoListing = z.infer<typeof insertCargoListingSchema>;
export type CargoListing = typeof cargoListingsTable.$inferSelect;
