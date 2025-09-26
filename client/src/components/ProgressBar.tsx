import { Progress } from "@/components/ui/progress";

interface ProgressBarProps {
  current: number;
  target: number;
  label: string;
  type: 'debt' | 'goal';
  className?: string;
}

export default function ProgressBar({ current, target, label, type, className = "" }: ProgressBarProps) {
  const percentage = Math.min((current / target) * 100, 100);
  const remaining = Math.max(target - current, 0);
  
  const getProgressColor = () => {
    if (type === 'debt') return 'bg-chart-2';
    return percentage >= 100 ? 'bg-chart-1' : 'bg-chart-3';
  };

  return (
    <div className={`space-y-2 ${className}`} data-testid={`progress-${type}-${label.toLowerCase().replace(/\s+/g, '-')}`}>
      <div className="flex justify-between items-center">
        <h3 className="text-sm font-medium text-foreground">{label}</h3>
        <span className="text-xs text-muted-foreground">
          {percentage.toFixed(1)}%
        </span>
      </div>
      
      <Progress value={percentage} className="h-2" />
      
      <div className="flex justify-between text-xs">
        <span className="text-muted-foreground">
          R$ {current.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
        </span>
        <span className="text-muted-foreground">
          {type === 'debt' ? 'Faltam' : 'Meta'}: R$ {remaining.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
        </span>
      </div>
    </div>
  );
}