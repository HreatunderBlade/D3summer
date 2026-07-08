<template>
  <div class="clock">
    <div class="time-row">
      <span class="time-seg">{{ timeStr.slice(0,2) }}</span>
      <span class="time-colon">:</span>
      <span class="time-seg">{{ timeStr.slice(3,5) }}</span>
      <span class="time-colon">{{ colon }}</span>
      <span class="time-seg sec">{{ timeStr.slice(6,8) }}</span>
    </div>
    <div class="date">{{ dateStr }}</div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const timeStr = ref('00:00:00')
const dateStr = ref('')
const colon = ref(':')
let timer: ReturnType<typeof setInterval>

function update() {
  const d = new Date()
  timeStr.value = [String(d.getHours()).padStart(2,'0'), String(d.getMinutes()).padStart(2,'0'), String(d.getSeconds()).padStart(2,'0')].join(':')
  dateStr.value = d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')+' '+['周日','周一','周二','周三','周四','周五','周六'][d.getDay()]
  colon.value = d.getSeconds() % 2 === 0 ? ':' : ' '
}

onMounted(() => { update(); timer = setInterval(update, 1000) })
onUnmounted(() => clearInterval(timer))
</script>

<style scoped>
.clock{display:flex;flex-direction:column;align-items:flex-end;gap:4px}
.time-row{display:flex;align-items:center;gap:3px}
.time-seg{padding:4px 7px;background:rgba(0,229,255,.08);border:1px solid rgba(0,229,255,.2);border-radius:6px;font-family:'Courier New',monospace;font-size:22px;font-weight:bold;color:#00e5ff;min-width:48px;text-align:center;text-shadow:0 0 12px rgba(0,229,255,.4)}
.time-seg.sec{font-size:16px;color:rgba(0,229,255,.6);min-width:40px;margin-left:0}
.time-colon{font-size:18px;font-weight:bold;color:rgba(0,229,255,.4);width:8px;text-align:center}
.date{font-size:11px;color:rgba(255,255,255,.4);letter-spacing:.5px}
</style>
