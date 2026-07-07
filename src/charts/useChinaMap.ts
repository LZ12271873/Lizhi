import { ref, type Ref } from 'vue'
import * as echarts from 'echarts'

const registered = ref(false)
const loading = ref(false)
const error = ref<string | null>(null)

const MAP_URL = 'https://geo.datav.aliyun.com/areas_v3/bound/100000_full.json'

/**
 * 加载并注册中国地图 GeoJSON
 * 返回 { registered, loading, error }
 */
export function useChinaMap(): { registered: Ref<boolean>; loading: Ref<boolean>; error: Ref<string | null> } {
  if (!registered.value && !loading.value) {
    loading.value = true
    fetch(MAP_URL)
      .then((res) => res.json())
      .then((geo) => {
        echarts.registerMap('china', geo)
        registered.value = true
      })
      .catch((err) => {
        error.value = '地图数据加载失败'
        console.error('China map load error:', err)
      })
      .finally(() => {
        loading.value = false
      })
  }

  return { registered, loading, error }
}
