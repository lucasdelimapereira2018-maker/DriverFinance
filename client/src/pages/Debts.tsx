import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import DebtCard from "@/components/DebtCard";
import type { Debt } from "@shared/finance-schema";

export default function Debts() {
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
    },
    {
      id: '3',
      name: 'Seguro do Veículo',
      amount: 120.00,
      dueDate: '2025-09-20',
      type: 'fixed',
      isPaid: true,
      priority: 1,
    },
    {
      id: '4',
      name: 'Empréstimo Pessoal',
      amount: 1200.00,
      dueDate: '2025-10-25',
      type: 'serasa',
      isPaid: false,
      priority: 2,
    }
  ]);

  const handleMarkPaid = (id: string) => {
    console.log('Mark debt as paid:', id);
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