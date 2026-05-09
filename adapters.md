---
layout: default
title: Adapters
---

# 适配器

> 外部服务集成与下载策略。

---

## 目录

```
docs/adapters/
├── AGENTS.md              ← 你在这里
└── download.md            ← FeedAdapter 下载策略与 resolveDownload 接口
```

---

## 快速入口

| 你想了解 | 跳转 |
|---------|------|
| FeedAdapter 如何解析下载链接 | [download.md](download.md) |
| 适配器注册表 | `src/main/feeds/FeedAdapterRegistry.ts` |
| arXiv 适配器 | `src/main/feeds/adapters/ArxivFeedAdapter.ts` |
| RSS 适配器 | `src/main/feeds/adapters/RssFeedAdapter.ts` |
