import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Target, Calendar, Gift } from "lucide-react";
import ProgressBar from "./ProgressBar";
import type { Goal } from "@shared/finance-schema";

interface GoalCardProps {
  goal: Goal;
  onAddMoney: (id: string) => void;
  onEdit: (id: string) => void;
}

export default function GoalCard({ goal, onAddMoney, onEdit }: GoalCardProps) {
  const deadline = new Date(goal.deadline);
  const today = new Date();
  const daysRemaining = Math.ceil((deadline.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  const isCompleted = goal.currentAmount >= goal.targetAmount;
  
  const getIcon = () => {
    return goal.type === 'leisure' ? 
      <Gift className="w-4 h-4 text-chart-1" /> : 
      <Target className="w-4 h-4 text-chart-3" />;
  };

  return (
    <Card className="hover-elevate" data-testid={`card-goal-${goal.id}`}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <div className="flex items-center gap-2">
          {getIcon()}
          <h3 className="font-semibold text-sm">{goal.name}</h3>
        </div>
        <Badge variant={isCompleted ? "default" : "outline"} className={isCompleted ? "bg-chart-1 text-white" : ""}>
          {goal.type === 'leisure' ? 'Lazer' : 'Meta'}
        </Badge>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <ProgressBar
          current={goal.currentAmount}
          target={goal.targetAmount}
          label=""
          type="goal"
          className="mb-4"
        />
        
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Calendar className="w-4 h-4" />
          <span>
            Prazo: {deadline.toLocaleDateString('pt-BR')}
            {daysRemaining > 0 && (
              <span className="ml-2">({daysRemaining} dias)</span>
            )}
          </span>
        </div>
        
        {!isCompleted && (
          <div className="flex gap-2">
            <Button 
              onClick={() => onAddMoney(goal.id)}
              size="sm"
              className="flex-1"
              data-testid={`button-add-money-${goal.id}`}
            >
              Adicionar Valor
            </Button>
            <Button 
              onClick={() => onEdit(goal.id)}
              variant="outline"
              size="sm"
              data-testid={`button-edit-goal-${goal.id}`}
            >
              Editar
            </Button>
          </div>
        )}
        
        {isCompleted && (
          <Badge variant="default" className="w-full justify-center bg-chart-1 text-white">
            🎉 Meta Alcançada!
          </Badge>
        )}
      </CardContent>
    </Card>
  );
}