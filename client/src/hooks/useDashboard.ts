import { useQuery } from "@tanstack/react-query";
import { fetchJson } from "@/lib/api";

interface DashboardStats {
  dailyTarget: number;
  todayEarnings: number;
  todayExpenses: number;
  hoursWorked: number;
  kmDriven: number;
  fixedDebtsProgress: number;
  serasaDebtsProgress: number;
  goalsProgress: number;
  monthlyProgress: number;
}

export function useDashboard() {
  return useQuery({
    queryKey: ['/api/dashboard'],
    queryFn: () => fetchJson<DashboardStats>('/api/dashboard'),
    refetchInterval: 60000, // Refresh every minute
  });
}