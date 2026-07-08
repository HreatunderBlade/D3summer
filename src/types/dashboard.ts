export interface SummaryMetric {
  id: string
  name: string
  value: number
  unit: string
  change: number
  changeType: 'up' | 'down' | 'stable'
}

export interface CpuTrendData {
  labels: string[]
  avgData: number[]
  maxData: number[]
}

export interface HostRankData {
  hosts: string[]
  values: number[]
}

export interface PieItem {
  name: string
  value: number
}

export interface TopologyNode {
  name: string
  cat: string
  x: number
  y: number
}

export interface TopologyLink {
  source: string
  target: string
  value: number
}

export interface TopologyData {
  nodes: TopologyNode[]
  links: TopologyLink[]
}

export interface HostTableItem {
  id: string
  name: string
  owner: string
  model: string
  loc1: string
  loc2: string
  cpu: number
  mem: number
  load1: number
  netIn: number
}

export interface AlertItem {
  id: number
  type: 'info' | 'warning' | 'error' | 'success'
  title: string
  message: string
  time: string
}

export interface DashboardMeta {
  totalHosts: number
  totalDays: number
  totalRows: number
  dateRange: string
  dataSources: Record<string, number>
}

export interface DashboardData {
  summary: SummaryMetric[]
  cpuTrend: CpuTrendData
  hostRank: HostRankData
  tagPie: PieItem[]
  topology: TopologyData
  hostTable: HostTableItem[]
  alerts: AlertItem[]
  meta: DashboardMeta
}
