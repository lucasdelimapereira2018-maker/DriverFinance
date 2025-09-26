import GoalCard from '../GoalCard';
import type { Goal } from "@shared/finance-schema";

export default function GoalCardExample() {
  //todo: remove mock functionality
  const sampleGoals: Goal[] = [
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
    },
    {
      id: '3',
      name: 'Celular Novo',
      targetAmount: 1200,
      currentAmount: 1200,
      deadline: '2025-06-30',
      type: 'personal',
    }
  ];

  const handleAddMoney = (id: string) => {
    console.log('Add money to goal:', id);
  };

  const handleEdit = (id: string) => {
    console.log('Edit goal:', id);
  };

  return (
    <div className="space-y-4 p-6 max-w-md">
      {sampleGoals.map(goal => (
        <GoalCard 
          key={goal.id}
          goal={goal}
          onAddMoney={handleAddMoney}
          onEdit={handleEdit}
        />
      ))}
    </div>
  );
}