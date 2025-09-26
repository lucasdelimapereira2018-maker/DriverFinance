import DailyEntryForm from '../DailyEntryForm';

export default function DailyEntryFormExample() {
  const handleSubmit = (data: {
    earnings: number;
    expenses: number;
    kmDriven?: number;
    hoursWorked?: number;
  }) => {
    console.log('Daily entry submitted:', data);
  };

  return (
    <div className="p-6 max-w-2xl">
      <DailyEntryForm
        onSubmit={handleSubmit}
        defaultValues={{
          earnings: 380,
          expenses: 85.50,
          kmDriven: 220,
          hoursWorked: 8.5
        }}
      />
    </div>
  );
}