---
layout: default
title: Jobs
---

# Job Queue / Worker

> 论文入库链路（下载 → 转换 → AI 分析）的异步任务调度。

---

## 目录

```
docs/jobs/
├── AGENTS.md              ← 你在这里
├── architecture.md        ← Job Queue 整体架构
└── executor-guide.md      ← 如何编写新的 Executor
```

---

## 快速入口

| 你想了解 | 跳转 |
|---------|------|
| Job Queue 怎么工作 | [architecture.md](architecture.md) |
| 怎么写新 Executor | [executor-guide.md](executor-guide.md) |
| 状态机定义 | `src/shared/types/entryState.ts` |
| Job 类型 | `src/main/jobs/types.ts` |
| 核心实现 | `src/main/jobs/queue.ts` / `worker.ts` / `repository.ts` |
