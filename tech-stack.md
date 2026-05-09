---
layout: default
title: Tech-stack
---

# 技术栈

> Yandu 用什么实现。

---

## 目录

```
docs/tech-stack/
├── AGENTS.md              ← 你在这里
├── build.md               ← 构建系统（electron-vite）
└── electron.md            ← Electron 配置与原生模块
```

---

## 当前技术栈（2026-04-26 回迁后）

- **运行时**：Electron 41.3.0（内置 Node.js）
- **构建工具**：electron-vite 5.0.0（三进程并行构建）
- **前端**：React 18 + Tailwind CSS 4 + shadcn/ui
- **数据库**：better-sqlite3 12.9.0（同步 API，WAL 模式）
- **IPC**：ipcMain.handle + contextBridge + ipcRenderer
- **内嵌浏览器**：Electron `<webview>` 标签

---

## 快速入口

| 你想了解 | 跳转 |
|---------|------|
| electron-vite 怎么配置 | [build.md](build.md) |
| 原生模块怎么 rebuild | [electron.md](electron.md) |
