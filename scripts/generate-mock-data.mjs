import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const DATA_DIR = path.resolve(__dirname, '../../')

function parseTsv(filename) {
  const raw = fs.readFileSync(path.join(DATA_DIR, filename), 'utf-8')
  const lines = raw.trim().split('\n')
  const hdr = lines[0].split('\t')
  return lines.slice(1).map(l => {
    const p = l.split('\t')
    const o = {}
    hdr.forEach((h, i) => (o[h.trim()] = (p[i] || '').trim()))
    return o
  })
}

console.log('Reading data files...')
const hostDetail = parseTsv('host_detail.dat')
const modDetail = parseTsv('mod_detail.dat')
const prefTsar = parseTsv('pref_tsar.dat')
const diskTsar = parseTsv('disk_tsar.dat')

console.log(`host_detail: ${hostDetail.length} | mod_detail: ${modDetail.length} | pref_tsar: ${prefTsar.length} | disk_tsar: ${diskTsar.length}`)

function tsToDay(ms) {
  const d = new Date(parseInt(ms))
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0')
}

// All days
const daySet = new Set()
prefTsar.forEach(r => daySet.add(tsToDay(r.ts)))
diskTsar.forEach(r => daySet.add(tsToDay(r.ts)))
const allDays = [...daySet].sort()

// CPU by day
const cpuByDay = {}
prefTsar.forEach(r => {
  if (r.mod !== 'cpu_usage') return
  const d = tsToDay(r.ts)
  if (!cpuByDay[d]) cpuByDay[d] = { s: 0, c: 0, mx: -Infinity }
  const v = parseFloat(r.value)
  cpuByDay[d].s += v; cpuByDay[d].c++; cpuByDay[d].mx = Math.max(cpuByDay[d].mx, v)
})
const cpuDays = Object.keys(cpuByDay).sort()
const cpuAvg = cpuDays.map(d => +(cpuByDay[d].s / cpuByDay[d].c).toFixed(1))
const cpuMax = cpuDays.map(d => +cpuByDay[d].mx.toFixed(1))

// Host CPU rank
const hostCpu = {}
prefTsar.forEach(r => {
  if (r.mod !== 'cpu_usage') return
  if (!hostCpu[r.hostid]) hostCpu[r.hostid] = { s: 0, c: 0, mx: 0 }
  const v = parseFloat(r.value)
  hostCpu[r.hostid].s += v; hostCpu[r.hostid].c++; hostCpu[r.hostid].mx = Math.max(hostCpu[r.hostid].mx, v)
})
const hostRank = Object.entries(hostCpu)
  .map(([id, v]) => ({ id, avg: v.c ? +(v.s / v.c).toFixed(1) : 0, max: +(v.mx || 0).toFixed(1) }))
  .sort((a, b) => b.avg - a.avg)

// Host detail map
const hostMap = {}
hostDetail.forEach(h => (hostMap[h.hostid] = h))

// Latest snapshot per host
const latestTs = {}
prefTsar.forEach(r => { const t = parseInt(r.ts); if (!latestTs[r.hostid] || t > latestTs[r.hostid]) latestTs[r.hostid] = t })
const snap = {}
prefTsar.forEach(r => {
  if (parseInt(r.ts) !== latestTs[r.hostid]) return
  if (!snap[r.hostid]) snap[r.hostid] = {}
  snap[r.hostid][r.mod] = parseFloat(r.value)
})

// Tag distribution
const tagCount = {}
modDetail.forEach(m => { if (!tagCount[m.tag]) tagCount[m.tag] = 0; tagCount[m.tag]++ })
const pieData = Object.entries(tagCount).map(([name, value]) => ({ name, value }))

// Full host table
const fullHostTable = hostDetail.map(h => {
  const c = hostCpu[h.hostid]
  const s = snap[h.hostid] || {}
  const avgCpu = (c && c.c) ? +((c.s / c.c).toFixed(1)) : 0
  const mem = s.mem_used ? Math.round(s.mem_used / 1024) : 0
  const load1 = s.load1 != null ? +(+s.load1).toFixed(2) : 0
  const ni = s.net_in != null ? +(+s.net_in).toFixed(1) : 0
  return { id: h.hostid, name: h.hostname, owner: h.owner, model: h.model, loc1: h.location1, loc2: h.location2, cpu: avgCpu, mem, load1, netIn: ni }
}).sort((a, b) => b.cpu - a.cpu)

