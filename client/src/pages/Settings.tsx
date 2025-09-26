import VehicleConfigForm from "@/components/VehicleConfigForm";
import { useVehicleConfig, useUpdateVehicleConfig } from "@/hooks/useVehicleConfig";
import { useToast } from "@/hooks/use-toast";
import type { InsertVehicleConfig } from "@shared/schema";

export default function Settings() {
  const { data: vehicleConfig, isLoading } = useVehicleConfig();
  const updateConfig = useUpdateVehicleConfig();
  const { toast } = useToast();

  const handleVehicleConfigSubmit = async (config: InsertVehicleConfig) => {
    try {
      await updateConfig.mutateAsync(config);
      toast({
        title: "Sucesso",
        description: "Configurações salvas com sucesso!",
      });
    } catch (error) {
      toast({
        title: "Erro",
        description: "Erro ao salvar configurações",
        variant: "destructive",
      });
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-6 p-6">
        <h1 className="text-3xl font-bold text-foreground">Configurações</h1>
        <div>Carregando...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6 p-6" data-testid="settings-page">
      <h1 className="text-3xl font-bold text-foreground">Configurações</h1>
      
      <VehicleConfigForm
        onSubmit={handleVehicleConfigSubmit}
        defaultValues={vehicleConfig ? {
          fuelPricePerLiter: parseFloat(vehicleConfig.fuelPricePerLiter),
          kmPerLiter: parseFloat(vehicleConfig.kmPerLiter),
          earningsPerKmMin: parseFloat(vehicleConfig.earningsPerKmMin),
          earningsPerKmMax: parseFloat(vehicleConfig.earningsPerKmMax),
          earningsPerKmAverage: parseFloat(vehicleConfig.earningsPerKmAverage),
          earningsPerHourMin: parseFloat(vehicleConfig.earningsPerHourMin),
          earningsPerHourMax: parseFloat(vehicleConfig.earningsPerHourMax),
          earningsPerHourAverage: parseFloat(vehicleConfig.earningsPerHourAverage),
        } : undefined}
      />
    </div>
  );
}