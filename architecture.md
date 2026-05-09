---
layout: default
title: Architecture
---

# 架构设计

> 系统怎么组织、各模块如何协作。

---

## 目录

```
docs/architecture/
├── AGENTS.md              ← 你在这里
├── ipc.md                 ← IPC 架构：集中注册 + 事件桥接
├── database.md            ← 数据库层：同步 API + 类型包装
├── webview.md             ← `<webview>` 内嵌浏览器
├── window.md              ← 无边框窗口 + 自定义标题栏
├── workspace.md           ← Workspace 多 Pane 分屏系统
├── window-context.md      ← WindowContextService + Agent 窗口感知
├── execution-adapter.md   ← ExecutionAdapter 统一执行接口
├── window-manager.md      ← WindowManager 多窗口支持
└── concerns.md            ← 值得关注的问题区域
```

---

## 快速入口

| 你想了解 | 跳转 |
|---------|------|
| IPC 如何通信 | [ipc.md](ipc.md) |
| 数据库怎么用 | [database.md](database.md) |
| 内嵌浏览器机制 | [webview.md](webview.md) |
| 窗口怎么管理 | [window.md](window.md) |
| Pane 分屏怎么工作 | [workspace.md](workspace.md) |
| Agent 如何感知窗口 | [window-context.md](window-context.md) |
| 工具执行接口 | [execution-adapter.md](execution-adapter.md) |
| 多窗口拖出/恢复 | [window-manager.md](window-manager.md) |
| 当前已知问题 | [concerns.md](concerns.md) |

---

## 核心原则

- **IPC 集中注册**：所有 handler 在 `register-handlers.ts` 统一映射
- **仓库事件桥接**：数据层不直接调用 Electron API，通过回调解耦
- **同步数据库**：better-sqlite3 同步 API，WAL 模式
- **递归布局**：Workspace 用递归树表达 pane/split 关系
- **状态分离**：WorkspaceStateContext（频繁变）与 WorkspaceActionsContext（引用稳定）拆分
