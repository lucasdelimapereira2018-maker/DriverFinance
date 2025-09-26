import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Settings, Save } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import type { VehicleConfig } from "@shared/finance-schema";

interface VehicleConfigFormProps {
  onSubmit: (config: VehicleConfig) => void;
  defaultValues?: VehicleConfig;
}

export default function VehicleConfigForm({ onSubmit, defaultValues }: VehicleConfigFormProps) {
  const [fuelPricePerLiter, setFuelPricePerLiter] = useState(defaultValues?.fuelPricePerLiter || 5.50);
  const [kmPerLiter, setKmPerLiter] = useState(defaultValues?.kmPerLiter || 12);
  const [earningsPerKm, setEarningsPerKm] = useState(defaultValues?.earningsPerKm || {
    min: 1.50,
    max: 3.00,
    average: 2.25
  });
  const [earningsPerHour, setEarningsPerHour] = useState(defaultValues?.earningsPerHour || {
    min: 25,
    max: 45,
    average: 35
  });
  
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (fuelPricePerLiter <= 0 || kmPerLiter <= 0) {
      toast({
        title: "Erro",
        description: "Todos os valores devem ser maiores que zero",
        variant: "destructive",
      });
      return;
    }

    onSubmit({
      fuelPricePerLiter,
      kmPerLiter,
      earningsPerKm,
      earningsPerHour,
    });

    toast({
      title: "Sucesso",
      description: "Configurações do veículo salvas com sucesso!",
    });
  };

  return (
    <Card className="hover-elevate" data-testid="form-vehicle-config">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Settings className="w-5 h-5 text-chart-3" />
          Configurações do Veículo
        </CardTitle>
      </CardHeader>
      
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="fuelPrice">Preço do Combustível (R$/L)</Label>
              <Input
                id="fuelPrice"
                type="number"
                step="0.01"
                min="0"
                value={fuelPricePerLiter}
                onChange={(e) => setFuelPricePerLiter(parseFloat(e.target.value) || 0)}
                data-testid="input-fuel-price"
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="kmPerLiter">Consumo (Km/L)</Label>
              <Input
                id="kmPerLiter"
                type="number"
                step="0.1"
                min="0"
                value={kmPerLiter}
                onChange={(e) => setKmPerLiter(parseFloat(e.target.value) || 0)}
                data-testid="input-km-per-liter"
                required
              />
            </div>
          </div>
          
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Ganhos por Km (R$)</h3>
            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="kmMin">Mínimo</Label>
                <Input
                  id="kmMin"
                  type="number"
                  step="0.01"
                  min="0"
                  value={earningsPerKm.min}
                  onChange={(e) => setEarningsPerKm(prev => ({
                    ...prev,
                    min: parseFloat(e.target.value) || 0
                  }))}
                  data-testid="input-km-min"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="kmAvg">Média</Label>
                <Input
                  id="kmAvg"
                  type="number"
                  step="0.01"
                  min="0"
                  value={earningsPerKm.average}
                  onChange={(e) => setEarningsPerKm(prev => ({
                    ...prev,
                    average: parseFloat(e.target.value) || 0
                  }))}
                  data-testid="input-km-avg"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="kmMax">Máximo</Label>
                <Input
                  id="kmMax"
                  type="number"
                  step="0.01"
                  min="0"
                  value={earningsPerKm.max}
                  onChange={(e) => setEarningsPerKm(prev => ({
                    ...prev,
                    max: parseFloat(e.target.value) || 0
                  }))}
                  data-testid="input-km-max"
                />
              </div>
            </div>
          </div>
          
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Ganhos por Hora (R$)</h3>
            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="hourMin">Mínimo</Label>
                <Input
                  id="hourMin"
                  type="number"
                  step="0.01"
                  min="0"
                  value={earningsPerHour.min}
                  onChange={(e) => setEarningsPerHour(prev => ({
                    ...prev,
                    min: parseFloat(e.target.value) || 0
                  }))}
                  data-testid="input-hour-min"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="hourAvg">Média</Label>
                <Input
                  id="hourAvg"
                  type="number"
                  step="0.01"
                  min="0"
                  value={earningsPerHour.average}
                  onChange={(e) => setEarningsPerHour(prev => ({
                    ...prev,
                    average: parseFloat(e.target.value) || 0
                  }))}
                  data-testid="input-hour-avg"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="hourMax">Máximo</Label>
                <Input
                  id="hourMax"
                  type="number"
                  step="0.01"
                  min="0"
                  value={earningsPerHour.max}
                  onChange={(e) => setEarningsPerHour(prev => ({
                    ...prev,
                    max: parseFloat(e.target.value) || 0
                  }))}
                  data-testid="input-hour-max"
                />
              </div>
            </div>
          </div>
          
          <Button 
            type="submit" 
            className="w-full" 
            data-testid="button-submit-vehicle-config"
          >
            <Save className="w-4 h-4 mr-2" />
            Salvar Configurações
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}