import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import DebtCard from "@/components/DebtCard";
import { useDebts, useUpdateDebt } from "@/hooks/useDebts";
import { useToast } from "@/hooks/use-toast";

export default function Debts() {
  const { data: debts = [], isLoading } = useDebts();
  const updateDebt = useUpdateDebt();
  const { toast } = useToast();

  const handleMarkPaid = async (id: string) => {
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

  const handleEdit = (id: string) => {
    console.log('Edit debt:', id);
  };

  const fixedDebts = debts.filter(debt => debt.type === 'fixed');
  const serasaDebts = debts.filter(debt => debt.type === 'serasa');

  return (
    <div className="space-y-6 p-6" data-testid="debts-page">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-foreground">Gerenciar Dívidas</h1>
        <Button data-testid="button-add-debt">
          <Plus className="w-4 h-4 mr-2" />
          Nova Dívida
        </Button>
      </div>

      <div className="space-y-8">
        <div>
          <h2 className="text-xl font-semibold mb-4">Dívidas Fixas (Prioridade Máxima)</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {fixedDebts.map(debt => (
              <DebtCard
                key={debt.id}
                debt={debt}
                onMarkPaid={handleMarkPaid}
                onEdit={handleEdit}
              />
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-4">Dívidas Serasa</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {serasaDebts.map(debt => (
              <DebtCard
                key={debt.id}
                debt={debt}
                onMarkPaid={handleMarkPaid}
                onEdit={handleEdit}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}