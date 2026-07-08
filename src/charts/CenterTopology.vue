<template>
  <div ref="chartRef" class="chart-box"></div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch, nextTick } from 'vue'
import { initChart, destroyChart, debounce } from '@/utils/echarts'
import type { TopologyData } from '@/types/dashboard'

const props = defineProps<{ data: TopologyData }>()
const chartRef = ref<HTMLElement>()
let instance: any = null

function render() {
  if (!instance || !props.data) return
  instance.setOption({
    tooltip: { trigger: 'item', formatter: (p: any) => p.dataType === 'node' ? '节点: ' + p.name : '链路' },
    series: [{
      type: 'graph', layout: 'none', roam: false, draggable: false,
      label: { show: true, position: 'bottom', color: '#fff', fontSize: 10 },
      lineStyle: { color: 'rgba(0,255,255,.3)', width: 1.5, curveness: 0.15 },
      emphasis: { focus: 'adjacency', lineStyle: { width: 3 } },
      data: props.data.nodes.map(n => ({ name: n.name, x: n.x / 100 * 500, y: n.y / 100 * 400, symbolSize: n.cat === '核心' ? 50 : n.cat === '区域' ? 30 : 20, itemStyle: { color: n.cat === '核心' ? '#00ffff' : n.cat === '区域' ? '#00ff88' : '#ffb400', borderColor: '#fff', borderWidth: 2, shadowBlur: 8, shadowColor: n.cat === '核心' ? '#00ffff' : '#00ff88' } })),
      links: props.data.links,
    }],
  })
}

onMounted(async () => {
  await nextTick()
  if (chartRef.value) { instance = initChart(chartRef.value); render() }
  window.addEventListener('resize', debounce(() => { if (instance) instance.resize() }, 200))
})

watch(() => props.data, () => render(), { deep: true })
onUnmounted(() => { if (instance) destroyChart(instance) })
</script>

<style scoped>
.chart-box { width: 100%; height: 100%; min-height: 0 }
</style>
