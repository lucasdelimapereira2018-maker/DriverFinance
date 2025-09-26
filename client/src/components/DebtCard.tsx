import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, AlertTriangle, Clock } from "lucide-react";
import type { Debt } from "@shared/finance-schema";

interface DebtCardProps {
  debt: Debt;
  onMarkPaid: (id: string) => void;
  onEdit: (id: string) => void;
}

export default function DebtCard({ debt, onMarkPaid, onEdit }: DebtCardProps) {
  const dueDate = new Date(debt.dueDate);
  const today = new Date();
  const daysUntilDue = Math.ceil((dueDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  
  const getStatusIcon = () => {
    if (debt.isPaid) return <CheckCircle className="w-4 h-4 text-chart-1" />;
    if (daysUntilDue < 0) return <AlertTriangle className="w-4 h-4 text-destructive" />;
    if (daysUntilDue <= 7) return <Clock className="w-4 h-4 text-chart-2" />;
    return <Clock className="w-4 h-4 text-muted-foreground" />;
  };

  const getStatusBadge = () => {
    if (debt.isPaid) return <Badge variant="default" className="bg-chart-1 text-white">Paga</Badge>;
    if (daysUntilDue < 0) return <Badge variant="destructive">Em atraso</Badge>;
    if (daysUntilDue <= 7) return <Badge variant="secondary" className="bg-chart-2 text-white">Vencendo</Badge>;
    return <Badge variant="outline">Em dia</Badge>;
  };

  return (
    <Card className={`hover-elevate ${debt.type === 'fixed' ? 'border-l-4 border-l-chart-3' : 'border-l-4 border-l-chart-2'}`} 
          data-testid={`card-debt-${debt.id}`}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <div className="flex items-center gap-2">
          {getStatusIcon()}
          <h3 className="font-semibold text-sm">{debt.name}</h3>
        </div>
        {getStatusBadge()}
      </CardHeader>
      
      <CardContent className="space-y-4">
        <div className="flex justify-between items-center">
          <span className="text-2xl font-bold text-foreground">
            R$ {debt.amount.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </span>
          <span className="text-sm text-muted-foreground">
            {debt.type === 'fixed' ? 'Fixa' : 'Serasa'}
          </span>
        </div>
        
        <div className="text-sm text-muted-foreground">
          Vencimento: {dueDate.toLocaleDateString('pt-BR')}
          {daysUntilDue >= 0 && (
            <span className="ml-2">
              ({daysUntilDue === 0 ? 'Hoje' : daysUntilDue === 1 ? 'Amanhã' : `${daysUntilDue} dias`})
            </span>
          )}
        </div>
        
        <div className="flex gap-2">
          {!debt.isPaid && (
            <Button 
              onClick={() => onMarkPaid(debt.id)}
              size="sm"
              className="flex-1"
              data-testid={`button-mark-paid-${debt.id}`}
            >
              Marcar como Paga
            </Button>
          )}
          <Button 
            onClick={() => onEdit(debt.id)}
            variant="outline"
            size="sm"
            data-testid={`button-edit-debt-${debt.id}`}
          >
            Editar
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}