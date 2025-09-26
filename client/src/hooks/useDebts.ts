import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchJson, postJson, putJson, deleteJson } from "@/lib/api";
import type { Debt, InsertDebt } from "@shared/schema";

export function useDebts() {
  return useQuery({
    queryKey: ['/api/debts'],
    queryFn: () => fetchJson<Debt[]>('/api/debts'),
  });
}

export function useCreateDebt() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (data: InsertDebt) => postJson<Debt>('/api/debts', data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/debts'] });
      queryClient.invalidateQueries({ queryKey: ['/api/dashboard'] });
    },
  });
}

export function useUpdateDebt() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<InsertDebt> }) =>
      putJson<Debt>(`/api/debts/${id}`, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/debts'] });
      queryClient.invalidateQueries({ queryKey: ['/api/dashboard'] });
    },
  });
}

export function useDeleteDebt() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (id: string) => deleteJson(`/api/debts/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/debts'] });
      queryClient.invalidateQueries({ queryKey: ['/api/dashboard'] });
    },
  });
}