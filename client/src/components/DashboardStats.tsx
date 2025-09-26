import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, Target, DollarSign, Clock, Fuel } from "lucide-react";

interface DashboardStatsProps {
  dailyTarget: number;
  todayEarnings: number;
  monthlyProgress: number;
  hoursWorked: number;
  kmDriven: number;
  fuelSpent: number;
}

export default function DashboardStats({ 
  dailyTarget, 
  todayEarnings, 
  monthlyProgress, 
  hoursWorked, 
  kmDriven, 
  fuelSpent 
}: DashboardStatsProps) {
  const targetPercentage = (todayEarnings / dailyTarget) * 100;
  const remainingTarget = Math.max(dailyTarget - todayEarnings, 0);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {/* Daily Target Card */}
      <Card className="hover-elevate" data-testid="card-daily-target">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Meta Diária</CardTitle>
          <Target className="h-4 w-4 text-chart-3" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-foreground">
            R$ {dailyTarget.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </div>
          <div className="flex items-center justify-between mt-2">
            <span className="text-sm text-muted-foreground">
              Ganho hoje: R$ {todayEarnings.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </span>
            <Badge variant={targetPercentage >= 100 ? "default" : "secondary"} 
                   className={targetPercentage >= 100 ? "bg-chart-1 text-white" : ""}>
              {targetPercentage.toFixed(0)}%
            </Badge>
          </div>
          {remainingTarget > 0 && (
            <p className="text-xs text-muted-foreground mt-1">
              Faltam: R$ {remainingTarget.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </p>
          )}
        </CardContent>
      </Card>

      {/* Monthly Progress Card */}
      <Card className="hover-elevate" data-testid="card-monthly-progress">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Progresso Mensal</CardTitle>
          <TrendingUp className="h-4 w-4 text-chart-1" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-foreground">
            {monthlyProgress.toFixed(1)}%
          </div>
          <p className="text-xs text-muted-foreground">
            Das metas e dívidas do mês
          </p>
        </CardContent>
      </Card>

      {/* Today's Work Stats */}
      <Card className="hover-elevate" data-testid="card-work-stats">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Trabalho Hoje</CardTitle>
          <Clock className="h-4 w-4 text-chart-2" />
        </CardHeader>
        <CardContent>
          <div className="space-y-1">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Horas:</span>
              <span className="font-medium">{hoursWorked}h</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Km rodados:</span>
              <span className="font-medium">{kmDriven} km</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Combustível:</span>
              <span className="font-medium">R$ {fuelSpent.toFixed(2)}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Net Earnings Card */}
      <Card className="hover-elevate" data-testid="card-net-earnings">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Ganho Líquido</CardTitle>
          <DollarSign className="h-4 w-4 text-chart-1" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-foreground">
            R$ {(todayEarnings - fuelSpent).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </div>
          <p className="text-xs text-muted-foreground">
            Após deduzir combustível
          </p>
        </CardContent>
      </Card>

      {/* Efficiency Card */}
      <Card className="hover-elevate" data-testid="card-efficiency">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Eficiência</CardTitle>
          <Fuel className="h-4 w-4 text-chart-2" />
        </CardHeader>
        <CardContent>
          <div className="space-y-1">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">R$/hora:</span>
              <span className="font-medium">
                R$ {hoursWorked > 0 ? (todayEarnings / hoursWorked).toFixed(2) : '0.00'}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">R$/km:</span>
              <span className="font-medium">
                R$ {kmDriven > 0 ? (todayEarnings / kmDriven).toFixed(2) : '0.00'}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}