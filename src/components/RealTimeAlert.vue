<template>
  <div class="alert-wrap">
    <div class="alert-hdr">
      <div class="header-left">
        <span class="pulse-dot"></span>
        <span class="ttl">实时告警</span>
      </div>
      <div class="header-right">
        <span class="badge error">{{ errorCount }} 严重</span>
        <span class="badge warn">{{ warnCount }} 警告</span>
        <span class="badge ok">{{ okCount }} 正常</span>
      </div>
    </div>
    <div class="alert-list">
      <div
        v-for="(item, i) in alerts"
        :key="item.id"
        class="alert-item"
        :class="[styleMap[item.type].cls, { active: currentIdx === i }]"
        :style="{ borderLeftColor: styleMap[item.type].border }"
      >
        <div class="alert-time-box">{{ item.time.slice(-5) }}</div>
        <div class="alert-body">
          <span class="atitle">{{ item.title }}</span>
          <span class="amsg">{{ item.message }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import type { AlertItem } from '@/types/dashboard'

const props = defineProps<{ alerts: AlertItem[] }>()

const currentIdx = ref(0)
let timer: ReturnType<typeof setInterval>

const styleMap: Record<string, { cls: string; border: string }> = {
  error: { cls: 'level-error', border: '#ff5252' },
  warning: { cls: 'level-warning', border: '#ffd740' },
  info: { cls: 'level-info', border: '#40c4ff' },
  success: { cls: 'level-success', border: '#00e676' },
}

const errorCount = computed(() => props.alerts.filter(a => a.type === 'error').length)
const warnCount = computed(() => props.alerts.filter(a => a.type === 'warning').length)
const okCount = computed(() => props.alerts.filter(a => a.type === 'success' || a.type === 'info').length)

onMounted(() => {
  if (props.alerts.length > 1) {
    timer = setInterval(() => { currentIdx.value = (currentIdx.value + 1) % props.alerts.length }, 3500)
  }
})

onUnmounted(() => clearInterval(timer))
</script>

<style scoped>
.alert-wrap{background:linear-gradient(135deg,rgba(0,0,0,.45) 0%,rgba(5,10,30,.45) 100%);border:1px solid rgba(255,255,255,.08);border-radius:14px;padding:12px 16px;height:100%;display:flex;flex-direction:column;backdrop-filter:blur(10px)}
.alert-hdr{display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;padding-bottom:8px;border-bottom:1px solid rgba(255,255,255,.06)}
.header-left{display:flex;align-items:center;gap:10px}
.pulse-dot{width:8px;height:8px;background:#ff5252;border-radius:50%;animation:pulse-dot 1.5s ease-in-out infinite;box-shadow:0 0 8px #ff5252}
@keyframes pulse-dot{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.4;transform:scale(1.5)}}
.ttl{font-size:13px;font-weight:600}
.header-right{display:flex;gap:6px}
.badge{padding:3px 8px;border-radius:10px;font-size:10px;font-weight:600}
.badge.error{background:rgba(255,82,82,.12);color:#ff5252}
.badge.warn{background:rgba(255,215,64,.12);color:#ffd740}
.badge.ok{background:rgba(0,230,118,.12);color:#00e676}
.alert-list{flex:1;overflow:hidden;display:flex;flex-direction:column;gap:5px}
.alert-item{display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:8px;border-left:3px solid;transition:all .4s;background:rgba(255,255,255,.015)}
.alert-item.level-error{background:rgba(255,82,82,.06)}
.alert-item.level-warning{background:rgba(255,215,64,.06)}
.alert-item.level-info{background:rgba(64,196,255,.05)}
.alert-item.level-success{background:rgba(0,230,118,.05)}
.alert-item:not(.active){opacity:.35;transform:translateX(-4px)}
.alert-item.active{opacity:1;transform:none;background:rgba(255,255,255,.03)}
.alert-time-box{padding:3px 7px;background:rgba(255,255,255,.04);border-radius:5px;font-size:10px;font-family:'Courier New',monospace;color:rgba(255,255,255,.4);flex-shrink:0;min-width:40px;text-align:center}
.alert-body{flex:1;min-width:0}
.atitle{font-size:11.5px;font-weight:600;display:block;margin-bottom:2px}
.amsg{font-size:10px;color:rgba(255,255,255,.45);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;display:block}
</style>
