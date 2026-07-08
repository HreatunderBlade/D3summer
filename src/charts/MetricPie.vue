<template>
  <div ref="chartRef" class="chart-box"></div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch, nextTick } from 'vue'
import { initChart, destroyChart, debounce } from '@/utils/echarts'
import type { PieItem } from '@/types/dashboard'

const props = defineProps<{ data: PieItem[] }>()
const chartRef = ref<HTMLElement>()
let instance: any = null

const colors = ['#00ffff', '#00ff88', '#ffb400', '#ff4466', '#b388ff', '#0096ff', '#ff6b6b', '#ffd93d']

function render() {
  if (!instance || !props.data) return
  instance.setOption({
    tooltip: { trigger: 'item' },
    legend: { orient: 'vertical', right: '5%', top: 'center', textStyle: { color: 'rgba(255,255,255,.6)', fontSize: 10 } },
    series: [{ name: '指标分类', type: 'pie', radius: ['35%', '65%'], center: ['35%', '50%'], itemStyle: { borderRadius: 6, borderColor: 'rgba(0,0,0,.3)', borderWidth: 2 }, label: { show: false }, emphasis: { label: { show: true, fontSize: 14, fontWeight: 'bold', color: '#fff' } }, data: props.data.map((d, i) => ({ name: d.name, value: d.value, itemStyle: { color: colors[i % colors.length] } })) }],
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
