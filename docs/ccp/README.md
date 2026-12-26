---
title: 计算机组成原理
permalink: /ccp/
---

# 计算机组成原理

![打好基础推荐学习这本](images/cpp-base.png)

![学有余力可以适当翻看这本](images/cpp-batter.png)

## 知识点

### 计算机引论

- [发展历程](/ccp/ccp-introduction/develop.html)
- [系统层次结构](/ccp/ccp-introduction/system-layer-info.html)
- [性能指标](/ccp/ccp-introduction/performance-metrics.html)

### 数据的表示和运算

- [数制和编码](/ccp/data-represent-compute/number-coding.html)
- [定点数](/ccp/data-represent-compute/fixed-number.html)
- [浮点数](/ccp/data-represent-compute/float-number.html)
- [算术逻辑单元](/ccp/data-represent-compute/arithmetic-logical-unit.html)
- [一些总结](/ccp/data-represent-compute/summary.html)

### 存储系统

- [存储器介绍](/ccp/store-memory/storage-introduce.html)
- [存储器的层次化结构](/ccp/store-memory/storage-layer-structure.html)
- [随机存储器](/ccp/store-memory/ram.html)
- [主存和CPU](/ccp/store-memory/cpu-storage.html)
- [双端口RAM和多模块存储器](/ccp/store-memory/ram-storage.html)
- [高速缓冲存储器](/ccp/store-memory/cache.html)
- [虚拟存储器](/ccp/store-memory/virtual-storage.html)
- [一些总结](/ccp/store-memory/summary.html)

### 指令系统

- [指令格式](/ccp/directive-system/directive-style.html)
- [寻址方式](/ccp/directive-system/address-method.html)
- [指令集](/ccp/directive-system/directive-collection.html)
- [一些总结](/ccp/directive/summary.html)

### 中央处理器

- [CPU的基本介绍](/ccp/cpu/base-introduce.html)
- [指令执行过程](/ccp/cpu/instruct-exec-process.html)
- [数据通路](/ccp/cpu/data-pathways.html)
- [控制器](/ccp/cpu/controller.html)
- [指令流水线](/ccp/cpu/instruct-line.html)
- [一些总结](/ccp/cpu/summary.html)

### 总线

- [总线介绍](/ccp/bus/introduce.html)
- [总线仲裁](/ccp/bus/bus-quorum.html)
- [总线的操作和定时](/ccp/bus/operate-schedule.html)
- [总线标准](/ccp/bus/bus-standard.html)
- [一些总结](/ccp/bus/summary.html)

### 输入输出系统

- [基本概念](/ccp/in-out/base-concept.html)
- [外部设备](/ccp/in-out/outer-equipment.html)
- [输入输出接口](/ccp/in-out/io-interface.html)
- [输入输出方式](/ccp/in-out/io-model.html)
- [一些总结](/ccp/in-out/summary.html)

## 考试大纲

```mindmap
root(计算机组成原理考试大纲)
    (计算机系统概述)
    (数据的表示和运算)
    (存储器层次结构)
    (指令系统)
    (中央处理器)
    (总线和输入/输出系统)
```

> 依据教育部教育考试院编《2027 年全国硕士研究生招生考试计算机学科专业基础考试大纲》。以下为计算机组成原理部分完整考查内容，分值 **45 分**。

### 考查目标

1. 掌握单处理器计算机系统中主要部件的工作原理、组成结构以及相互连接方式。
2. 掌握指令集体系结构的基本知识和基本实现方法，对计算机硬件相关问题进行分析，并能够对相关部件进行设计。
3. 理解计算机系统的整机概念，能够综合运用计算机组成的基本原理和基本方法，对高级编程语言（C 语言）程序中的相关问题进行分析，具备软硬件协同分析和设计能力。

::: tip 2027 版变化
2027 版仅将第 2 条中「基本实现方法。」的句号改为逗号，考查要求与 2026 版完全一致。
:::

### 考查内容

#### 一、计算机系统概述

（一）计算机系统层次结构

1. 计算机系统的基本组成
2. 计算机硬件的基本结构
3. 计算机软件和硬件的关系
4. 计算机系统的工作原理：「存储程序」工作方式，高级语言程序与机器语言程序之间的转换，程序和指令的执行过程。

（二）计算机性能指标：吞吐量、响应时间；CPU 时钟周期、主频、CPI、CPU 执行时间；MIPS、MFLOPS、GFLOPS、TFLOPS、PFLOPS、EFLOPS、ZFLOPS。

对应笔记：[发展历程](/ccp/ccp-introduction/develop.html)、[系统层次结构](/ccp/ccp-introduction/system-layer-info.html)、[性能指标](/ccp/ccp-introduction/performance-metrics.html)

#### 二、数据的表示和运算

（一）数制与编码

1. 进位计数制及其数据之间的相互转换
2. 定点数的编码表示

（二）运算方法和运算电路

1. 基本运算部件：加法器，算术逻辑部件（ALU）。
2. 加/减运算：补码加/减运算器，标志位的生成。
3. 乘/除运算：乘/除法运算的基本原理，乘法电路和除法电路的基本结构。

