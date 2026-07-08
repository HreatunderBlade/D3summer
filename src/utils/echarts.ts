import * as echarts from 'echarts'
import type { ECharts } from 'echarts'

const instances: ECharts[] = []

export function initChart(dom: HTMLElement): ECharts {
  const instance = echarts.init(dom, undefined, { renderer: 'canvas' })
  instances.push(instance)
  return instance
}

export function destroyChart(instance: ECharts) {
  const idx = instances.indexOf(instance)
  if (idx > -1) instances.splice(idx, 1)
  instance.dispose()
}

export function resizeAllCharts() {
  instances.forEach((ins) => ins.resize())
}

export function debounce<T extends (...args: any[]) => any>(fn: T, delay: number): (...args: Parameters<T>) => void {
  let timer: ReturnType<typeof setTimeout>
  return (...args: Parameters<T>) => {
    clearTimeout(timer)
    timer = setTimeout(() => fn(...args), delay)
  }
}
