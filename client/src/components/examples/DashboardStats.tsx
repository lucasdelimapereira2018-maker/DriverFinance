import DashboardStats from '../DashboardStats';

export default function DashboardStatsExample() {
  //todo: remove mock functionality
  return (
    <div className="p-6 space-y-6">
      <DashboardStats
        dailyTarget={500}
        todayEarnings={380}
        monthlyProgress={67.5}
        hoursWorked={8.5}
        kmDriven={220}
        fuelSpent={85.50}
      />
    </div>
  );
}