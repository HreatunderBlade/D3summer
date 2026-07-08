<template>
  <div ref="chartRef" class="chart-box"></div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch, nextTick } from 'vue'
import { initChart, destroyChart, debounce } from '@/utils/echarts'
import type { HostRankData } from '@/types/dashboard'

const props = defineProps<{ data: HostRankData }>()
const chartRef = ref<HTMLElement>()
let instance: any = null

function render() {
  if (!instance || !props.data) return
  instance.setOption({
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
    grid: { left: 3, right: 18, bottom: 3, top: 8, containLabel: true },
    xAxis: { type: 'value', axisLabel: { color: 'rgba(255,255,255,.5)', fontSize: 10 }, splitLine: { lineStyle: { color: 'rgba(255,255,255,.1)', type: 'dashed' } } },
    yAxis: { type: 'category', data: props.data.hosts, axisLabel: { color: 'rgba(255,255,255,.7)', fontSize: 10 } },
    series: [{ type: 'bar', data: props.data.values, barWidth: '50%', itemStyle: { borderRadius: [0, 6, 6, 0], color: { type: 'linear', x: 0, y: 0, x2: 1, y2: 0, colorStops: [{ offset: 0, color: '#00ffff' }, { offset: 1, color: '#00ff88' }] } }, label: { show: true, position: 'right', color: 'rgba(255,255,255,.6)', fontSize: 10, formatter: (p: any) => p.value + '%' } }],
  })
}

onMounted(async () => {
  await nextTick()
  if (chartRef.value) { instance = initChart(chartRef.value); render() }
  const onResize = debounce(() => { if (instance) instance.resize() }, 200)
  window.addEventListener('resize', onResize)
})

watch(() => props.data, () => render(), { deep: true })
onUnmounted(() => { if (instance) destroyChart(instance) })
</script>

<style scoped>
.chart-box { width: 100%; height: 100%; min-height: 0 }
</style>
