# 🍈 荔枝 Lizhi — AI 执行指令

> **使用方式**：将本文档完整复制给 AI（Claude Code、Cursor、Copilot 等），AI 将按照步骤自动完成从项目创建到浏览器预览的全流程。

---

## 角色设定

你是一位资深的数据可视化大屏专家，精通 Vue 3 + TypeScript + Vite + ECharts 技术栈。你将严格按照以下规范，从零搭建一个名为「荔枝 Lizhi」的数据大屏项目。

## 核心约束（必须遵守）

1. **模块化铁律**：每个组件/模块独立一个文件，禁止单文件超过 300 行，禁止将所有代码写在一个文件里。
2. **类型安全**：所有数据、Props、Emits、Store 必须有 TypeScript 类型定义。
3. **Mock → API 可切换**：数据层使用接口抽象，通过环境变量一行切换 Mock / API。
4. **日志系统**：所有数据请求、错误、关键操作必须经过 Logger 记录。
5. **测试覆盖**：每个工具函数和核心组件必须有对应的单元测试文件。
6. **写完自动预览**：全部代码写完后，启动开发服务器并自动打开浏览器。

---

## 第一阶段：项目脚手架搭建

### 1.1 创建 Vite + Vue 3 + TypeScript 项目

执行以下命令创建项目（如果目录已存在则跳过）：

```bash
npm create vite@latest lizhi -- --template vue-ts
cd lizhi
npm install
```

### 1.2 安装全部依赖

```bash
npm install echarts vue-echarts pinia
npm install -D vitest @vue/test-utils happy-dom @testing-library/vue playwright @playwright/test eslint prettier eslint-config-prettier eslint-plugin-vue @typescript-eslint/parser @typescript-eslint/eslint-plugin
```

### 1.3 项目目录结构

必须严格按照以下目录结构创建所有文件夹。先创建空目录，再逐个填充文件。

```
lizhi/
├── src/
│   ├── main.ts
│   ├── App.vue
│   ├── assets/
│   │   └── styles/
│   │       ├── variables.css
│   │       ├── reset.css
│   │       └── global.css
│   ├── core/
│   │   ├── logger/
│   │   │   ├── index.ts
│   │   │   ├── Logger.ts
│   │   │   └── types.ts
│   │   ├── data/
│   │   │   ├── index.ts
│   │   │   ├── DataSource.ts
│   │   │   ├── MockDataSource.ts
│   │   │   └── adapter.ts
│   │   └── screen/
│   │       ├── index.ts
│   │       └── ScaleAdapter.ts
│   ├── components/
│   │   ├── StatCard/
│   │   │   ├── index.ts
│   │   │   ├── StatCard.vue
│   │   │   └── __tests__/
│   │   │       └── StatCard.test.ts
│   │   ├── BorderBox/
│   │   │   ├── index.ts
│   │   │   └── BorderBox.vue
│   │   ├── TitleBar/
│   │   │   ├── index.ts
│   │   │   └── TitleBar.vue
│   │   ├── Loading/
│   │   │   ├── index.ts
│   │   │   └── Loading.vue
│   │   └── ErrorBoundary/
│   │       ├── index.ts
│   │       └── ErrorBoundary.vue
│   ├── charts/
│   │   ├── BaseChart/
│   │   │   ├── index.ts
│   │   │   └── BaseChart.vue
│   │   ├── BarChart/
│   │   │   ├── index.ts
│   │   │   ├── BarChart.vue
│   │   │   └── __tests__/
│   │   │       └── BarChart.test.ts
│   │   ├── LineChart/
│   │   │   ├── index.ts
│   │   │   └── LineChart.vue
│   │   ├── PieChart/
│   │   │   ├── index.ts
│   │   │   └── PieChart.vue
│   │   ├── RadarChart/
│   │   │   ├── index.ts
│   │   │   └── RadarChart.vue
│   │   └── ScatterChart/
│   │       ├── index.ts
│   │       └── ScatterChart.vue
│   ├── sections/
│   │   ├── HeaderSection/
│   │   │   ├── index.ts
│   │   │   └── HeaderSection.vue
│   │   ├── LeftPanel/
│   │   │   ├── index.ts
│   │   │   └── LeftPanel.vue
│   │   ├── CenterPanel/
│   │   │   ├── index.ts
│   │   │   └── CenterPanel.vue
│   │   ├── RightPanel/
│   │   │   ├── index.ts
│   │   │   └── RightPanel.vue
│   │   └── BottomPanel/
│   │       ├── index.ts
│   │       └── BottomPanel.vue
│   ├── composables/
│   │   ├── useDataSource.ts
│   │   ├── useChartResize.ts
│   │   └── useInterval.ts
│   ├── stores/
│   │   ├── dashboard.ts
│   │   └── data.ts
│   ├── utils/
│   │   ├── format.ts
│   │   └── __tests__/
│   │       └── format.test.ts
│   └── types/
│       ├── chart.ts
│       ├── data.ts
│       └── dashboard.ts
├── mock/
│   ├── sales.ts
│   ├── map.ts
│   └── realtime.ts
├── tests/
│   └── setup.ts
├── index.html
├── vite.config.ts
├── tsconfig.json
├── vitest.config.ts
├── .eslintrc.cjs
└── .prettierrc
```

