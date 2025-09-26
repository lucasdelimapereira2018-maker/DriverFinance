import { type Debt, type InsertDebt, type Goal, type InsertGoal, type VehicleConfig, type InsertVehicleConfig, type DailyRecord, type InsertDailyRecord } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Debts
  getDebts(): Promise<Debt[]>;
  getDebt(id: string): Promise<Debt | undefined>;
  createDebt(debt: InsertDebt): Promise<Debt>;
  updateDebt(id: string, debt: Partial<InsertDebt>): Promise<Debt | undefined>;
  deleteDebt(id: string): Promise<boolean>;
  
  // Goals
  getGoals(): Promise<Goal[]>;
  getGoal(id: string): Promise<Goal | undefined>;
  createGoal(goal: InsertGoal): Promise<Goal>;
  updateGoal(id: string, goal: Partial<InsertGoal>): Promise<Goal | undefined>;
  deleteGoal(id: string): Promise<boolean>;
  
  // Vehicle Config
  getVehicleConfig(): Promise<VehicleConfig | undefined>;
  updateVehicleConfig(config: InsertVehicleConfig): Promise<VehicleConfig>;
  
  // Daily Records
  getDailyRecords(): Promise<DailyRecord[]>;
  getDailyRecord(date: string): Promise<DailyRecord | undefined>;
  createDailyRecord(record: InsertDailyRecord): Promise<DailyRecord>;
  updateDailyRecord(id: string, record: Partial<InsertDailyRecord>): Promise<DailyRecord | undefined>;
  deleteDailyRecord(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private debts: Map<string, Debt>;
  private goals: Map<string, Goal>;
  private vehicleConfig: VehicleConfig | undefined;
  private dailyRecords: Map<string, DailyRecord>;

  constructor() {
    this.debts = new Map();
    this.goals = new Map();
    this.dailyRecords = new Map();
    this.vehicleConfig = undefined;
  }

  // Debts
  async getDebts(): Promise<Debt[]> {
    return Array.from(this.debts.values()).sort((a, b) => a.priority - b.priority);
  }

  async getDebt(id: string): Promise<Debt | undefined> {
    return this.debts.get(id);
  }

  async createDebt(insertDebt: InsertDebt): Promise<Debt> {
    const id = randomUUID();
    const debt: Debt = { 
      ...insertDebt, 
      id, 
      createdAt: new Date(),
      amount: insertDebt.amount.toString(),
      isPaid: insertDebt.isPaid ?? false,
    };
    this.debts.set(id, debt);
    return debt;
  }

  async updateDebt(id: string, updateData: Partial<InsertDebt>): Promise<Debt | undefined> {
    const debt = this.debts.get(id);
    if (!debt) return undefined;
    
    const updatedDebt: Debt = { 
      ...debt, 
      ...updateData,
      amount: updateData.amount?.toString() || debt.amount,
    };
    this.debts.set(id, updatedDebt);
    return updatedDebt;
  }

  async deleteDebt(id: string): Promise<boolean> {
    return this.debts.delete(id);
  }

  // Goals
  async getGoals(): Promise<Goal[]> {
    return Array.from(this.goals.values());
  }

  async getGoal(id: string): Promise<Goal | undefined> {
    return this.goals.get(id);
  }

  async createGoal(insertGoal: InsertGoal): Promise<Goal> {
    const id = randomUUID();
    const goal: Goal = { 
      ...insertGoal, 
      id, 
      createdAt: new Date(),
      targetAmount: insertGoal.targetAmount.toString(),
      currentAmount: insertGoal.currentAmount?.toString() || "0",
    };
    this.goals.set(id, goal);
    return goal;
  }

  async updateGoal(id: string, updateData: Partial<InsertGoal>): Promise<Goal | undefined> {
    const goal = this.goals.get(id);
    if (!goal) return undefined;
    
    const updatedGoal: Goal = { 
      ...goal, 
      ...updateData,
      targetAmount: updateData.targetAmount?.toString() || goal.targetAmount,
      currentAmount: updateData.currentAmount?.toString() || goal.currentAmount,
    };
    this.goals.set(id, updatedGoal);
    return updatedGoal;
  }

  async deleteGoal(id: string): Promise<boolean> {
    return this.goals.delete(id);
  }

  // Vehicle Config
  async getVehicleConfig(): Promise<VehicleConfig | undefined> {
    return this.vehicleConfig;
  }

  async updateVehicleConfig(config: InsertVehicleConfig): Promise<VehicleConfig> {
    const id = this.vehicleConfig?.id || randomUUID();
    this.vehicleConfig = {
      ...config,
      id,
      updatedAt: new Date(),
      fuelPricePerLiter: config.fuelPricePerLiter.toString(),
      kmPerLiter: config.kmPerLiter.toString(),
      earningsPerKmMin: config.earningsPerKmMin.toString(),
      earningsPerKmMax: config.earningsPerKmMax.toString(),
      earningsPerKmAverage: config.earningsPerKmAverage.toString(),
      earningsPerHourMin: config.earningsPerHourMin.toString(),
      earningsPerHourMax: config.earningsPerHourMax.toString(),
      earningsPerHourAverage: config.earningsPerHourAverage.toString(),
    };
    return this.vehicleConfig;
  }

  // Daily Records
  async getDailyRecords(): Promise<DailyRecord[]> {
    return Array.from(this.dailyRecords.values()).sort((a, b) => b.date.localeCompare(a.date));
  }

  async getDailyRecord(date: string): Promise<DailyRecord | undefined> {
    return Array.from(this.dailyRecords.values()).find(record => record.date === date);
  }

  async createDailyRecord(insertRecord: InsertDailyRecord): Promise<DailyRecord> {
    const id = randomUUID();
    const record: DailyRecord = { 
      ...insertRecord, 
      id, 
      createdAt: new Date(),
      earnings: insertRecord.earnings.toString(),
      expenses: insertRecord.expenses?.toString() || "0",
      targetAmount: insertRecord.targetAmount.toString(),
      kmDriven: insertRecord.kmDriven?.toString() || null,
      hoursWorked: insertRecord.hoursWorked?.toString() || null,
    };
    this.dailyRecords.set(id, record);
    return record;
  }

  async updateDailyRecord(id: string, updateData: Partial<InsertDailyRecord>): Promise<DailyRecord | undefined> {
    const record = this.dailyRecords.get(id);
    if (!record) return undefined;
    
    const updatedRecord: DailyRecord = { 
      ...record, 
      ...updateData,
      earnings: updateData.earnings?.toString() || record.earnings,
      expenses: updateData.expenses?.toString() || record.expenses,
      targetAmount: updateData.targetAmount?.toString() || record.targetAmount,
      kmDriven: updateData.kmDriven?.toString() || record.kmDriven,
      hoursWorked: updateData.hoursWorked?.toString() || record.hoursWorked,
    };
    this.dailyRecords.set(id, updatedRecord);
    return updatedRecord;
  }

  async deleteDailyRecord(id: string): Promise<boolean> {
    return this.dailyRecords.delete(id);
  }
}

export const storage = new MemStorage();
