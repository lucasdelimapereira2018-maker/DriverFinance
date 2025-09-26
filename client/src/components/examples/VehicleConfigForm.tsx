import VehicleConfigForm from '../VehicleConfigForm';
import type { VehicleConfig } from "@shared/finance-schema";

export default function VehicleConfigFormExample() {
  const handleSubmit = (config: VehicleConfig) => {
    console.log('Vehicle config submitted:', config);
  };

  return (
    <div className="p-6 max-w-2xl">
      <VehicleConfigForm
        onSubmit={handleSubmit}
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