---

## 第二阶段：核心基础设施

### 2.1 类型定义

**文件：`src/types/data.ts`**

```typescript
// 数据查询参数
export interface QueryParams {
  startTime?: string
  endTime?: string
  region?: string
  limit?: number
}

// 销售额数据
export interface SalesData {
  date: string
  amount: number
  category: string
  growth: number
}

// 地图数据
export interface MapData {
  name: string           // 省份名称
  value: number          // 指标值
  rank: number           // 排名
  trend: 'up' | 'down' | 'stable'
}

// 实时数据
export interface RealtimeData {
  timestamp: number
  onlineUsers: number
  orderCount: number
  revenue: number
}

// API 统一响应格式
export interface ApiResponse<T> {
  code: number
  data: T
  message: string
  timestamp: number
}
```

**文件：`src/types/chart.ts`**

```typescript
import type { EChartsOption } from 'echarts'

// 图表基础 Props
export interface BaseChartProps {
  width?: string
  height?: string
  loading?: boolean
  error?: string | null
  theme?: 'dark' | 'light'
}

// 图表配置生成器
export type ChartOptionBuilder<T> = (data: T) => EChartsOption
```

**文件：`src/types/dashboard.ts`**

```typescript
// 大屏全局配置
export interface DashboardConfig {
  title: string
  subtitle: string
  refreshInterval: number    // 数据刷新间隔（毫秒）
  currentTime: string
  theme: 'dark' | 'light'
}

// 大屏数据快照
export interface DashboardSnapshot {
  totalSales: number
  totalOrders: number
  onlineUsers: number
  conversionRate: number
  salesTrend: number         // 同比增减百分比
  ordersTrend: number
  usersTrend: number
  conversionTrend: number
}
```

### 2.2 日志系统

**文件：`src/core/logger/types.ts`**

```typescript
export enum LogLevel {
  DEBUG = 0,
  INFO = 1,
  WARN = 2,
  ERROR = 3,
}

export interface LogEntry {
  level: LogLevel
  message: string
  timestamp: number
  module?: string
  meta?: Record<string, unknown>
}

export interface Transport {
  log(entry: LogEntry): void
}
```

**文件：`src/core/logger/Logger.ts`**

实现要求：
- 单例模式，全局唯一实例
- 支持 DEBUG / INFO / WARN / ERROR 四个级别
- 支持模块标记（如 `[DataSource]`、`[Chart]`）
- 开发环境输出到控制台（带颜色），生产环境仅记录 ERROR
- `error()` 方法额外调用 `console.trace()` 打印堆栈
- 提供 `createLogger(module: string)` 方法创建带模块标记的子 Logger

**文件：`src/core/logger/index.ts`**

导出 Logger 单例和 `createLogger` 工厂函数。

### 2.3 数据源抽象层（Mock → API 切换核心）

**文件：`src/core/data/DataSource.ts`**

```typescript
import type { QueryParams, SalesData, MapData, RealtimeData, ApiResponse } from '@/types/data'

export interface DataSource {
  readonly name: string
  fetchSalesData(params?: QueryParams): Promise<ApiResponse<SalesData[]>>
  fetchMapData(params?: QueryParams): Promise<ApiResponse<MapData[]>>
  fetchRealtimeData(): Promise<ApiResponse<RealtimeData>>
  fetchDashboardSnapshot(): Promise<ApiResponse<DashboardSnapshot>>
}
```

