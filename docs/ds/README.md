---
title: 数据结构
permalink: /ds/
---

# 数据结构

![打好基础推荐学习这本](images/ds-base.png)

![学有余力可以适当翻看这本](images/ds-better.png)

## 知识点

### 基础入门

- [基本概念](/ds/introduction-basic-concepts.html)
- [三要素](/ds/introduction-three-elements.html)
- [算法和算法评价](/ds/introduction-algorithm-evaluation.html)

### 线性表

- [基础概念和操作](/ds/linear-table/basic-concepts.html)
- [顺序表示](/ds/linear-table/sequential-representation.html)
- [链式表示](/ds/linear-table/chained-representation.html)
- [一些总结](/ds/linear-table/summary.html)

### 栈

- [基本概念和操作](/ds/stack-queue/stack-basic-concepts.html)
- [顺序存储结构](/ds/stack-queue/stack-sequential-storage.html)
- [链式存储结构](/ds/stack-queue/stack-chained-storage.html)

### 队列

- [基本概念和操作](/ds/stack-queue/queue-basic-concepts.html)
- [顺序存储结构](/ds/stack-queue/queue-sequential-storage.html)
- [链式存储结构](/ds/stack-queue/queue-chained-storage.html)
- [栈VS队列补充](/ds/stack-queue/stack-vs-queue.html)
- [数组与矩阵存储](/ds/stack-queue/array-storage.html)

### 串

- [基本概念](/ds/string/base-concept.html)
- [简单的模式匹配](/ds/string/simple-pattern-matching.html)
- [KMP 算法](/ds/string/kmp.html)
- [一些总结](/ds/string/summary.html)

### 树和二叉树

- [基本概念](/ds/tree/base-concept.html)
- [二叉树](/ds/tree/binary-tree.html)
- [二叉树的遍历](/ds/tree/binary-tree-traverse.html)
- [线索二叉树](/ds/tree/threaded-binary-tree.html)
- [树和森林](/ds/tree/tree-forest.html)
- [树的应用](/ds/tree/tree-application.html)
- [一些总结](/ds/tree/summary.html)

### 图论

- [基本概念](/ds/graph/base-concept.html)
- [图的存储](/ds/graph/store.html)
- [图的遍历](/ds/graph/traverse.html)
- [图的应用](/ds/graph/apply.html)
- [一些总结](/ds/graph/summary.html)

### 查找

- [基本概念](/ds/search-algorithm/base-concept.html)
- [顺序查找](/ds/search-algorithm/order-search.html)
- [折半查找](/ds/search-algorithm/binary-search.html)
- [B树和B+树](/ds/search-algorithm/balance-tree.html)
- [散列表](/ds/search-algorithm/hash-table.html)
- [一些总结](/ds/search-algorithm/summary.html)

### 排序

- [基本概念](/ds/sort-algorithm/base-concept.html)
- [插入排序](/ds/sort-algorithm/insert-sort.html)
- [交换排序](/ds/sort-algorithm/swap-sort.html)
- [选择排序](/ds/sort-algorithm/select-sort.html)
- [归并排序](/ds/sort-algorithm/merge-sort.html)
- [基数排序](/ds/sort-algorithm/radix-sort.html)
- [外部排序](/ds/sort-algorithm/outer-sort.html)
- [一些总结](/ds/sort-algorithm/summary.html)

## 考试大纲

```mindmap
root(数据结构考试大纲)
    (基本概念)
    (线性表)
    (栈、队列和数组)
    (树与二叉树)
    (图)
    (查找)
    (排序)
```

> 依据教育部教育考试院编《2027 年全国硕士研究生招生考试计算机学科专业基础考试大纲》。以下为数据结构部分完整考查内容，分值 **45 分**。

### 考查目标

1. 掌握数据结构的基本概念、基本原理和基本方法。
2. 掌握数据的逻辑结构、存储结构及基本操作的实现，能够对算法进行基本的时间复杂度与空间复杂度的分析。
3. 能够运用数据结构的基本原理和方法进行问题的分析与求解，具备采用 C 或 C++ 语言设计与实现算法的能力。

### 考查内容

#### 一、基本概念

（一）数据结构的基本概念

（二）算法的基本概念

对应笔记：[基本概念](/ds/introduction-basic-concepts.html)、[三要素](/ds/introduction-three-elements.html)、[算法和算法评价](/ds/introduction-algorithm-evaluation.html)

#### 二、线性表

