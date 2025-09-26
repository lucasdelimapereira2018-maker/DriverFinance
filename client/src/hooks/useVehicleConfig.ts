import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchJson, postJson } from "@/lib/api";
import type { VehicleConfig, InsertVehicleConfig } from "@shared/schema";

export function useVehicleConfig() {
  return useQuery({
    queryKey: ['/api/vehicle-config'],
    queryFn: () => fetchJson<VehicleConfig>('/api/vehicle-config'),
  });
}

export function useUpdateVehicleConfig() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (data: InsertVehicleConfig) => 
      postJson<VehicleConfig>('/api/vehicle-config', data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/vehicle-config'] });
      queryClient.invalidateQueries({ queryKey: ['/api/dashboard'] });
    },
  });
}