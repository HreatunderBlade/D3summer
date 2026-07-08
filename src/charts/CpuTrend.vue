<template>
  <div ref="chartRef" class="chart-box"></div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch, nextTick } from 'vue'
import { initChart, destroyChart, resizeAllCharts, debounce } from '@/utils/echarts'
import type { CpuTrendData } from '@/types/dashboard'

const props = defineProps<{ data: CpuTrendData }>()
const chartRef = ref<HTMLElement>()
let instance: any = null

function render() {
  if (!instance || !props.data) return
  instance.setOption({
    tooltip: { trigger: 'axis' },
    legend: { data: ['平均CPU', '峰值CPU'], textStyle: { color: 'rgba(255,255,255,.6)' }, top: 0 },
    grid: { left: 40, right: 15, top: 35, bottom: 15 },
    xAxis: { type: 'category', data: props.data.labels, axisLabel: { color: 'rgba(255,255,255,.6)', fontSize: 9, rotate: 30 } },
    yAxis: { type: 'value', axisLabel: { color: 'rgba(255,255,255,.6)' }, splitLine: { lineStyle: { color: 'rgba(255,255,255,.1)', type: 'dashed' } } },
    series: [
      { name: '平均CPU', type: 'line', data: props.data.avgData, smooth: true, symbol: 'circle', symbolSize: 6, itemStyle: { color: '#00ffff' }, lineStyle: { color: '#00ffff', width: 2 }, areaStyle: { color: { type: 'linear', x: 0, y: 0, x2: 0, y2: 1, colorStops: [{ offset: 0, color: 'rgba(0,255,255,.3)' }, { offset: 1, color: 'rgba(0,255,255,.03)' }] } } },
      { name: '峰值CPU', type: 'line', data: props.data.maxData, smooth: true, symbol: 'circle', symbolSize: 4, itemStyle: { color: '#ff4466' }, lineStyle: { color: '#ff4466', width: 1.5, type: 'dashed' }, areaStyle: { color: { type: 'linear', x: 0, y: 0, x2: 0, y2: 1, colorStops: [{ offset: 0, color: 'rgba(255,68,102,.15)' }, { offset: 1, color: 'rgba(255,68,102,.01)' }] } } },
    ],
  })
}

onMounted(async () => {
  await nextTick()
  if (chartRef.value) {
    instance = initChart(chartRef.value)
    render()
  }
  const onResize = debounce(() => { if (instance) instance.resize() }, 200)
  window.addEventListener('resize', onResize)
})

watch(() => props.data, () => render(), { deep: true })

onUnmounted(() => { if (instance) destroyChart(instance) })
</script>

<style scoped>
.chart-box { width: 100%; height: 100%; min-height: 0 }
</style>