（三）整数的表示和运算

1. 无符号整数的表示和运算
2. 带符号整数的表示和运算

（四）浮点数的表示和运算

1. 浮点数的表示：IEEE 754 标准。
2. 浮点数的加/减运算

对应笔记：[数制和编码](/ccp/data-represent-compute/number-coding.html)、[定点数](/ccp/data-represent-compute/fixed-number.html)、[浮点数](/ccp/data-represent-compute/float-number.html)、[算术逻辑单元](/ccp/data-represent-compute/arithmetic-logical-unit.html)

#### 三、存储器层次结构

（一）存储器的分类

（二）层次化存储器的基本结构

（三）半导体随机存取存储器

1. SRAM 存储器
2. DRAM 存储器
3. Flash 存储器

（四）主存储器

1. DRAM 芯片和内存条
2. 多模块存储器
3. 主存和 CPU 之间的连接

（五）外部存储器

1. 磁盘存储器
2. 固态硬盘（SSD）

（六）高速缓冲存储器（Cache）

1. Cache 的基本原理
2. Cache 和主存之间的映射方式
3. Cache 中主存块的替换算法
4. Cache 写策略

（七）虚拟存储器

1. 虚拟存储器的基本概念
2. 页式虚拟存储器：基本原理，页表，地址转换，TLB（快表）。
3. 段式虚拟存储器的基本原理
4. 段页式虚拟存储器的基本原理

对应笔记：[存储器介绍](/ccp/store-memory/storage-introduce.html)、[层次化结构](/ccp/store-memory/storage-layer-structure.html)、[随机存储器](/ccp/store-memory/ram.html)、[主存和CPU](/ccp/store-memory/cpu-storage.html)、[双端口RAM和多模块存储器](/ccp/store-memory/ram-storage.html)、[高速缓冲存储器](/ccp/store-memory/cache.html)、[虚拟存储器](/ccp/store-memory/virtual-storage.html)

#### 四、指令系统

（一）指令系统的基本概念

（二）指令格式

（三）寻址方式

（四）数据的对齐和大/小端存放方式

（五）CISC 和 RISC 的基本概念

（六）高级语言程序与机器级代码之间的对应

1. 编译器、汇编器和链接器的基本概念
2. 选择结构语句的机器级表示
3. 循环结构语句的机器级表示
4. 过程（函数）调用对应的机器级表示

对应笔记：[指令格式](/ccp/directive-system/directive-style.html)、[寻址方式](/ccp/directive-system/address-method.html)、[指令集](/ccp/directive-system/directive-collection.html)

#### 五、中央处理器（CPU）

（一）CPU 的功能和基本结构

（二）指令执行过程

（三）数据通路的功能和基本结构

（四）控制器的功能和工作原理

（五）异常和中断机制

1. 异常和中断的基本概念
2. 异常和中断的分类
3. 异常和中断的检测与响应

（六）指令流水线

1. 指令流水线的基本概念
2. 指令流水线的基本实现
3. 结构冒险、数据冒险和控制冒险的处理
4. 超标量和动态流水线的基本概念

（七）多处理器基本概念

1. SISD、SIMD、MIMD、向量处理器的基本概念
2. 硬件多线程的基本概念
3. 多核（multi-core）处理器的基本概念
4. 共享内存多处理器（SMP）的基本概念

对应笔记：[CPU的基本介绍](/ccp/cpu/base-introduce.html)、[指令执行过程](/ccp/cpu/instruct-exec-process.html)、[数据通路](/ccp/cpu/data-pathways.html)、[控制器](/ccp/cpu/controller.html)、[指令流水线](/ccp/cpu/instruct-line.html)

#### 六、总线和输入/输出系统

（一）总线

1. 总线的基本概念
2. 总线的组成及性能指标
3. 总线事务和定时

（二）I/O 接口（I/O 控制器）

1. I/O 接口的功能和基本结构
2. I/O 端口及其编址

（三）I/O 方式

1. 程序查询方式
2. 程序中断方式：中断的基本概念，中断响应过程，中断处理过程，多重中断和中断屏蔽的概念。
3. DMA 方式：DMA 控制器的组成，DMA 传送过程。

对应笔记：[总线介绍](/ccp/bus/introduce.html)、[总线仲裁](/ccp/bus/bus-quorum.html)、[总线的操作和定时](/ccp/bus/operate-schedule.html)、[总线标准](/ccp/bus/bus-standard.html)、[输入输出系统](/ccp/in-out/base-concept.html)、[输入输出方式](/ccp/in-out/io-model.html)

### 复习重点

- 数据的表示和运算、存储器层次结构、CPU 是分值最集中的三大块，Cache 映射与地址计算、指令流水线、数据通路属于必考内容。
- 总线部分只考基本概念、性能指标、总线事务和定时；I/O 方式重点掌握程序查询、程序中断和 DMA。
- 大纲没有单列总线仲裁、I/O 通道、RAID 等内容，复习时以本页大纲条目为准即可。

## 参考资料

- 《计算机组成原理》 第二版 唐朔飞
- 《计算机组成原理考研复习指导》王道论坛
