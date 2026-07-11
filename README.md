# 工时助手

完全离线的个人考勤与工资管理 PWA，使用 IndexedDB 保存数据，所有日期按北京时间处理。支持工时登记、月历、工资计算、深浅色主题、JSON 备份恢复、Excel 与 PDF 导出。

## 运行

使用任意静态 HTTP 服务打开 `gongshi-helper` 目录，例如 VS Code Live Server，或运行 `python -m http.server 8080` 后访问 `http://localhost:8080`。首次访问后可安装为 PWA，后续离线可用。

## 本地依赖

第三方库位于 `assets/vendor/`：SheetJS、jsPDF、Chart.js。它们必须随项目一同保留，以保证离线导出与统计图可用。

## 数据与后续联网

数据服务统一位于 `js/services/`。未来版本可替换 `sync-service.js` 的离线适配器为 Supabase、Firebase 或 REST 后端，而不改变页面层。
