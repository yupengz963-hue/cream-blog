---
layout: ../../layouts/post.astro
title: Python 数据分析实战指南
description: 展示代码高亮和表格样式的完整示例
dateFormatted: Mar 3, 2026
category: 数据分析
difficulty: 中级
---

## 数据处理示例

这是一个展示 Python 代码高亮和 Markdown 表格的完整示例。

### Python 代码示例

```python
import pandas as pd
import numpy as np
from sklearn.preprocessing import StandardScaler

# 加载数据
df = pd.read_csv('data.csv')

# 数据清洗
df = df.dropna()
df['date'] = pd.to_datetime(df['date'])

# 特征工程
scaler = StandardScaler()
df['normalized_value'] = scaler.fit_transform(df[['value']])

# 统计分析
print(df.describe())
```

### 数据对比表格

| 指标 | 2024年Q1 | 2024年Q2 | 2024年Q3 | 2024年Q4 | 同比增长 |
|------|---------|---------|---------|---------|--------|
| 总收入 | ¥1,250M | ¥1,380M | ¥1,520M | ¥1,680M | +34.4% |
| 净利润 | ¥180M | ¥210M | ¥245M | ¥290M | +61.1% |
| 用户数 | 2.5M | 2.8M | 3.2M | 3.8M | +52.0% |
| 活跃率 | 68% | 71% | 74% | 76% | +8pp |
| 客单价 | ¥500 | ¥493 | ¥475 | ¥442 | -11.6% |

### 风险评分矩阵

| 风险等级 | 概率 | 影响 | 优先级 | 应对措施 |
|---------|------|------|--------|---------|
| 高风险 | 80% | 严重 | P0 | 立即处理 |
| 中高风险 | 60% | 重大 | P1 | 本周处理 |
| 中风险 | 40% | 中等 | P2 | 本月处理 |
| 低风险 | 20% | 轻微 | P3 | 持续监控 |

### 更多代码示例

```python
# 时间序列分析
def calculate_moving_average(data, window=7):
    """计算移动平均线"""
    return data.rolling(window=window).mean()

# 异常检测
def detect_outliers(data, threshold=3):
    """使用 Z-score 检测异常值"""
    z_scores = np.abs((data - data.mean()) / data.std())
    return data[z_scores > threshold]

# 相关性分析
correlation_matrix = df.corr()
print(correlation_matrix)
```

## 总结

这个示例展示了：
- **代码高亮**：使用 Shiki 的 Nord 深色主题
- **表格样式**：隔行换色、横向滚动、悬停效果
- **文本格式**：链接、强调、列表等多种格式

所有样式都已优化，适合展示大型数据集和复杂代码。
