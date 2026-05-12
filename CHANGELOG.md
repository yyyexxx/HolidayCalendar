# 更新日志

## 2026-05-12 — 移动端响应式 UI 适配

### 布局
- 主布局在 `lg`（1024px）断点以下从并排切换为垂直堆叠
- 移动端 DetailPanel 改为底部弹出面板，带半透明遮罩、拖拽手柄和滑入动画
- 桌面端保持原有侧边栏布局不变

### 日历
- **DayCell**：移动端 `min-height` 从 72px 缩小至 56px，日期数字和标签文字同步缩小
- **CalendarNav**：移动端按钮、间距、月份标题更紧凑
- **WeekdayHeader**：移动端文字大小和间距缩小
- **HolidayTag**：移动端 `text-[8px]`，桌面端 `text-[10px]`

### 详情面板
- **DetailPanel**：拆分为 `PanelContent` + 响应式容器（`lg+` 为侧边栏，以下为底部弹出）
- **Legend / HolidayCard**：移动端间距微调
- **index.css**：新增 `@keyframes slide-up` 底部弹出动画

### 总结
所有响应式改动均使用 Tailwind `lg:` 前缀，1024px 及以上屏幕行为无变化。