// Alerts
const alerts = hostRank.slice(0, 8).map((h, i) => {
  const s = snap[h.id] || {}
  const m = s.mem_used || 0
  const lvl = h.avg > 75 ? 'error' : h.avg > 55 ? 'warning' : h.avg > 35 ? 'info' : 'success'
  const hi = hostMap[h.id] || {}
  return {
    id: i + 1, type: lvl,
    title: `${h.id} ${hi.hostname || ''}`,
    message: `CPU ${h.avg}% | 内存 ${Math.round(m / 1024)}GB | ${hi.location1 || ''} ${hi.owner || ''}`,
    time: `2026-07-0${i + 1} ${String(8 + i).padStart(2, '0')}:00:00`,
  }
})

// Topology
const locs = ['A机房', 'B机房', 'C机房', 'D机房', 'E机房']
const topoNodes = [
  { name: 'TSAR监控中心', cat: '核心', x: 50, y: 50 },
  ...locs.map((l, i) => {
    const ang = (i * 72 - 90) * Math.PI / 180
    return { name: l, cat: '区域', x: 50 + 35 * Math.cos(ang), y: 50 + 35 * Math.sin(ang) }
  }),
]
const topoLinks = locs.map(l => ({ source: 'TSAR监控中心', target: l, value: 100 + Math.floor(Math.random() * 300) }))

// Summary KPI
const totalCpu = cpuAvg.length ? +(cpuAvg.reduce((a, b) => a + b, 0) / cpuAvg.length).toFixed(1) : 0
const totalRows = prefTsar.length + diskTsar.length

const output = `// Auto-generated from .dat files - DO NOT EDIT
import type { DashboardData } from '@/types/dashboard'

export const mockDashboardData: DashboardData = {
  summary: [
    { id: 'kpi1', name: '在线主机', value: ${hostDetail.length}, unit: '台', change: 0, changeType: 'stable' as const },
    { id: 'kpi2', name: '监控天数', value: ${allDays.length}, unit: '天', change: 0, changeType: 'stable' as const },
    { id: 'kpi3', name: '平均CPU使用率', value: ${totalCpu}, unit: '%', change: ${+(cpuAvg[cpuAvg.length-1] - cpuAvg[0]).toFixed(1)}, changeType: ${cpuAvg[cpuAvg.length-1] >= cpuAvg[0] ? "'up'" : "'down'"} as const },
    { id: 'kpi4', name: '数据总量', value: ${+((totalRows)/10000).toFixed(1)}, unit: '万条', change: 0, changeType: 'stable' as const },
  ],
  cpuTrend: {
    labels: ${JSON.stringify(cpuDays)},
    avgData: ${JSON.stringify(cpuAvg)},
    maxData: ${JSON.stringify(cpuMax)},
  },
  hostRank: {
    hosts: ${JSON.stringify(hostRank.slice(0, 10).map(h => h.id))},
    values: ${JSON.stringify(hostRank.slice(0, 10).map(h => h.avg))},
  },
  tagPie: ${JSON.stringify(pieData)},
  topology: {
    nodes: ${JSON.stringify(topoNodes)},
    links: ${JSON.stringify(topoLinks)},
  },
  hostTable: ${JSON.stringify(fullHostTable)},
  alerts: ${JSON.stringify(alerts)},
  meta: {
    totalHosts: ${hostDetail.length},
    totalDays: ${allDays.length},
    totalRows: ${totalRows},
    dateRange: '${allDays[0]} ~ ${allDays[allDays.length - 1]}',
    dataSources: { host_detail: ${hostDetail.length}, mod_detail: ${modDetail.length}, pref_tsar: ${prefTsar.length}, disk_tsar: ${diskTsar.length} },
  },
}
`

fs.writeFileSync(path.resolve(__dirname, '../src/mocks/chartData.ts'), output, 'utf-8')
console.log('Generated src/mocks/chartData.ts (' + (output.length / 1024).toFixed(0) + ' KB)')
