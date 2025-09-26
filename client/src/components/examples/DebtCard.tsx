import DebtCard from '../DebtCard';
import type { Debt } from "@shared/finance-schema";

export default function DebtCardExample() {
  //todo: remove mock functionality
  const sampleDebts: Debt[] = [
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
    }
  ];

  const handleMarkPaid = (id: string) => {
    console.log('Mark debt as paid:', id);
  };

  const handleEdit = (id: string) => {
    console.log('Edit debt:', id);
  };

  return (
    <div className="space-y-4 p-6 max-w-md">
      {sampleDebts.map(debt => (
        <DebtCard 
          key={debt.id}
          debt={debt}
          onMarkPaid={handleMarkPaid}
          onEdit={handleEdit}
        />
      ))}
    </div>
  );
}