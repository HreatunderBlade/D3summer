// Auto-generated from .dat files - DO NOT EDIT
import type { DashboardData } from '@/types/dashboard'

export const mockDashboardData: DashboardData = {
  summary: [
    { id: 'kpi1', name: '在线主机', value: 20, unit: '台', change: 0, changeType: 'stable' as const },
    { id: 'kpi2', name: '监控天数', value: 42, unit: '天', change: 0, changeType: 'stable' as const },
    { id: 'kpi3', name: '平均CPU使用率', value: 43.2, unit: '%', change: -0.5, changeType: 'down' as const },
    { id: 'kpi4', name: '数据总量', value: 7.9, unit: '万条', change: 0, changeType: 'stable' as const },
  ],
  cpuTrend: {
    labels: ["2026-07-01","2026-07-02","2026-07-03","2026-07-04","2026-07-05","2026-07-06","2026-07-07"],
    avgData: [43.7,42.1,44,42.3,43.3,43.7,43.2],
    maxData: [80,79.9,79.9,79.8,79.8,79.9,80],
  },
  hostRank: {
    hosts: ["host008","host020","host018","host005","host007","host017","host006","host013","host002","host014"],
    values: [46.3,45.4,44.9,44.8,44.3,44.3,44,44,43.6,43.5],
  },
  tagPie: [{"name":"disk_rqm_per_sec","value":5},{"name":"disk_rw_sectors","value":10},{"name":"disk_other_metric","value":5},{"name":"disk_latency_ms","value":10},{"name":"disk_util_percent","value":5},{"name":"cpu_percent","value":5},{"name":"mem_metric","value":5},{"name":"net_speed_mb","value":2},{"name":"net_packets","value":2},{"name":"load_average","value":3},{"name":"proc_count","value":3}],
  topology: {
    nodes: [{"name":"TSAR监控中心","cat":"核心","x":50,"y":50},{"name":"A机房","cat":"区域","x":50,"y":15},{"name":"B机房","cat":"区域","x":83.28697807033038,"y":39.18440519687684},{"name":"C机房","cat":"区域","x":70.57248383023656,"y":78.31559480312316},{"name":"D机房","cat":"区域","x":29.427516169763443,"y":78.31559480312316},{"name":"E机房","cat":"区域","x":16.71302192966963,"y":39.18440519687683}],
    links: [{"source":"TSAR监控中心","target":"A机房","value":287},{"source":"TSAR监控中心","target":"B机房","value":302},{"source":"TSAR监控中心","target":"C机房","value":274},{"source":"TSAR监控中心","target":"D机房","value":338},{"source":"TSAR监控中心","target":"E机房","value":242}],
  },
  hostTable: [{"id":"host008","name":"server-008.hismartlab.cn","owner":"王二","model":"Lenovo SR650","loc1":"A机房","loc2":"机柜03","cpu":46.3,"mem":64,"load1":8.89,"netIn":347.2},{"id":"host020","name":"server-020.hismartlab.cn","owner":"孙八","model":"HP DL388","loc1":"C机房","loc2":"机柜12","cpu":45.4,"mem":72,"load1":28.95,"netIn":996.9},{"id":"host018","name":"server-018.hismartlab.cn","owner":"刘六","model":"Dell R750","loc1":"D机房","loc2":"机柜05","cpu":44.9,"mem":35,"load1":6.2,"netIn":577.1},{"id":"host005","name":"server-005.hismartlab.cn","owner":"李四","model":"HP DL388","loc1":"B机房","loc2":"机柜09","cpu":44.8,"mem":31,"load1":19.37,"netIn":968.6},{"id":"host007","name":"server-007.hismartlab.cn","owner":"林四","model":"Huawei 2288H","loc1":"B机房","loc2":"机柜08","cpu":44.3,"mem":8,"load1":14.75,"netIn":467.8},{"id":"host017","name":"server-017.hismartlab.cn","owner":"赵六","model":"Lenovo SR650","loc1":"A机房","loc2":"机柜04","cpu":44.3,"mem":60,"load1":24.91,"netIn":900.9},{"id":"host006","name":"server-006.hismartlab.cn","owner":"王二","model":"Dell R740","loc1":"E机房","loc2":"机柜04","cpu":44,"mem":32,"load1":27.45,"netIn":474.8},{"id":"host013","name":"server-013.hismartlab.cn","owner":"黄五","model":"Dell R740","loc1":"D机房","loc2":"机柜09","cpu":44,"mem":58,"load1":20.62,"netIn":102.3},{"id":"host002","name":"server-002.hismartlab.cn","owner":"钱七","model":"HP DL388","loc1":"B机房","loc2":"机柜03","cpu":43.6,"mem":4,"load1":12.38,"netIn":362.9},{"id":"host014","name":"server-014.hismartlab.cn","owner":"李四","model":"Huawei 2288H","loc1":"A机房","loc2":"机柜09","cpu":43.5,"mem":43,"load1":22.61,"netIn":83.9},{"id":"host010","name":"server-010.hismartlab.cn","owner":"王五","model":"HP DL388","loc1":"C机房","loc2":"机柜02","cpu":43.3,"mem":102,"load1":10.38,"netIn":828.5},{"id":"host012","name":"server-012.hismartlab.cn","owner":"刘六","model":"Lenovo SR860","loc1":"E机房","loc2":"机柜05","cpu":43.2,"mem":12,"load1":20.32,"netIn":192.6},{"id":"host001","name":"server-001.hismartlab.cn","owner":"陈三","model":"Dell R750","loc1":"A机房","loc2":"机柜12","cpu":42.9,"mem":85,"load1":23.72,"netIn":247.7},{"id":"host004","name":"server-004.hismartlab.cn","owner":"王二","model":"Huawei 2288H","loc1":"A机房","loc2":"机柜01","cpu":42.5,"mem":21,"load1":12.08,"netIn":704.5},{"id":"host015","name":"server-015.hismartlab.cn","owner":"钱七","model":"Lenovo SR860","loc1":"E机房","loc2":"机柜04","cpu":42.3,"mem":80,"load1":20.32,"netIn":180.9},{"id":"host009","name":"server-009.hismartlab.cn","owner":"林四","model":"Huawei 2288H","loc1":"C机房","loc2":"机柜05","cpu":41.6,"mem":97,"load1":29.33,"netIn":706.1},{"id":"host003","name":"server-003.hismartlab.cn","owner":"林四","model":"Dell R750","loc1":"E机房","loc2":"机柜02","cpu":41.5,"mem":40,"load1":3.61,"netIn":315.9},{"id":"host016","name":"server-016.hismartlab.cn","owner":"林四","model":"Dell R750","loc1":"A机房","loc2":"机柜11","cpu":41.5,"mem":95,"load1":6.11,"netIn":314},{"id":"host011","name":"server-011.hismartlab.cn","owner":"李四","model":"Huawei 2288H","loc1":"A机房","loc2":"机柜06","cpu":40.6,"mem":36,"load1":18.94,"netIn":830.8},{"id":"host019","name":"server-019.hismartlab.cn","owner":"吴十","model":"Lenovo SR860","loc1":"B机房","loc2":"机柜06","cpu":39.6,"mem":50,"load1":23.64,"netIn":149.6}],
  alerts: [{"id":1,"type":"info","title":"host008 server-008.hismartlab.cn","message":"CPU 46.3% | 内存 64GB | A机房 王二","time":"2026-07-01 08:00:00"},{"id":2,"type":"info","title":"host020 server-020.hismartlab.cn","message":"CPU 45.4% | 内存 72GB | C机房 孙八","time":"2026-07-02 09:00:00"},{"id":3,"type":"info","title":"host018 server-018.hismartlab.cn","message":"CPU 44.9% | 内存 35GB | D机房 刘六","time":"2026-07-03 10:00:00"},{"id":4,"type":"info","title":"host005 server-005.hismartlab.cn","message":"CPU 44.8% | 内存 31GB | B机房 李四","time":"2026-07-04 11:00:00"},{"id":5,"type":"info","title":"host007 server-007.hismartlab.cn","message":"CPU 44.3% | 内存 8GB | B机房 林四","time":"2026-07-05 12:00:00"},{"id":6,"type":"info","title":"host017 server-017.hismartlab.cn","message":"CPU 44.3% | 内存 60GB | A机房 赵六","time":"2026-07-06 13:00:00"},{"id":7,"type":"info","title":"host006 server-006.hismartlab.cn","message":"CPU 44% | 内存 32GB | E机房 王二","time":"2026-07-07 14:00:00"},{"id":8,"type":"info","title":"host013 server-013.hismartlab.cn","message":"CPU 44% | 内存 58GB | D机房 黄五","time":"2026-07-08 15:00:00"}],
  meta: {
    totalHosts: 20,
    totalDays: 42,
    totalRows: 79200,
    dateRange: '2026-07-01 ~ 2026-08-11',
    dataSources: { host_detail: 20, mod_detail: 55, pref_tsar: 67200, disk_tsar: 12000 },
  },
}
