# Event App

基于 React + TypeScript + Antd 开发的活动展示应用，使用 Ticketmaster API 获取活动数据。

## 技术栈

- 框架：React 18 + TypeScript
- UI 库：Ant Design
- 路由：react-router-dom
- 请求：axios
- 构建工具：Vite
- 时间处理：dayjs

## 环境搭建

1. 安装依赖：`npm install`
2. 启动开发服务器：`npm run dev`
3. 打包项目：`npm run build`

## 功能说明

1. 首页展示 20 条活动列表（网格布局，响应式）；
2. 点击活动卡片跳转到详情页；
3. 详情页展示活动图片、名称、时间、地点等信息；
4. 支持返回列表页。

## API 说明

使用 Ticketmaster Discovery API，使用面试题提供的密钥。
（电脑端（大屏）：一行显示 4 个活动卡片；平板横屏：一行 3 个；平板竖屏：一行 2 个；手机端：一行 1 个（响应式适配，用户体验更好））
