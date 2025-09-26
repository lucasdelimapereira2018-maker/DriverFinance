import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertDebtSchema, insertGoalSchema, insertVehicleConfigSchema, insertDailyRecordSchema } from "@shared/schema";
import { z } from "zod";

// Helper function to calculate daily target based on debts, goals, and time remaining
function calculateDailyTarget(debts: any[], goals: any[], vehicleConfig: any) {
  const today = new Date();
  const daysInMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
  const daysPassed = today.getDate();
  const daysRemaining = daysInMonth - daysPassed + 1;

  // Calculate total unpaid debts
  const totalFixedDebts = debts
    .filter(debt => debt.type === 'fixed' && !debt.isPaid)
    .reduce((sum, debt) => sum + parseFloat(debt.amount), 0);
  
  const totalSerasaDebts = debts
    .filter(debt => debt.type === 'serasa' && !debt.isPaid)
    .reduce((sum, debt) => sum + parseFloat(debt.amount), 0);

  // Calculate remaining amount for goals
  const totalGoalsRemaining = goals
    .reduce((sum, goal) => {
      const remaining = parseFloat(goal.targetAmount) - parseFloat(goal.currentAmount);
      return sum + Math.max(remaining, 0);
    }, 0);

  // Priority calculation: fixed debts first, then serasa, then goals
  const totalNeeded = totalFixedDebts + totalSerasaDebts + totalGoalsRemaining;
  
  // Base daily target calculation
  const baseDailyTarget = daysRemaining > 0 ? totalNeeded / daysRemaining : totalNeeded;
  
  // Add buffer for fuel and other expenses (assume 20% overhead)
  const dailyTarget = baseDailyTarget * 1.2;
  
  return Math.max(dailyTarget, 100); // Minimum R$100 per day
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Debts routes
  app.get("/api/debts", async (req, res) => {
    try {
      const debts = await storage.getDebts();
      res.json(debts);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch debts" });
    }
  });

  app.post("/api/debts", async (req, res) => {
    try {
      const validatedData = insertDebtSchema.parse(req.body);
      const debt = await storage.createDebt(validatedData);
      res.status(201).json(debt);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: "Invalid data", details: error.errors });
      } else {
        res.status(500).json({ error: "Failed to create debt" });
      }
    }
  });

  app.put("/api/debts/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const validatedData = insertDebtSchema.partial().parse(req.body);
      const debt = await storage.updateDebt(id, validatedData);
      
      if (!debt) {
        return res.status(404).json({ error: "Debt not found" });
      }
      
      res.json(debt);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: "Invalid data", details: error.errors });
      } else {
        res.status(500).json({ error: "Failed to update debt" });
      }
    }
  });

  app.delete("/api/debts/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const success = await storage.deleteDebt(id);
      
      if (!success) {
        return res.status(404).json({ error: "Debt not found" });
      }
      
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete debt" });
    }
  });

  // Goals routes
  app.get("/api/goals", async (req, res) => {
    try {
      const goals = await storage.getGoals();
      res.json(goals);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch goals" });
    }
  });

  app.post("/api/goals", async (req, res) => {
    try {
      const validatedData = insertGoalSchema.parse(req.body);
      const goal = await storage.createGoal(validatedData);
      res.status(201).json(goal);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: "Invalid data", details: error.errors });
      } else {
        res.status(500).json({ error: "Failed to create goal" });
      }
    }
  });

  app.put("/api/goals/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const validatedData = insertGoalSchema.partial().parse(req.body);
      const goal = await storage.updateGoal(id, validatedData);
      
      if (!goal) {
        return res.status(404).json({ error: "Goal not found" });
      }
      
      res.json(goal);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: "Invalid data", details: error.errors });
      } else {
        res.status(500).json({ error: "Failed to update goal" });
      }
    }
  });

  app.delete("/api/goals/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const success = await storage.deleteGoal(id);
      
      if (!success) {
        return res.status(404).json({ error: "Goal not found" });
      }
      
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete goal" });
    }
  });

  // Vehicle config routes
  app.get("/api/vehicle-config", async (req, res) => {
    try {
      const config = await storage.getVehicleConfig();
      if (!config) {
        // Return default config
        return res.json({
          fuelPricePerLiter: "5.50",
          kmPerLiter: "12.00",
          earningsPerKmMin: "1.50",
          earningsPerKmMax: "3.00",
          earningsPerKmAverage: "2.25",
          earningsPerHourMin: "25.00",
          earningsPerHourMax: "45.00",
          earningsPerHourAverage: "35.00"
        });
      }
      res.json(config);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch vehicle config" });
    }
  });

  app.post("/api/vehicle-config", async (req, res) => {
    try {
      const validatedData = insertVehicleConfigSchema.parse(req.body);
      const config = await storage.updateVehicleConfig(validatedData);
      res.json(config);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: "Invalid data", details: error.errors });
      } else {
        res.status(500).json({ error: "Failed to update vehicle config" });
      }
    }
  });

  // Daily records routes
  app.get("/api/daily-records", async (req, res) => {
    try {
      const records = await storage.getDailyRecords();
      res.json(records);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch daily records" });
    }
  });

  app.get("/api/daily-records/:date", async (req, res) => {
    try {
      const { date } = req.params;
      const record = await storage.getDailyRecord(date);
      
      if (!record) {
        return res.status(404).json({ error: "Record not found" });
      }
      
      res.json(record);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch daily record" });
    }
  });

  app.post("/api/daily-records", async (req, res) => {
    try {
      const validatedData = insertDailyRecordSchema.parse(req.body);
      const record = await storage.createDailyRecord(validatedData);
      res.status(201).json(record);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: "Invalid data", details: error.errors });
      } else {
        res.status(500).json({ error: "Failed to create daily record" });
      }
    }
  });

  app.put("/api/daily-records/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const validatedData = insertDailyRecordSchema.partial().parse(req.body);
      const record = await storage.updateDailyRecord(id, validatedData);
      
      if (!record) {
        return res.status(404).json({ error: "Record not found" });
      }
      
      res.json(record);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: "Invalid data", details: error.errors });
      } else {
        res.status(500).json({ error: "Failed to update daily record" });
      }
    }
  });

  // Dashboard stats route
  app.get("/api/dashboard", async (req, res) => {
    try {
      const [debts, goals, vehicleConfig, dailyRecords] = await Promise.all([
        storage.getDebts(),
        storage.getGoals(),
        storage.getVehicleConfig(),
        storage.getDailyRecords()
      ]);

      const today = new Date().toISOString().split('T')[0];
      const todayRecord = dailyRecords.find(record => record.date === today);

      const dailyTarget = calculateDailyTarget(debts, goals, vehicleConfig);
      
      // Calculate progress percentages
      const totalFixedDebts = debts
        .filter(debt => debt.type === 'fixed')
        .reduce((sum, debt) => sum + parseFloat(debt.amount), 0);
      
      const paidFixedDebts = debts
        .filter(debt => debt.type === 'fixed' && debt.isPaid)
        .reduce((sum, debt) => sum + parseFloat(debt.amount), 0);

      const totalSerasaDebts = debts
        .filter(debt => debt.type === 'serasa')
        .reduce((sum, debt) => sum + parseFloat(debt.amount), 0);
      
      const paidSerasaDebts = debts
        .filter(debt => debt.type === 'serasa' && debt.isPaid)
        .reduce((sum, debt) => sum + parseFloat(debt.amount), 0);

      const totalGoalsAmount = goals
        .reduce((sum, goal) => sum + parseFloat(goal.currentAmount), 0);

      const totalGoalsTarget = goals
        .reduce((sum, goal) => sum + parseFloat(goal.targetAmount), 0);

      const stats = {
        dailyTarget,
        todayEarnings: todayRecord ? parseFloat(todayRecord.earnings) : 0,
        todayExpenses: todayRecord ? parseFloat(todayRecord.expenses) : 0,
        hoursWorked: todayRecord ? parseFloat(todayRecord.hoursWorked || "0") : 0,
        kmDriven: todayRecord ? parseFloat(todayRecord.kmDriven || "0") : 0,
        fixedDebtsProgress: totalFixedDebts > 0 ? (paidFixedDebts / totalFixedDebts) * 100 : 0,
        serasaDebtsProgress: totalSerasaDebts > 0 ? (paidSerasaDebts / totalSerasaDebts) * 100 : 0,
        goalsProgress: totalGoalsTarget > 0 ? (totalGoalsAmount / totalGoalsTarget) * 100 : 0,
        monthlyProgress: 0 // Will be calculated based on monthly targets
      };

      res.json(stats);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch dashboard stats" });
    }
  });

  // Target calculation route
  app.get("/api/calculate-target", async (req, res) => {
    try {
      const [debts, goals, vehicleConfig] = await Promise.all([
        storage.getDebts(),
        storage.getGoals(),
        storage.getVehicleConfig()
      ]);

      const dailyTarget = calculateDailyTarget(debts, goals, vehicleConfig);
      
      // Calculate required hours and km based on vehicle config
      let hoursNeeded = 0;
      let kmNeeded = 0;

      if (vehicleConfig) {
        const avgEarningsPerHour = parseFloat(vehicleConfig.earningsPerHourAverage);
        const avgEarningsPerKm = parseFloat(vehicleConfig.earningsPerKmAverage);
        
        hoursNeeded = avgEarningsPerHour > 0 ? dailyTarget / avgEarningsPerHour : 0;
        kmNeeded = avgEarningsPerKm > 0 ? dailyTarget / avgEarningsPerKm : 0;
      }

      res.json({
        dailyTarget,
        hoursNeeded: Math.round(hoursNeeded * 10) / 10,
        kmNeeded: Math.round(kmNeeded)
      });
    } catch (error) {
      res.status(500).json({ error: "Failed to calculate target" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
