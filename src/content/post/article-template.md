---
layout: ../../layouts/post.astro
title: 数据分析实战示例
description: 这是一个展示新 Frontmatter 格式的示例文章
dateFormatted: Mar 3, 2026
category: 数据分析
difficulty: 中级
---

## 文章内容

这是一个示例文章，展示了新的 Frontmatter 格式。

### 新增字段说明

- **category**: 文章分类（如：数据分析、金融风控、可视化等）
- **difficulty**: 难度系数（初级、中级、高级）

这些字段会在文章列表中显示为标签。

### 使用示例

在你的 Markdown 文件中，可以这样定义：

```yaml
---
layout: ../../layouts/post.astro
title: 你的文章标题
description: 文章描述
dateFormatted: Mar 3, 2026
category: 数据分析
difficulty: 中级
---
```

所有字段都是可选的，如果不需要可以省略。
