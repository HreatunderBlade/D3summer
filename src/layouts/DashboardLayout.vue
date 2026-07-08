<template>
  <div class="dashboard">
    <!-- Header -->
    <header class="header">
      <div class="header-left">
        <div class="logo-icon">
          <svg width="38" height="38" viewBox="0 0 38 38"><defs><linearGradient id="lg" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#00ffff"/><stop offset="100%" stop-color="#0066ff"/></linearGradient></defs><rect x="4" y="10" width="6" height="18" rx="1" fill="url(#lg)" opacity=".9"/><rect x="13" y="6" width="6" height="22" rx="1" fill="url(#lg)" opacity=".75"/><rect x="22" y="2" width="6" height="26" rx="1" fill="url(#lg)" opacity=".9"/><rect x="4" y="30" width="24" height="2" rx="1" fill="url(#lg)" opacity=".4"/></svg>
        </div>
        <div>
          <div class="title">TSAR 数据中心监控大屏</div>
          <div class="subtitle">{{ store.data?.meta.dateRange }}  ·  {{ store.data?.meta.totalHosts }}台主机在线</div>
        </div>
      </div>
      <div class="header-right">
        <div class="status-badge"><span class="dot"></span>系统正常</div>
        <Clock />
      </div>
    </header>

    <!-- KPI Row -->
    <section class="kpi-row">
      <MetricCard v-for="(item,i) in store.data?.summary" :key="item.id" :data="item" :color="kpiColors[i]" :icon="kpiIcons[i]" />
    </section>

    <!-- Main 3-column -->
    <section class="main-grid">
      <div class="left">
        <div class="panel"><div class="panel-title"><span class="title-text">📈 CPU使用率趋势</span><span class="panel-sub">日均 + 峰值</span></div><CpuTrend v-if="store.data" :data="store.data.cpuTrend" /></div>
        <div class="panel"><div class="panel-title"><span class="title-text">🏆 主机CPU排行</span><span class="panel-sub">TOP10</span></div><HostRankBar v-if="store.data" :data="store.data.hostRank" /></div>
      </div>
      <div class="panel center-panel"><div class="panel-title"><span class="title-text">🌐 数据中心态势拓扑</span><span class="panel-sub">机房-主机关系</span></div><CenterTopology v-if="store.data" :data="store.data.topology" /></div>
      <div class="right">
        <div class="panel"><div class="panel-title"><span class="title-text">📊 指标分类分布</span><span class="panel-sub">按tag分类</span></div><MetricPie v-if="store.data" :data="store.data.tagPie" /></div>
        <div class="panel host-panel"><div class="panel-title"><span class="title-text">🖥 主机明细</span><span class="panel-sub">{{ store.data?.meta.totalHosts }}台</span></div><div class="scroll-box"><table class="host-tbl"><thead><tr><th>主机</th><th>CPU</th><th>内存</th><th>Load</th><th>机房</th><th>负责人</th></tr></thead><tbody><tr v-for="h in store.data?.hostTable" :key="h.id"><td class="td-host">{{ h.id }}</td><td :class="'td-cpu '+(h.cpu>80?'danger':h.cpu>50?'warn':'ok')"><span class="cpu-bar" :class="h.cpu>80?'danger':h.cpu>50?'warn':'ok'" :style="{width:Math.max(h.cpu*.8,8)+'px'}"></span>{{ h.cpu }}%</td><td class="td-mem">{{ h.mem }}<small>GB</small></td><td class="td-load">{{ h.load1 }}</td><td class="td-loc">{{ h.loc1 }}</td><td class="td-owner">{{ h.owner }}</td></tr></tbody></table></div></div>
      </div>
    </section>

    <!-- Bottom Alerts -->
    <section class="bottom">
      <RealTimeAlert v-if="store.data" :alerts="store.data.alerts" />
    </section>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useDashboardStore } from '@/stores/dashboardStore'
import Clock from '@/components/Clock.vue'
import MetricCard from '@/components/MetricCard.vue'
import RealTimeAlert from '@/components/RealTimeAlert.vue'
import CpuTrend from '@/charts/CpuTrend.vue'
import HostRankBar from '@/charts/HostRankBar.vue'
import CenterTopology from '@/charts/CenterTopology.vue'
import MetricPie from '@/charts/MetricPie.vue'

const store = useDashboardStore()
const kpiColors = ['#00e5ff', '#00e676', '#ffd740', '#b388ff']
const kpiIcons =  ['🖥️', '📅', '📊', '💾']

onMounted(() => store.loadDashboardData())
</script>

