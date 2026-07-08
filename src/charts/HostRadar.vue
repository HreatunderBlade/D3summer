<template>
  <div ref="chartRef" class="chart-box"></div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch, nextTick } from 'vue'
import { initChart, destroyChart, debounce } from '@/utils/echarts'
import type { HostTableItem } from '@/types/dashboard'

const props = defineProps<{ data: HostTableItem[] }>()
const chartRef = ref<HTMLElement>()
let instance: any = null

function render() {
  if (!instance || !props.data) return
  const top = props.data.slice(0, 8)
  instance.setOption({
    tooltip: {},
    radar: {
      center: ['50%', '55%'],
      radius: '60%',
      indicator: [
        { name: 'CPU', max: 100 }, { name: '内存', max: 50 }, { name: 'Load', max: 20 }, { name: '网络入', max: 200 }, { name: '磁盘', max: 100 },
      ],
    },
    series: [{
      type: 'radar',
      data: top.map((h, i) => ({
        name: h.id,
        value: [h.cpu, h.mem / 10, Math.min(h.load1, 20), Math.min(h.netIn, 200), h.cpu > 60 ? 80 : 40],
        itemStyle: { color: ['#00ffff', '#00ff88', '#ffb400', '#ff4466', '#b388ff'][i % 5] },
      })),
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
