<template>
  <div class="center-panel">
    <!-- 顶部 KPI 横条 -->
    <div class="kpi-strip">
      <div class="kpi-strip__item">
        <span class="kpi-strip__label">全国销售额</span>
        <span class="kpi-strip__value kpi-strip__value--gold">
          {{ formatNumber(dataStore.snapshot?.totalSales ?? 0) }}
        </span>
      </div>
      <div class="kpi-strip__divider"></div>
      <div class="kpi-strip__item">
        <span class="kpi-strip__label">覆盖省份</span>
        <span class="kpi-strip__value kpi-strip__value--blue">34</span>
      </div>
      <div class="kpi-strip__divider"></div>
      <div class="kpi-strip__item">
        <span class="kpi-strip__label">同比增长</span>
        <span class="kpi-strip__value kpi-strip__value--jade">
          +{{ (dataStore.snapshot?.salesTrend ?? 0).toFixed(1) }}%
        </span>
      </div>
    </div>

    <!-- 中国地图 -->
    <BorderBox title="全国销售态势">
      <MapChart
        :data="dataStore.mapData"
        :highlight-provinces="topProvinceNames"
        :loading="dataStore.loading"
        :error="dataStore.error"
      />
    </BorderBox>

    <!-- 底部 Top 5 排行 -->
    <div class="top-rank">
      <div class="top-rank__header">Top 5 省份排行</div>
      <div class="top-rank__list">
        <div
          v-for="(item, i) in topProvinces"
          :key="item.name"
          class="top-rank__row"
        >
          <span class="top-rank__rank" :class="`top-rank__rank--${i + 1}`">{{ i + 1 }}</span>
          <span class="top-rank__name">{{ item.name }}</span>
          <div class="top-rank__bar-wrap">
            <div
              class="top-rank__bar"
              :style="{ width: (item.value / maxProvinceValue) * 100 + '%' }"
            ></div>
          </div>
          <span class="top-rank__value">{{ formatNumber(item.value) }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { BorderBox } from '@/components/BorderBox'
import { MapChart } from '@/charts/MapChart'
import { useDataStore } from '@/stores/data'
import { formatNumber } from '@/utils/format'

const dataStore = useDataStore()

const topProvinces = computed(() => dataStore.mapData.slice(0, 5))

const topProvinceNames = computed(() => topProvinces.value.map((p) => p.name))

const maxProvinceValue = computed(() => topProvinces.value[0]?.value ?? 1)
</script>

<style scoped>
.center-panel {
  grid-area: center;
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 0 6px;
}

/* ---- KPI 横条 ---- */
.kpi-strip {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0;
  padding: 8px 16px;
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-sm);
}

.kpi-strip__item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  padding: 0 20px;
}

.kpi-strip__label {
  font-size: 13px;
  color: var(--text-secondary);
  font-family: 'Alibaba PuHuiTi 2.0', sans-serif;
}

.kpi-strip__value {
  font-size: 24px;
  font-weight: 800;
  font-family: 'DIN', monospace;
}

