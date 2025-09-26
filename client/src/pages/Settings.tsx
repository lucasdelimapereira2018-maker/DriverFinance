import VehicleConfigForm from "@/components/VehicleConfigForm";
import type { VehicleConfig } from "@shared/finance-schema";

export default function Settings() {
  const handleVehicleConfigSubmit = (config: VehicleConfig) => {
    console.log('Vehicle config submitted:', config);
  };

  return (
    <div className="space-y-6 p-6" data-testid="settings-page">
      <h1 className="text-3xl font-bold text-foreground">Configurações</h1>
      
      <VehicleConfigForm
        onSubmit={handleVehicleConfigSubmit}
        defaultValues={{
          fuelPricePerLiter: 5.50,
          kmPerLiter: 12,
          earningsPerKm: {
            min: 1.50,
            max: 3.00,
            average: 2.25
          },
          earningsPerHour: {
            min: 25,
            max: 45,
            average: 35
          }
        }}
      />
    </div>
  );
}