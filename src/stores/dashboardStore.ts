import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { DashboardData } from '@/types/dashboard'
import { getDashboardData } from '@/services/dashboardService'

export const useDashboardStore = defineStore('dashboard', () => {
  const data = ref<DashboardData | null>(null)
  const loading = ref(true)
  const error = ref<string | null>(null)

  async function loadDashboardData() {
    loading.value = true
    error.value = null
    try {
      data.value = await getDashboardData()
    } catch (e: any) {
      error.value = e.message || 'Failed to load data'
      console.error('Dashboard load error:', e)
    } finally {
      loading.value = false
    }
  }

  async function refresh() {
    await loadDashboardData()
  }

  return { data, loading, error, loadDashboardData, refresh }
})
