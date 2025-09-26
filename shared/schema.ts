import { sql } from "drizzle-orm";
import { pgTable, text, varchar, numeric, boolean, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Debts table
export const debts = pgTable("debts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  amount: numeric("amount", { precision: 10, scale: 2 }).notNull(),
  dueDate: text("due_date").notNull(),
  type: text("type", { enum: ['fixed', 'serasa'] }).notNull(),
  isPaid: boolean("is_paid").default(false).notNull(),
  priority: integer("priority").notNull(),
  createdAt: timestamp("created_at").default(sql`now()`).notNull(),
});

// Goals table
export const goals = pgTable("goals", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  targetAmount: numeric("target_amount", { precision: 10, scale: 2 }).notNull(),
  currentAmount: numeric("current_amount", { precision: 10, scale: 2 }).default("0").notNull(),
  deadline: text("deadline").notNull(),
  type: text("type", { enum: ['personal', 'leisure'] }).notNull(),
  createdAt: timestamp("created_at").default(sql`now()`).notNull(),
});

// Vehicle configuration table
export const vehicleConfigs = pgTable("vehicle_configs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  fuelPricePerLiter: numeric("fuel_price_per_liter", { precision: 5, scale: 2 }).notNull(),
  kmPerLiter: numeric("km_per_liter", { precision: 5, scale: 2 }).notNull(),
  earningsPerKmMin: numeric("earnings_per_km_min", { precision: 5, scale: 2 }).notNull(),
  earningsPerKmMax: numeric("earnings_per_km_max", { precision: 5, scale: 2 }).notNull(),
  earningsPerKmAverage: numeric("earnings_per_km_average", { precision: 5, scale: 2 }).notNull(),
  earningsPerHourMin: numeric("earnings_per_hour_min", { precision: 5, scale: 2 }).notNull(),
  earningsPerHourMax: numeric("earnings_per_hour_max", { precision: 5, scale: 2 }).notNull(),
  earningsPerHourAverage: numeric("earnings_per_hour_average", { precision: 5, scale: 2 }).notNull(),
  updatedAt: timestamp("updated_at").default(sql`now()`).notNull(),
});

// Daily records table
export const dailyRecords = pgTable("daily_records", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  date: text("date").notNull(),
  earnings: numeric("earnings", { precision: 10, scale: 2 }).notNull(),
  expenses: numeric("expenses", { precision: 10, scale: 2 }).default("0").notNull(),
  targetAmount: numeric("target_amount", { precision: 10, scale: 2 }).notNull(),
  kmDriven: numeric("km_driven", { precision: 8, scale: 2 }),
  hoursWorked: numeric("hours_worked", { precision: 4, scale: 2 }),
  createdAt: timestamp("created_at").default(sql`now()`).notNull(),
});

// Insert schemas
export const insertDebtSchema = createInsertSchema(debts).omit({
  id: true,
  createdAt: true,
});

export const insertGoalSchema = createInsertSchema(goals).omit({
  id: true,
  createdAt: true,
});

export const insertVehicleConfigSchema = createInsertSchema(vehicleConfigs).omit({
  id: true,
  updatedAt: true,
});

export const insertDailyRecordSchema = createInsertSchema(dailyRecords).omit({
  id: true,
  createdAt: true,
});

// Types
export type Debt = typeof debts.$inferSelect;
export type InsertDebt = z.infer<typeof insertDebtSchema>;
export type Goal = typeof goals.$inferSelect;
export type InsertGoal = z.infer<typeof insertGoalSchema>;
export type VehicleConfig = typeof vehicleConfigs.$inferSelect;
export type InsertVehicleConfig = z.infer<typeof insertVehicleConfigSchema>;
export type DailyRecord = typeof dailyRecords.$inferSelect;
export type InsertDailyRecord = z.infer<typeof insertDailyRecordSchema>;
