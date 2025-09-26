import { z } from "zod";

export const debtSchema = z.object({
  id: z.string(),
  name: z.string(),
  amount: z.number(),
  dueDate: z.string(),
  type: z.enum(['fixed', 'serasa']),
  isPaid: z.boolean().default(false),
  priority: z.number(),
});

export const goalSchema = z.object({
  id: z.string(),
  name: z.string(),
  targetAmount: z.number(),
  currentAmount: z.number().default(0),
  deadline: z.string(),
  type: z.enum(['personal', 'leisure']),
});

export const vehicleConfigSchema = z.object({
  fuelPricePerLiter: z.number(),
  kmPerLiter: z.number(),
  earningsPerKm: z.object({
    min: z.number(),
    max: z.number(),
    average: z.number(),
  }),
  earningsPerHour: z.object({
    min: z.number(),
    max: z.number(),
    average: z.number(),
  }),
});

export const dailyRecordSchema = z.object({
  id: z.string(),
  date: z.string(),
  earnings: z.number(),
  expenses: z.number(),
  targetAmount: z.number(),
  kmDriven: z.number().optional(),
  hoursWorked: z.number().optional(),
});

export type Debt = z.infer<typeof debtSchema>;
export type Goal = z.infer<typeof goalSchema>;
export type VehicleConfig = z.infer<typeof vehicleConfigSchema>;
export type DailyRecord = z.infer<typeof dailyRecordSchema>;