import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plus, TrendingUp, AlertTriangle } from "lucide-react";
import DashboardStats from "./DashboardStats";
import ProgressBar from "./ProgressBar";
import DebtCard from "./DebtCard";
import GoalCard from "./GoalCard";
import DailyEntryForm from "./DailyEntryForm";
import type { Debt, Goal } from "@shared/finance-schema";

export default function Dashboard() {
  //todo: remove mock functionality
  const [debts] = useState<Debt[]>([
    {
      id: '1',
      name: 'Financiamento do Carro',
      amount: 850.00,
      dueDate: '2025-10-15',
      type: 'fixed',
      isPaid: false,
      priority: 1,
    },
    {
      id: '2',
      name: 'Cartão de Crédito',
      amount: 420.50,
      dueDate: '2025-10-05',
      type: 'serasa',
      isPaid: false,
      priority: 2,
    }
  ]);

  const [goals] = useState<Goal[]>([
    {
      id: '1',
      name: 'Trocar de Carro',
      targetAmount: 15000,
      currentAmount: 8500,
      deadline: '2025-12-31',
      type: 'personal',
    },
    {
      id: '2',
      name: 'Viagem em Família',
      targetAmount: 3000,
      currentAmount: 1200,
      deadline: '2025-07-15',
      type: 'leisure',
    }
  ]);

  const totalDebts = debts.reduce((sum, debt) => sum + debt.amount, 0);
  const fixedDebtsTotal = debts.filter(d => d.type === 'fixed').reduce((sum, debt) => sum + debt.amount, 0);
  const serasaDebtsTotal = debts.filter(d => d.type === 'serasa').reduce((sum, debt) => sum + debt.amount, 0);
  
  const handleMarkDebtPaid = (id: string) => {
    console.log('Mark debt as paid:', id);
  };

  const handleEditDebt = (id: string) => {
    console.log('Edit debt:', id);
  };

  const handleAddMoneyToGoal = (id: string) => {
    console.log('Add money to goal:', id);
  };

  const handleEditGoal = (id: string) => {
    console.log('Edit goal:', id);
  };

  const handleDailyEntrySubmit = (data: any) => {
    console.log('Daily entry submitted:', data);
  };

  return (
    <div className="space-y-6 p-6" data-testid="dashboard-main">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground">
            {new Date().toLocaleDateString('pt-BR', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </p>
        </div>
        <Button data-testid="button-quick-entry">
          <Plus className="w-4 h-4 mr-2" />
          Registro Rápido
        </Button>
      </div>

      {/* Daily Stats */}
      <DashboardStats
        dailyTarget={500}
        todayEarnings={380}
        monthlyProgress={67.5}
        hoursWorked={8.5}
        kmDriven={220}
        fuelSpent={85.50}
      />

      {/* Progress Overview */}
      <Card className="hover-elevate">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-chart-1" />
            Progresso Geral
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <ProgressBar
            current={800}
            target={fixedDebtsTotal}
            label="Dívidas Fixas"
            type="debt"
          />
          <ProgressBar
            current={200}
            target={serasaDebtsTotal}
            label="Dívidas Serasa"
            type="debt"
          />
          <ProgressBar
            current={9700}
            target={18000}
            label="Metas Pessoais"
            type="goal"
          />
        </CardContent>
      </Card>

      {/* Main Content Tabs */}
      <Tabs defaultValue="debts" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="debts" data-testid="tab-debts">Dívidas</TabsTrigger>
          <TabsTrigger value="goals" data-testid="tab-goals">Metas</TabsTrigger>
          <TabsTrigger value="entry" data-testid="tab-entry">Registro</TabsTrigger>
        </TabsList>
        
        <TabsContent value="debts" className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold">Dívidas</h2>
            <Button variant="outline" data-testid="button-add-debt">
              <Plus className="w-4 h-4 mr-2" />
              Adicionar Dívida
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {debts.map(debt => (
              <DebtCard
                key={debt.id}
                debt={debt}
                onMarkPaid={handleMarkDebtPaid}
                onEdit={handleEditDebt}
              />
            ))}
          </div>
        </TabsContent>
        
        <TabsContent value="goals" className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold">Metas</h2>
            <Button variant="outline" data-testid="button-add-goal">
              <Plus className="w-4 h-4 mr-2" />
              Adicionar Meta
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {goals.map(goal => (
              <GoalCard
                key={goal.id}
                goal={goal}
                onAddMoney={handleAddMoneyToGoal}
                onEdit={handleEditGoal}
              />
            ))}
          </div>
        </TabsContent>
        
        <TabsContent value="entry" className="space-y-4">
          <h2 className="text-xl font-semibold">Registro Diário</h2>
          <DailyEntryForm onSubmit={handleDailyEntrySubmit} />
        </TabsContent>
      </Tabs>
    </div>
  );
}