<style scoped>
.dashboard{width:100%;height:100%;display:flex;flex-direction:column;padding:10px 12px;position:relative;z-index:1;gap:10px}
/* Header */
.header{display:flex;justify-content:space-between;align-items:center;padding:12px 22px;background:linear-gradient(135deg,rgba(0,0,0,.5) 0%,rgba(0,20,40,.5) 100%);border:1px solid rgba(0,229,255,.15);border-radius:14px;flex-shrink:0;backdrop-filter:blur(20px);position:relative;overflow:hidden}
.header::after{content:'';position:absolute;bottom:0;left:10%;right:10%;height:1px;background:linear-gradient(90deg,transparent,rgba(0,229,255,.4),transparent)}
.header-left{display:flex;align-items:center;gap:14px}
.logo-icon{flex-shrink:0}
.title{font-size:24px;font-weight:700;letter-spacing:2px;background:linear-gradient(90deg,#00e5ff,#00b0ff,#00e5ff);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-size:200% 100%;animation:shimmer 3s linear infinite}
@keyframes shimmer{0%{background-position:200% 0}100%{background-position:-200% 0}}
.subtitle{font-size:12px;color:rgba(255,255,255,.45);margin-top:3px;letter-spacing:1px}
.header-right{display:flex;align-items:center;gap:22px}
.status-badge{display:flex;align-items:center;gap:8px;padding:6px 14px;background:rgba(0,230,118,.1);border:1px solid rgba(0,230,118,.25);border-radius:20px;font-size:12px;color:#00e676}
.dot{width:8px;height:8px;background:#00e676;border-radius:50%;animation:blink 2s ease-in-out infinite;box-shadow:0 0 8px #00e676}
@keyframes blink{0%,100%{opacity:1}50%{opacity:.3}}
/* KPI */
.kpi-row{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;flex-shrink:0}
/* Main Grid */
.main-grid{flex:1;display:grid;grid-template-columns:1fr 1.1fr 1fr;gap:10px;min-height:0}
.left,.right{display:flex;flex-direction:column;gap:10px}
.left>*,.right>*{flex:1;min-height:0}
.center-panel{display:flex;flex-direction:column}
/* Panel */
.panel{background:linear-gradient(135deg,rgba(0,0,0,.4) 0%,rgba(5,10,30,.4) 100%);border:1px solid rgba(255,255,255,.08);border-radius:14px;padding:12px 14px;display:flex;flex-direction:column;min-height:0;backdrop-filter:blur(10px);position:relative;transition:border-color .3s}
.panel:hover{border-color:rgba(0,229,255,.15)}
.panel-title{font-size:14px;font-weight:600;color:#fff;margin-bottom:6px;display:flex;justify-content:space-between;align-items:center;flex-shrink:0}
.title-text{display:flex;align-items:center;gap:6px}
.panel-sub{font-size:10px;color:rgba(255,255,255,.35);padding:2px 8px;background:rgba(255,255,255,.03);border-radius:10px}
.bottom{height:105px;flex-shrink:0}
.scroll-box{flex:1;overflow-y:auto;min-height:0}
/* Host Table */
.host-tbl{width:100%;border-collapse:collapse;font-size:10.5px}
.host-tbl th{color:rgba(255,255,255,.35);padding:6px 5px;text-align:left;border-bottom:1px solid rgba(255,255,255,.06);font-weight:500;font-size:10px;text-transform:uppercase;letter-spacing:.5px}
.host-tbl td{padding:5px;border-bottom:1px solid rgba(255,255,255,.03)}
.host-tbl tr{transition:all .2s}
.host-tbl tr:hover{background:rgba(0,229,255,.03);transform:translateX(2px)}
.td-host{color:rgba(255,255,255,.75);font-weight:500}
.td-cpu{display:flex;align-items:center;gap:6px}
.cpu-bar{display:inline-block;height:8px;border-radius:4px;transition:width .6s ease;min-width:8px}
.cpu-bar.ok{background:linear-gradient(90deg,#00e676,#00e5ff);box-shadow:0 0 6px rgba(0,230,118,.3)}
.cpu-bar.warn{background:linear-gradient(90deg,#ffd740,#ff9100);box-shadow:0 0 6px rgba(255,215,64,.3)}
.cpu-bar.danger{background:linear-gradient(90deg,#ff5252,#ff1744);box-shadow:0 0 6px rgba(255,23,68,.4);animation:pulse-bar 1.5s ease-in-out infinite}
@keyframes pulse-bar{0%,100%{opacity:1}50%{opacity:.6}}
.td-cpu.ok{color:#00e676;font-weight:600}
.td-cpu.warn{color:#ffd740;font-weight:600}
.td-cpu.danger{color:#ff5252;font-weight:600}
.td-mem{color:rgba(255,255,255,.55)}
.td-mem small{color:rgba(255,255,255,.25);margin-left:1px}
.td-load{color:rgba(255,255,255,.45);font-family:'Courier New',monospace}
.td-loc,.td-owner{color:rgba(255,255,255,.35);font-size:10px}
</style>