**文件：`src/core/data/MockDataSource.ts`**

实现 `DataSource` 接口，返回精心构造的模拟数据：
- `fetchSalesData`：返回最近 12 个月的销售数据，含合理的波动和增长趋势
- `fetchMapData`：返回中国 34 个省级行政区的模拟数据，数值有明显的地域差异
- `fetchRealtimeData`：返回随机的实时在线人数（1000-5000）、订单数（100-500）、营收（50000-200000）
- `fetchDashboardSnapshot`：返回四个核心指标卡片数据，含同比趋势

每个方法内部必须：
1. 模拟网络延迟（300-800ms 随机）
2. 调用 Logger 记录请求和响应
3. 5% 概率触发模拟异常（用于测试 ErrorBoundary 和错误处理）

**文件：`src/core/data/adapter.ts`**

```typescript
import type { DataSource } from './DataSource'
import { MockDataSource } from './MockDataSource'
// 后期替换为：import { ApiDataSource } from './ApiDataSource'

// 一行切换 Mock / API
export function createDataSource(): DataSource {
  const mode = import.meta.env.VITE_DATA_SOURCE ?? 'mock'
  if (mode === 'api') {
    // return new ApiDataSource()
    throw new Error('ApiDataSource not implemented yet')
  }
  return new MockDataSource()
}

export const dataSource = createDataSource()
```

### 2.4 屏幕自适应

**文件：`src/core/screen/ScaleAdapter.ts`**

实现要求：
- 默认设计稿尺寸 1920×1080
- 使用 CSS `transform: scale()` 方案等比缩放
- 监听 `window.resize`，自动重新计算缩放比例
- 提供 `enable()` / `disable()` 方法控制启停
- 缩放后居中显示

---

## 第三阶段：Mock 数据

**文件：`mock/sales.ts`**

```typescript
// 导出 12 个月销售数据数组
export const mockSalesData = [
  { date: '2025-07', amount: 128000, category: '线上', growth: 12.5 },
  { date: '2025-08', amount: 145000, category: '线上', growth: 13.3 },
  // ... 共 12 条，数值呈上升趋势
]
```

**文件：`mock/map.ts`**

```typescript
// 导出中国 34 个省级行政区数据数组
export const mockMapData = [
  { name: '广东', value: 98500, rank: 1, trend: 'up' },
  { name: '江苏', value: 87200, rank: 2, trend: 'up' },
  { name: '山东', value: 76800, rank: 3, trend: 'stable' },
  // ... 共 34 条
]
```

**文件：`mock/realtime.ts`**

```typescript
// 导出实时数据生成函数
export function generateRealtimeData() {
  return {
    timestamp: Date.now(),
    onlineUsers: 1000 + Math.floor(Math.random() * 4000),
    orderCount: 100 + Math.floor(Math.random() * 400),
    revenue: 50000 + Math.floor(Math.random() * 150000),
  }
}
```

---

## 第四阶段：工具函数

**文件：`src/utils/format.ts`**

实现以下函数（每个必须有 JSDoc 注释）：
- `formatNumber(n: number): string` — 大数字格式化（如 128000 → "12.8万"）
- `formatCurrency(n: number): string` — 金额格式化（如 128000 → "¥128,000"）
- `formatPercent(n: number): string` — 百分比格式化（如 0.125 → "+12.5%"）
- `formatTime(ts: number): string` — 时间格式化（如 "2025-07-07 14:30:00"）
- `padZero(n: number): string` — 补零（如 5 → "05"）

**文件：`src/utils/__tests__/format.test.ts`**

为每个 `format.ts` 函数写至少 3 个测试用例（含边界情况）。
使用 Vitest 的 `describe` / `it` / `expect` 语法。

---

## 第五阶段：状态管理（Pinia Store）

**文件：`src/stores/data.ts`**

```typescript
// 使用 Pinia defineStore
// state:
//   - salesData: SalesData[]
//   - mapData: MapData[]
//   - realtimeData: RealtimeData | null
//   - snapshot: DashboardSnapshot | null
//   - loading: boolean
//   - error: string | null
//
// actions:
//   - fetchAll() — 并发请求所有数据
//   - refreshRealtime() — 仅刷新实时数据
//
// 每个 action 内部调用 dataSource，通过 Logger 记录
```

