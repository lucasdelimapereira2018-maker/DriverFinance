import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import GoalCard from "@/components/GoalCard";
import type { Goal } from "@shared/finance-schema";

export default function Goals() {
  //todo: remove mock functionality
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
    },
    {
      id: '3',
      name: 'Celular Novo',
      targetAmount: 1200,
      currentAmount: 1200,
      deadline: '2025-06-30',
      type: 'personal',
    },
    {
      id: '4',
      name: 'Reserva de Emergência',
      targetAmount: 5000,
      currentAmount: 2300,
      deadline: '2025-11-30',
      type: 'personal',
    }
  ]);

  const handleAddMoney = (id: string) => {
    console.log('Add money to goal:', id);
  };

  const handleEdit = (id: string) => {
    console.log('Edit goal:', id);
  };

  const personalGoals = goals.filter(goal => goal.type === 'personal');
  const leisureGoals = goals.filter(goal => goal.type === 'leisure');

  return (
    <div className="space-y-6 p-6" data-testid="goals-page">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-foreground">Gerenciar Metas</h1>
        <Button data-testid="button-add-goal">
          <Plus className="w-4 h-4 mr-2" />
          Nova Meta
        </Button>
      </div>

      <div className="space-y-8">
        <div>
          <h2 className="text-xl font-semibold mb-4">Metas Pessoais</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {personalGoals.map(goal => (
              <GoalCard
                key={goal.id}
                goal={goal}
                onAddMoney={handleAddMoney}
                onEdit={handleEdit}
              />
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-4">Lazer</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {leisureGoals.map(goal => (
              <GoalCard
                key={goal.id}
                goal={goal}
                onAddMoney={handleAddMoney}
                onEdit={handleEdit}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}