import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plus, TrendingUp } from "lucide-react";
import DashboardStats from "./DashboardStats";
import ProgressBar from "./ProgressBar";
import DebtCard from "./DebtCard";
import GoalCard from "./GoalCard";
import DailyEntryForm from "./DailyEntryForm";
import { useDebts, useUpdateDebt } from "@/hooks/useDebts";
import { useGoals, useUpdateGoal } from "@/hooks/useGoals";
import { useDashboard } from "@/hooks/useDashboard";
import { useCreateDailyRecord } from "@/hooks/useDailyRecords";
import { useToast } from "@/hooks/use-toast";

export default function Dashboard() {
  const { data: debts = [], isLoading: debtsLoading } = useDebts();
  const { data: goals = [], isLoading: goalsLoading } = useGoals();
  const { data: dashboardStats, isLoading: statsLoading } = useDashboard();
  const updateDebt = useUpdateDebt();
  const updateGoal = useUpdateGoal();
  const createDailyRecord = useCreateDailyRecord();
  const { toast } = useToast();

  const fixedDebtsTotal = debts.filter(d => d.type === 'fixed').reduce((sum, debt) => sum + parseFloat(debt.amount), 0);
  const serasaDebtsTotal = debts.filter(d => d.type === 'serasa').reduce((sum, debt) => sum + parseFloat(debt.amount), 0);
  const paidFixedDebts = debts.filter(d => d.type === 'fixed' && d.isPaid).reduce((sum, debt) => sum + parseFloat(debt.amount), 0);
  const paidSerasaDebts = debts.filter(d => d.type === 'serasa' && d.isPaid).reduce((sum, debt) => sum + parseFloat(debt.amount), 0);
  const totalGoalsAmount = goals.reduce((sum, goal) => sum + parseFloat(goal.currentAmount), 0);
  const totalGoalsTarget = goals.reduce((sum, goal) => sum + parseFloat(goal.targetAmount), 0);
  
  const handleMarkDebtPaid = async (id: string) => {
    try {
      await updateDebt.mutateAsync({ id, data: { isPaid: true } });
      toast({
        title: "Sucesso",
        description: "Dívida marcada como paga!",
      });
    } catch (error) {
      toast({
        title: "Erro",
        description: "Erro ao marcar dívida como paga",
        variant: "destructive",
      });
    }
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

  const handleDailyEntrySubmit = async (data: {
    earnings: number;
    expenses: number;
    kmDriven?: number;
    hoursWorked?: number;
  }) => {
    try {
      const today = new Date().toISOString().split('T')[0];
      await createDailyRecord.mutateAsync({
        date: today,
        earnings: data.earnings,
        expenses: data.expenses || 0,
        targetAmount: dashboardStats?.dailyTarget || 500,
        kmDriven: data.kmDriven,
        hoursWorked: data.hoursWorked,
      });
      toast({
        title: "Sucesso",
        description: "Registro diário salvo com sucesso!",
      });
    } catch (error) {
      toast({
        title: "Erro",
        description: "Erro ao salvar registro diário",
        variant: "destructive",
      });
    }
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
      {dashboardStats && (
        <DashboardStats
          dailyTarget={dashboardStats.dailyTarget}
          todayEarnings={dashboardStats.todayEarnings}
          monthlyProgress={dashboardStats.monthlyProgress}
          hoursWorked={dashboardStats.hoursWorked}
          kmDriven={dashboardStats.kmDriven}
          fuelSpent={dashboardStats.todayExpenses}
        />
      )}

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
            current={paidFixedDebts}
            target={fixedDebtsTotal}
            label="Dívidas Fixas"
            type="debt"
          />
          <ProgressBar
            current={paidSerasaDebts}
            target={serasaDebtsTotal}
            label="Dívidas Serasa"
            type="debt"
          />
          <ProgressBar
            current={totalGoalsAmount}
            target={totalGoalsTarget}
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