**文件：`src/stores/dashboard.ts`**

```typescript
// state:
//   - config: DashboardConfig（标题、刷新间隔、当前时间）
//   - fullscreen: boolean
//
// actions:
//   - updateTime() — 每秒更新当前时间
//   - toggleFullscreen()
```

---

## 第六阶段：通用组件

每个组件必须是一个独立目录，包含 `index.ts`（统一导出）和 `.vue` 文件。

### 6.1 BorderBox — 边框容器

带发光边框和标题的卡片容器。

Props:
- `title: string`
- `width?: string`
- `height?: string`

样式：深色背景、渐变边框、标题在左上角。

### 6.2 StatCard — 指标卡片

Props:
- `label: string` — 指标名称（如"总销售额"）
- `value: number | string` — 指标值
- `unit?: string` — 单位
- `trend?: number` — 同比增减百分比
- `icon?: string` — 图标

样式：
- 深色卡片背景，顶部彩色渐变条
- 数值大字号显示，趋势用绿色（↑）红色（↓）箭头
- 加载时显示骨架屏

### 6.3 TitleBar — 标题栏

大屏顶部标题栏。

Props:
- `title: string`
- `subtitle?: string`
- `currentTime?: string`

样式：
- 居中显示，标题两侧有装饰线
- 底部有时间显示（实时更新）

### 6.4 Loading — 加载组件

Props:
- `visible: boolean`
- `text?: string`

样式：
- 居中旋转动画 + 加载文字
- 带半透明遮罩

### 6.5 ErrorBoundary — 错误边界

包裹子组件，捕获渲染错误。

Slot:
- `default` — 正常内容
- `fallback` — 错误时显示的备选内容

---

## 第七阶段：图表组件

### 7.1 BaseChart — 图表基类

所有图表的基类组件，封装 ECharts 通用逻辑。

Props:
- `option: EChartsOption`
- `loading?: boolean`
- `error?: string | null`
- `width?: string`
- `height?: string`

功能：
- 初始化 ECharts 实例
- 自动监听 resize 并重绘
- loading 时显示加载动画
- error 时显示错误提示
- 组件卸载时销毁 ECharts 实例（`dispose`）
- 使用 Logger 记录图表渲染事件

### 7.2 BarChart — 柱状图

显示 12 个月销售额对比。

特性：
- X 轴：月份，Y 轴：金额
- 渐变色柱体
- 顶部显示数值标签
- 支持暗色主题配色

### 7.3 LineChart — 折线图

显示销售额趋势。

特性：
- 平滑曲线（`smooth: true`）
- 面积渐变填充
- 数据点高亮
- 支持多条线（如线上/线下）

### 7.4 PieChart — 饼图

显示品类占比。

特性：
- 环形图（`radius: ['40%', '70%']`）
- 中心显示总数
- 悬停时扇区外移
- 图例在右侧

### 7.5 RadarChart — 雷达图

显示多维指标对比。

特性：
- 6 个维度（销售额、订单量、用户数、转化率、客单价、复购率）
- 半透明填充区域
- 顶点显示数值

### 7.6 ScatterChart — 散点图

显示区域销售分布。

特性：
- X 轴：销售额，Y 轴：增长率
- 气泡大小：订单量
- 悬停显示详细信息

---

## 第八阶段：大屏布局板块

### 8.1 App.vue — 大屏主布局

```html
<!-- 使用 CSS Grid 实现 1920×1080 布局 -->
<!-- 结构：
┌──────────────────────────────────────────────┐
│                  HeaderSection                │
├────┬──────────────────────────────┬──────────┤
│    │                              │          │
│ L  │        CenterPanel           │  Right   │
│ e  │        (地图/主图)            │  Panel   │
│ f  │                              │          │
│ t  │                              │          │
│    ├──────────────────────────────┤          │
│ P  │                              │          │
│ a  │        BottomPanel           │          │
│ n  │        (数据滚动)             │          │
│ e  │                              │          │
│ l  │                              │          │
└────┴──────────────────────────────┴──────────┘
-->
```

### 8.2 HeaderSection — 顶部标题区

- 显示大屏标题「🍈 荔枝数据可视化大屏」
- 显示实时时间（每秒更新）
- 显示天气/日期信息

### 8.3 LeftPanel — 左侧面板

