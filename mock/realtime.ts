import type { RealtimeData, TransactionRecord } from '@/types/data'

/** 生成实时数据 */
export function generateRealtimeData(): RealtimeData {
  return {
    timestamp: Date.now(),
    onlineUsers: 1000 + Math.floor(Math.random() * 4000),
    orderCount: 100 + Math.floor(Math.random() * 400),
    revenue: 50000 + Math.floor(Math.random() * 150000),
  }
}

const LOCATIONS = [
  '广东省深圳市', '北京市朝阳区', '上海市浦东新区', '浙江省杭州市',
  '四川省成都市', '湖北省武汉市', '江苏省南京市', '重庆市渝北区',
  '广东省广州市', '陕西省西安市',
]

/** 生成交易流水 */
export function generateTransaction(): TransactionRecord {
  const id = `TX${Date.now()}${Math.floor(Math.random() * 10000).toString().padStart(4, '0')}`
  const userMask = `***${Math.floor(Math.random() * 10000).toString().padStart(4, '0')}`
  const now = new Date()
  const time = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}`

  return {
    id,
    time,
    user: `用户${userMask}`,
    amount: 100 + Math.floor(Math.random() * 9900),
    location: LOCATIONS[Math.floor(Math.random() * LOCATIONS.length)],
  }
}
