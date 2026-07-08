import type { DashboardData } from '@/types/dashboard'
import { mockDashboardData } from '@/mocks/chartData'

export async function getDashboardData(): Promise<DashboardData> {
  // Simulate async loading
  return new Promise((resolve) => {
    setTimeout(() => resolve(mockDashboardData), 300)
  })
}