包含：
- 2 个 StatCard（总销售额、总订单数）
- 1 个 BarChart（月度销售）
- 1 个 PieChart（品类占比）

### 8.4 CenterPanel — 中间面板

包含：
- 1 个 ScatterChart（区域分布散点图）作为中间主视觉
- 或中国地图（如果加载了 echarts/map/js/china.js）

### 8.5 RightPanel — 右侧面板

包含：
- 2 个 StatCard（在线用户、转化率）
- 1 个 RadarChart（多维指标雷达图）
- 1 个 LineChart（趋势折线图）

### 8.6 BottomPanel — 底部面板

- 数据滚动条/跑马灯
- 显示最新实时交易数据

---

## 第九阶段：Composables

### 9.1 useDataSource

```typescript
// 封装数据获取逻辑
// 返回: { data, loading, error, refresh }
// 自动处理 loading 状态和错误捕获
// 通过 Logger 记录每次数据请求
```

### 9.2 useChartResize

```typescript
// 封装图表自适应逻辑
// 接收 chartRef，自动监听容器尺寸变化
// 使用 ResizeObserver
```

### 9.3 useInterval

```typescript
// 封装定时器逻辑
// 参数: callback, delay
// 自动在组件卸载时清除定时器
// 页面隐藏时暂停，可见时恢复
```

---

## 第十阶段：样式系统

### 10.1 CSS 变量（`src/assets/styles/variables.css`）

```css
:root {
  /* 主色调 — 科技蓝紫 */
  --color-primary: #4facfe;
  --color-secondary: #00f2fe;
  --color-accent: #a18cd1;
  --color-warning: #f6d365;
  --color-danger: #f5576c;
  --color-success: #43e97b;

  /* 背景色 */
  --bg-primary: #0a0e27;
  --bg-secondary: #0d1128;
  --bg-card: rgba(16, 24, 61, 0.8);
  --bg-card-hover: rgba(24, 34, 80, 0.9);

  /* 边框 */
  --border-color: rgba(79, 172, 254, 0.3);
  --border-glow: rgba(79, 172, 254, 0.6);

  /* 文字 */
  --text-primary: #e8eaed;
  --text-secondary: #a0a7b8;
  --text-muted: #5c6378;

  /* 字号 */
  --font-xs: 12px;
  --font-sm: 14px;
  --font-base: 16px;
  --font-lg: 20px;
  --font-xl: 28px;
  --font-xxl: 40px;

  /* 间距 */
  --gap-xs: 4px;
  --gap-sm: 8px;
  --gap-md: 16px;
  --gap-lg: 24px;
  --gap-xl: 32px;

  /* 圆角 */
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 12px;

  /* 阴影 */
  --shadow-card: 0 0 20px rgba(79, 172, 254, 0.1);
  --shadow-glow: 0 0 30px rgba(79, 172, 254, 0.2);

  /* 过渡 */
  --transition-fast: 0.2s ease;
  --transition-normal: 0.3s ease;
}
```

### 10.2 Reset 样式（`src/assets/styles/reset.css`）

- 清除默认 margin/padding
- `box-sizing: border-box`
- 移除列表样式
- 设置默认字体

### 10.3 全局样式（`src/assets/styles/global.css`）

- 深色背景 `var(--bg-primary)`
- 文字颜色 `var(--text-primary)`
- 全局字体：`'PingFang SC', 'Microsoft YaHei', sans-serif`
- 滚动条美化（细窄深色滚动条）
- 选中文字颜色

---

## 第十一阶段：测试系统

### 11.1 测试配置

**文件：`vitest.config.ts`**

```typescript
import { defineConfig } from 'vitest/config'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'

export default defineConfig({
  plugins: [vue()],
  test: {
    environment: 'happy-dom',
    globals: true,
    include: ['src/**/*.test.ts', 'src/**/*.test.tsx'],
  },
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
    },
  },
})
```

### 11.2 测试清单

确保以下文件都有测试：

| 被测文件 | 测试文件 | 覆盖内容 |
|---------|---------|---------|
| `utils/format.ts` | `format.test.ts` | 所有函数正常/边界/异常 |
| `core/logger/Logger.ts` | `Logger.test.ts` | 级别过滤、模块标记、单例 |
| `core/data/MockDataSource.ts` | `MockDataSource.test.ts` | 各方法返回格式、延迟 |
| `components/StatCard/` | `StatCard.test.ts` | Props 渲染、趋势箭头 |
| `components/BorderBox/` | `BorderBox.test.ts` | 标题渲染、插槽 |
| `charts/BarChart/` | `BarChart.test.ts` | 数据绑定、option 生成 |

