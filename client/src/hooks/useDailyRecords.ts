import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchJson, postJson } from "@/lib/api";
import type { DailyRecord, InsertDailyRecord } from "@shared/schema";

export function useDailyRecords() {
  return useQuery({
    queryKey: ['/api/daily-records'],
    queryFn: () => fetchJson<DailyRecord[]>('/api/daily-records'),
  });
}

export function useCreateDailyRecord() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (data: InsertDailyRecord) => 
      postJson<DailyRecord>('/api/daily-records', data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/daily-records'] });
      queryClient.invalidateQueries({ queryKey: ['/api/dashboard'] });
    },
  });
}