（一）线性表的基本概念

（二）线性表的实现

1. 顺序存储
2. 链式存储

（三）线性表的应用

对应笔记：[基础概念和操作](/ds/linear-table/basic-concepts.html)、[顺序表示](/ds/linear-table/sequential-representation.html)、[链式表示](/ds/linear-table/chained-representation.html)

#### 三、栈、队列和数组

（一）栈和队列的基本概念

（二）栈和队列的顺序存储结构

（三）栈和队列的链式存储结构

（四）多维数组的存储

（五）特殊矩阵的压缩存储

（六）栈、队列和数组的应用

对应笔记：[栈](/ds/stack-queue/stack-basic-concepts.html)、[队列](/ds/stack-queue/queue-basic-concepts.html)、[栈VS队列补充](/ds/stack-queue/stack-vs-queue.html)、[数组与矩阵存储](/ds/stack-queue/array-storage.html)

#### 四、树与二叉树

（一）树的基本概念

（二）二叉树

1. 二叉树的定义及其主要特性
2. 二叉树的顺序存储结构和链式存储结构
3. 二叉树的遍历
4. 线索二叉树的基本概念和构造

（三）树、森林

1. 树的存储结构
2. 森林与二叉树的转换
3. 树和森林的遍历

（四）树与二叉树的应用

1. 哈夫曼（Huffman）树和哈夫曼编码
2. 并查集及其应用
3. 堆及其应用

对应笔记：[基本概念](/ds/tree/base-concept.html)、[二叉树](/ds/tree/binary-tree.html)、[二叉树的遍历](/ds/tree/binary-tree-traverse.html)、[线索二叉树](/ds/tree/threaded-binary-tree.html)、[树和森林](/ds/tree/tree-forest.html)、[树的应用](/ds/tree/tree-application.html)

#### 五、图

（一）图的基本概念

（二）图的存储及基本操作

1. 邻接矩阵
2. 邻接表
3. 邻接多重表、十字链表

（三）图的遍历

1. 深度优先搜索
2. 广度优先搜索

（四）图的基本应用

1. 最小（代价）生成树
2. 最短路径
3. 拓扑排序
4. 关键路径

对应笔记：[基本概念](/ds/graph/base-concept.html)、[图的存储](/ds/graph/store.html)、[图的遍历](/ds/graph/traverse.html)、[图的应用](/ds/graph/apply.html)

#### 六、查找

（一）查找的基本概念

（二）顺序查找法

（三）分块查找法

（四）折半查找法

（五）树形查找

1. 二叉搜索树
2. 平衡二叉树
3. 红黑树

（六）B 树及其基本操作、B+ 树的基本概念

（七）散列（hash）表

（八）字符串模式匹配

（九）查找算法的分析及应用

对应笔记：[基本概念](/ds/search-algorithm/base-concept.html)、[顺序查找](/ds/search-algorithm/order-search.html)、[折半查找](/ds/search-algorithm/binary-search.html)、[B树和B+树](/ds/search-algorithm/balance-tree.html)、[散列表](/ds/search-algorithm/hash-table.html)、[KMP 算法](/ds/string/kmp.html)

#### 七、排序

（一）排序的基本概念

（二）直接插入排序

（三）折半插入排序

（四）起泡排序（bubble sort）

（五）简单选择排序

（六）希尔排序（shell sort）

（七）快速排序

（八）堆排序

（九）二路归并排序（merge sort）

（十）基数排序

（十一）外部排序

（十二）排序算法的分析与应用

对应笔记：[排序](/ds/sort-algorithm/base-concept.html)、[插入排序](/ds/sort-algorithm/insert-sort.html)、[交换排序](/ds/sort-algorithm/swap-sort.html)、[选择排序](/ds/sort-algorithm/select-sort.html)、[归并排序](/ds/sort-algorithm/merge-sort.html)、[基数排序](/ds/sort-algorithm/radix-sort.html)、[外部排序](/ds/sort-algorithm/outer-sort.html)

### 复习重点

- 线性表、树与二叉树、图、查找、排序是主干；应用题常考算法设计与复杂度分析，需具备用 C 或 C++ 手写代码的能力。
- 时间复杂度、空间复杂度的推导要写清基本操作次数，不能只写结论。
- 红黑树、并查集、堆及其应用属于大纲明确列出的考点，近年选择题频率上升。

## 参考资料

- 《数据结构》严蔚敏著
- 《数据结构考研复习指导》王道论坛