.kpi-strip__value--gold { color: #e0b860; }
.kpi-strip__value--blue { color: #58b4ff; }
.kpi-strip__value--jade { color: #6ef0dc; }

.kpi-strip__divider {
  width: 1px;
  height: 30px;
  background: var(--border-color);
}

/* ---- Top 5 排行 ---- */
.top-rank {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-sm);
  padding: 8px 14px;
}

.top-rank__header {
  font-size: 14px;
  font-weight: 600;
  color: var(--color-ice);
  letter-spacing: 2px;
  margin-bottom: 6px;
  font-family: 'Alibaba PuHuiTi 2.0', sans-serif;
}

.top-rank__list {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.top-rank__row {
  display: flex;
  align-items: center;
  gap: 8px;
}

.top-rank__rank {
  width: 18px;
  height: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 3px;
  font-size: 11px;
  font-weight: 700;
  font-family: 'DIN', monospace;
  flex-shrink: 0;
  background: rgba(88,180,255,0.15);
  color: #bcc8d8;
}

.top-rank__rank--1 { background: rgba(224,184,96,0.3); color: #e0b860; }
.top-rank__rank--2 { background: rgba(88,180,255,0.25); color: #58b4ff; }
.top-rank__rank--3 { background: rgba(29,216,232,0.2); color: #1dd8e8; }

.top-rank__name {
  width: 36px;
  font-size: 13px;
  color: var(--text-secondary);
  flex-shrink: 0;
  text-align: right;
  font-family: 'Alibaba PuHuiTi 2.0', sans-serif;
}

.top-rank__bar-wrap {
  flex: 1;
  height: 22px;
  background: rgba(88,180,255,0.06);
  border-radius: 4px;
  overflow: hidden;
  position: relative;
}

/* 水流柱体 */
.top-rank__bar {
  height: 100%;
  border-radius: 4px 0 0 4px;
  position: relative;
  transition: width 0.8s cubic-bezier(0.16, 1, 0.3, 1);
  /* 底层渐变 + 水流纹理 */
  background-size: 100% 100%, 40px 20px;
  background-repeat: no-repeat, repeat;
  animation: water-flow 2s linear infinite;
}

/* 顶层 — 流动波浪边缘 */
.top-rank__bar::before {
  content: '';
  position: absolute;
  top: -2px;
  right: -8px;
  width: 20px;
  height: calc(100% + 4px);
  background: inherit;
  border-radius: 0 6px 6px 0;
  mask-image: linear-gradient(to top,
    transparent 0%,
    rgba(0,0,0,0.3) 15%,
    rgba(0,0,0,0.8) 35%,
    rgba(0,0,0,1) 50%,
    rgba(0,0,0,0.8) 65%,
    rgba(0,0,0,0.3) 85%,
    transparent 100%
  );
  animation: wave-edge 1.5s ease-in-out infinite;
}

/* 水面气泡 */
.top-rank__bar::after {
  content: '';
  position: absolute;
  top: 1px;
  right: 2px;
  width: 4px;
  height: 4px;
  background: rgba(255,255,255,0.8);
  border-radius: 50%;
  animation: bubble-up 1.2s ease-out infinite;
  box-shadow:
    0 0 3px rgba(255,255,255,0.6),
    -6px 2px 0 -1px rgba(255,255,255,0.4);
}

/* 每行柱体配色 */
.top-rank__row:nth-child(1) .top-rank__bar {
  background-image:
    linear-gradient(90deg, rgba(224,184,96,0.4), rgba(224,184,96,0.95)),
    repeating-linear-gradient(0deg, transparent, transparent 8px, rgba(255,255,255,0.08) 8px, rgba(255,255,255,0.08) 10px);
  box-shadow: 0 0 10px rgba(224,184,96,0.3);
}

.top-rank__row:nth-child(2) .top-rank__bar {
  background-image:
    linear-gradient(90deg, rgba(88,180,255,0.4), rgba(88,180,255,0.9)),
    repeating-linear-gradient(0deg, transparent, transparent 8px, rgba(255,255,255,0.08) 8px, rgba(255,255,255,0.08) 10px);
  box-shadow: 0 0 10px rgba(88,180,255,0.3);
}

.top-rank__row:nth-child(3) .top-rank__bar {
  background-image:
    linear-gradient(90deg, rgba(29,216,232,0.4), rgba(29,216,232,0.85)),
    repeating-linear-gradient(0deg, transparent, transparent 8px, rgba(255,255,255,0.08) 8px, rgba(255,255,255,0.08) 10px);
  box-shadow: 0 0 10px rgba(29,216,232,0.3);
}

.top-rank__row:nth-child(4) .top-rank__bar {
  background-image:
    linear-gradient(90deg, rgba(110,240,220,0.4), rgba(110,240,220,0.85)),
    repeating-linear-gradient(0deg, transparent, transparent 8px, rgba(255,255,255,0.08) 8px, rgba(255,255,255,0.08) 10px);
  box-shadow: 0 0 10px rgba(110,240,220,0.3);
}

.top-rank__row:nth-child(5) .top-rank__bar {
  background-image:
    linear-gradient(90deg, rgba(94,234,142,0.4), rgba(94,234,142,0.85)),
    repeating-linear-gradient(0deg, transparent, transparent 8px, rgba(255,255,255,0.08) 8px, rgba(255,255,255,0.08) 10px);
  box-shadow: 0 0 10px rgba(94,234,142,0.3);
}

@keyframes water-flow {
  0% { background-position: 0 0, 0 0; }
  100% { background-position: 0 0, 0 20px; }
}

@keyframes wave-edge {
  0%, 100% { transform: translateY(0); opacity: 0.6; }
  50% { transform: translateY(-3px); opacity: 1; }
}

@keyframes bubble-up {
  0% { transform: translateY(0) scale(1); opacity: 1; }
  100% { transform: translateY(-16px) scale(1.5); opacity: 0; }
}

.top-rank__value {
  font-size: 13px;
  color: var(--text-secondary);
  font-family: 'DIN', monospace;
  flex-shrink: 0;
  min-width: 48px;
  text-align: right;
}
</style>
