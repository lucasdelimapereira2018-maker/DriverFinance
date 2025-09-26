import ProgressBar from '../ProgressBar';

export default function ProgressBarExample() {
  return (
    <div className="space-y-6 p-6 max-w-md">
      <ProgressBar
        current={800}
        target={2000}
        label="Dívidas Fixas"
        type="debt"
      />
      
      <ProgressBar
        current={200}
        target={1000}
        label="Dívidas Serasa"
        type="debt"
      />
      
      <ProgressBar
        current={350}
        target={500}
        label="Novo Celular"
        type="goal"
      />
      
      <ProgressBar
        current={500}
        target={500}
        label="Viagem Família"
        type="goal"
      />
    </div>
  );
}