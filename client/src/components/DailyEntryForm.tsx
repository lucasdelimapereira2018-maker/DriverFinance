import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PlusCircle, Save } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface DailyEntryFormProps {
  onSubmit: (data: {
    earnings: number;
    expenses: number;
    kmDriven?: number;
    hoursWorked?: number;
  }) => void;
  defaultValues?: {
    earnings: number;
    expenses: number;
    kmDriven?: number;
    hoursWorked?: number;
  };
}

export default function DailyEntryForm({ onSubmit, defaultValues }: DailyEntryFormProps) {
  const [earnings, setEarnings] = useState(defaultValues?.earnings || 0);
  const [expenses, setExpenses] = useState(defaultValues?.expenses || 0);
  const [kmDriven, setKmDriven] = useState(defaultValues?.kmDriven || 0);
  const [hoursWorked, setHoursWorked] = useState(defaultValues?.hoursWorked || 0);
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (earnings <= 0) {
      toast({
        title: "Erro",
        description: "O valor dos ganhos deve ser maior que zero",
        variant: "destructive",
      });
      return;
    }

    onSubmit({
      earnings,
      expenses,
      kmDriven: kmDriven > 0 ? kmDriven : undefined,
      hoursWorked: hoursWorked > 0 ? hoursWorked : undefined,
    });

    toast({
      title: "Sucesso",
      description: "Registro diário salvo com sucesso!",
    });
  };

  const netEarnings = earnings - expenses;

  return (
    <Card className="hover-elevate" data-testid="form-daily-entry">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <PlusCircle className="w-5 h-5 text-chart-3" />
          Registro do Dia
        </CardTitle>
      </CardHeader>
      
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="earnings">Ganhos (R$) *</Label>
              <Input
                id="earnings"
                type="number"
                step="0.01"
                min="0"
                value={earnings}
                onChange={(e) => setEarnings(parseFloat(e.target.value) || 0)}
                placeholder="0,00"
                data-testid="input-earnings"
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="expenses">Gastos (R$)</Label>
              <Input
                id="expenses"
                type="number"
                step="0.01"
                min="0"
                value={expenses}
                onChange={(e) => setExpenses(parseFloat(e.target.value) || 0)}
                placeholder="0,00"
                data-testid="input-expenses"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="kmDriven">Km Rodados</Label>
              <Input
                id="kmDriven"
                type="number"
                min="0"
                value={kmDriven}
                onChange={(e) => setKmDriven(parseFloat(e.target.value) || 0)}
                placeholder="0"
                data-testid="input-km-driven"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="hoursWorked">Horas Trabalhadas</Label>
              <Input
                id="hoursWorked"
                type="number"
                step="0.5"
                min="0"
                value={hoursWorked}
                onChange={(e) => setHoursWorked(parseFloat(e.target.value) || 0)}
                placeholder="0"
                data-testid="input-hours-worked"
              />
            </div>
          </div>
          
          {(earnings > 0 || expenses > 0) && (
            <div className="p-4 bg-muted rounded-md">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">Ganho Líquido:</span>
                <span className={`text-lg font-bold ${netEarnings >= 0 ? 'text-chart-1' : 'text-destructive'}`}>
                  R$ {netEarnings.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                </span>
              </div>
            </div>
          )}
          
          <Button 
            type="submit" 
            className="w-full" 
            data-testid="button-submit-daily-entry"
          >
            <Save className="w-4 h-4 mr-2" />
            Salvar Registro
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}