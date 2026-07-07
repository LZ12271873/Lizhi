# 🍈 荔枝 Lizhi — 从 0 到 1 手把手教你搭建数据可视化大屏

<p align="center">
  <img src="https://img.shields.io/badge/Lizhi-荔枝-red?style=for-the-badge&logo=appveyor" alt="Lizhi">
  <img src="https://img.shields.io/badge/数据大屏-从0到1-blue?style=for-the-badge" alt="Data Dashboard">
  <img src="https://img.shields.io/badge/license-MIT-green?style=for-the-badge" alt="License">
</p>

<p align="center">
  <b>🖥️ 一个面向零基础学习者的数据可视化大屏实战项目</b>
</p>

---

## 📖 项目简介

**荔枝（Lizhi）** 是一个完全开源的数据可视化大屏项目，致力于帮助每一位开发者**从 0 到 1** 掌握数据大屏的开发全流程。

无论你是：
- 🎓 正在学习前端可视化的学生
- 💼 需要搭建业务大屏的职场新人
- 🔧 想深入了解 ECharts / D3.js / Three.js 的工程师
- 📊 对数据可视化感兴趣的任何学习者

这个项目都将带你一步步走完：**需求分析 → 设计稿 → 数据处理 → 前端实现 → 部署上线** 的完整链路。

> **"授人以鱼不如授人以渔"** — 荔枝不仅给你成品代码，更教你背后的设计思路与实现原理。

---

## 🎯 项目特色

| 特色 | 说明 |
|------|------|
| 🧩 **模块化教学** | 将复杂的大屏拆解为独立模块，逐个击破 |
| 📐 **设计驱动** | 从布局设计到配色方案，完整还原大屏设计过程 |
| 🔄 **真实数据流** | 模拟真实 API 数据请求与 WebSocket 实时推送 |
| 🎨 **多种图表类型** | 柱状图、折线图、饼图、地图、词云、雷达图等全覆盖 |
| 🌓 **响应式适配** | 支持多种屏幕分辨率，自动缩放适配 |
| 🚀 **性能优化** | 大数据量下的渲染优化实战 |
| 📦 **即开即用** | 每个章节提供可独立运行的完整代码 |

---

## 🗺️ 学习路线图

```
第 1 阶段 · 基础入门
├── 01. 数据大屏概述：什么是数据大屏？应用场景有哪些？
├── 02. 技术选型：ECharts vs D3.js vs AntV，我该选哪个？
├── 03. 环境搭建：Node.js + Vite + 项目初始化
└── 04. 屏幕适配：rem/vw/scale 方案对比与实践

第 2 阶段 · 核心技能
├── 05. 布局设计：Flex + Grid 构建大屏骨架
├── 06. 配色体系：从设计稿到 CSS 变量
├── 07. 基础图表：柱状图 · 折线图 · 饼图入门
├── 08. 进阶图表：雷达图 · 散点图 · 漏斗图
├── 09. 地图可视化：中国地图 · 省市下钻
└── 10. 动态效果：动画 · 过渡 · 数据轮播

第 3 阶段 · 实战进阶
├── 11. 实时数据：WebSocket 推送与增量渲染
├── 12. 数据接入：REST API · Mock 数据 · 数据清洗
├── 13. 性能优化：大数据量渲染 · 虚拟列表 · 防抖节流
├── 14. 3D 大屏：Three.js 打造炫酷 3D 效果
├── 15. 打包部署：Nginx 配置 · Docker 容器化
└── 16. 完整案例：从设计稿到上线，复刻一个真实大屏
```

---

## 🚀 快速开始

### 环境要求

- **Node.js** >= 18.0.0
- **npm** >= 9.0.0 或 **pnpm** >= 8.0.0

### 本地运行

```bash
# 1. 克隆项目
git clone https://github.com/<your-username>/lizhi.git

# 2. 进入项目目录
cd lizhi

# 3. 安装依赖
npm install

# 4. 启动开发服务器
npm run dev

# 5. 打开浏览器访问
# http://localhost:5173
```

---

## 📂 项目结构

```
lizhi/
├── docs/                  # 📚 教程文档
│   ├── 01-overview/       #    第1章：大屏概述
│   ├── 02-tech-stack/     #    第2章：技术选型
│   └── ...
├── examples/              # 📦 各章节示例代码
│   ├── 01-hello-world/
│   ├── 02-layout/
│   └── ...
├── src/                   # 🖥️ 完整大屏源码
│   ├── components/        #    通用组件
│   ├── charts/            #    图表组件
│   ├── hooks/             #    自定义 Hooks
│   ├── utils/             #    工具函数
│   └── assets/            #    静态资源
├── public/                # 🌐 静态文件
├── package.json
├── vite.config.ts
└── README.md
```

---

## 🤝 贡献指南

我们非常欢迎社区的贡献！无论你是：

- 🐛 提交 Bug 报告
- 💡 提出新功能建议
- 📝 完善文档
- 🔧 提交代码 PR

请查看 [CONTRIBUTING.md](./CONTRIBUTING.md) 了解详细的贡献流程。

### 贡献者

感谢所有为这个项目做出贡献的朋友！

<a href="https://github.com/<your-username>/lizhi/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=<your-username>/lizhi" />
</a>

---

## 📄 开源协议

本项目基于 **MIT License** 开源，详见 [LICENSE](./LICENSE) 文件。

---

## 🌟 Star 历史

[![Star History Chart](https://api.star-history.com/svg?repos=<your-username>/lizhi&type=Date)](https://star-history.com/#<your-username>/lizhi&Date)

---

## 📮 联系方式

- 📧 Email：coming soon
- 💬 微信交流群：coming soon
- 🐦 知乎专栏：coming soon

---

<p align="center">
  <b>🍈 荔枝 — 让你的第一个数据大屏，一"荔"就通！</b>
</p>

<p align="center">
  <sub>如果这个项目对你有帮助，请给一个 ⭐ Star 支持一下！</sub>
</p>