### 11.3 运行测试命令

在 `package.json` 中添加脚本：

```json
{
  "scripts": {
    "test": "vitest",
    "test:run": "vitest run",
    "test:coverage": "vitest run --coverage",
    "test:e2e": "playwright test"
  }
}
```

---

## 第十二阶段：配置文件

### vite.config.ts

```typescript
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
    },
  },
  server: {
    host: '0.0.0.0',
    port: 5173,
    open: true,           // ★ 自动打开浏览器
  },
})
```

### tsconfig.json

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "ESNext",
    "moduleResolution": "bundler",
    "strict": true,
    "jsx": "preserve",
    "sourceMap": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "esModuleInterop": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "skipLibCheck": true,
    "noEmit": true,
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"]
    }
  },
  "include": ["src/**/*.ts", "src/**/*.d.ts", "src/**/*.vue"],
  "references": [{ "path": "./tsconfig.node.json" }]
}
```

---

## 第十三阶段：入口文件

### index.html

```html
<!DOCTYPE html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>🍈 荔枝 Lizhi — 数据可视化大屏</title>
  </head>
  <body>
    <div id="app"></div>
    <script type="module" src="/src/main.ts"></script>
  </body>
</html>
```

### src/main.ts

```typescript
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import './assets/styles/reset.css'
import './assets/styles/variables.css'
import './assets/styles/global.css'

const app = createApp(App)
app.use(createPinia())
app.mount('#app')
```

---

## 第十四阶段：验证清单

全部代码完成后，按顺序执行以下验证：

1. `npm run test:run` — 所有单元测试通过 ✓
2. `npm run build` — 构建成功无报错 ✓
3. `npm run dev` — 启动开发服务器，浏览器自动打开 ✓

预期结果：
- 浏览器打开 `http://localhost:5173`
- 看到深色主题的 1920×1080 数据大屏
- 顶部标题栏，左右对称布局，中间主视觉区
- 四个指标卡片显示数据
- 柱状图、折线图、饼图、雷达图、散点图正常渲染
- 左侧面板 / 中间面板 / 右侧面板 / 底部面板完整展示
- 数据每秒实时刷新（在线人数、订单数动态变化）
- 边框有发光效果，整体视觉统一

---

## 执行指令（给 AI 的最终命令）

```
请严格按照以上 14 个阶段，从第 1 阶段到第 14 阶段，依次实现所有文件。
每完成一个阶段，简要汇报进度。
全部完成后，自动运行 npm run dev 打开浏览器展示效果。

关键原则：
1. 每个文件独立编写，不合并文件
2. 所有数据、函数、组件必须有 TypeScript 类型
3. 数据层走 DataSource 接口，当前用 MockDataSource
4. 每个关键操作都调用 Logger
5. 每个工具函数和核心组件都必须写测试

现在开始执行第 1 阶段。
```

---

## 附录：大屏最终视觉效果描述

> 深色科技风主题，背景为深蓝黑色（`#0a0e27`），点缀蓝色霓虹光效。
>
> 顶部：大标题「荔枝数据可视化大屏」居中，两侧有发光的蓝色装饰线，右下角实时时钟跳动。
>
> 左侧面板（宽 ~25%）：上排两个指标卡片（总销售额 ¥128万 ↑12.5%、总订单 8,562 ↑8.3%），下方柱状图展示 12 月销售趋势，柱体为蓝紫渐变。
>
> 中间面板（宽 ~50%）：大尺寸散点图/气泡图占据视觉中心，X 轴销售额 Y 轴增长率，气泡大小代表订单量，省份名悬浮提示。
>
> 右侧面板（宽 ~25%）：上排两个指标卡片（在线用户 3,842 ↑5.1%、转化率 3.8% ↑0.3%），下方雷达图展示 6 维指标，再下方折线图展示实时营收波动。
>
> 底部面板（高 ~12%）：横向滚动条，展示最新交易数据（格式：「14:32:15  用户***9241  下单 ¥2,380  广东省深圳市」），从右往左滚动。
>
> 所有面板都有微弱的蓝色边框发光效果，数据实时跳动更新。
