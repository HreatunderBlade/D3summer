<template>
  <div class="kpi-card" :style="{ '--accent': color }">
    <div class="card-glow"></div>
    <div class="card-bg"></div>
    <div class="card-content">
      <div class="card-icon">{{ icon }}</div>
      <div class="hdr">
        <span class="name">{{ data.name }}</span>
        <span v-if="changeText" class="chg" :class="'chg-' + data.changeType">{{ changeText }}</span>
      </div>
      <div class="val" :style="{ color: color }">
        <span class="num">{{ data.value }}</span>
        <span class="unit">{{ data.unit }}</span>
      </div>
      <div class="progress track">
        <div class="progress fill" :style="{ width: progressWidth, background: color }"></div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { SummaryMetric } from '@/types/dashboard'

const props = defineProps<{ data: SummaryMetric; color: string; icon: string }>()

const changeText = computed(() => {
  if (props.data.changeType === 'stable' || props.data.change === 0) return ''
  return (props.data.change > 0 ? '▲' : '▼') + ' ' + Math.abs(props.data.change)
})

const progressWidth = computed(() => {
  if (props.data.name.includes('CPU')) return Math.min(props.data.value, 100) + '%'
  return '100%'
})
</script>

<style scoped>
.kpi-card{position:relative;border-radius:16px;padding:18px;overflow:hidden;cursor:default;transition:transform .3s,box-shadow .3s}
.kpi-card:hover{transform:translateY(-2px);box-shadow:0 8px 25px rgba(0,0,0,.3)}
.card-bg{position:absolute;inset:1px;border-radius:15px;background:linear-gradient(135deg,rgba(255,255,255,.04) 0%,rgba(255,255,255,.01) 100%);z-index:1;border:1px solid rgba(255,255,255,.06)}
.card-glow{position:absolute;inset:-1px;border-radius:16px;background:var(--accent);opacity:.08;z-index:0;filter:blur(15px)}
.card-content{position:relative;z-index:2}
.card-icon{font-size:22px;margin-bottom:8px;opacity:.8}
.hdr{display:flex;justify-content:space-between;align-items:center;margin-bottom:6px}
.name{font-size:12px;color:rgba(255,255,255,.55);letter-spacing:.5px}
.chg{font-size:11px;font-weight:700;padding:2px 6px;border-radius:6px}
.chg-up{color:#00e676;background:rgba(0,230,118,.1)}
.chg-down{color:#ff5252;background:rgba(255,82,82,.1)}
.val{display:flex;align-items:baseline;gap:5px;margin-bottom:12px}
.num{font-size:30px;font-weight:800;font-family:'Courier New',monospace;letter-spacing:-1px}
.unit{font-size:13px;color:rgba(255,255,255,.35);font-weight:500}
.track{height:3px;background:rgba(255,255,255,.06);border-radius:2px;overflow:hidden}
.fill{height:100%;border-radius:2px;transition:width 1s ease;box-shadow:0 0 8px var(--accent)}
</style>
