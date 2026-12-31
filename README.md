<div align="center">
    <p>
        <img alt="408CSFamily Logo" width="240" src="https://cdn.statically.io/gh/142vip/cdn_service@main/apps/408/logo-408.png" style="text-align: center;">
    </p>
    <p style="font-size: 30px">
        <strong>✨计算机408全家桶✨</strong>
    </p>
</div>

<div align="center">
    <div id="wechat">
        <a href="#we-media-container">
            <img alt="作者: 储凡" src="https://img.shields.io/badge/公众号-储凡-8A2BE2.svg" style="text-align: center;">
        </a>
    </div>
    <div id="deploy-platform">
        <a
          href="https://408-family.netlify.app"
          target="_blank"
          style="padding: 5px"
        >
            <img
            alt="Netlify"
            src="https://api.netlify.com/api/v1/badges/75a7251a-f873-4aff-b387-6449ca241ef7/deploy-status"
            >
        </a>
        <a
          href="https://408.142vip.cn"
          target="_blank"
          style="padding: 5px"
        >
            <img
            alt="408CS 官网"
            src="https://img.shields.io/badge/408CS-官网-0288D1.svg"
            >
        </a>
    </div>
    <div id="repo-info">
        <img alt="code size" src="https://img.shields.io/github/languages/code-size/142vip/408CSFamily" style="padding: 5px">
        <img alt="release version" src="https://img.shields.io/github/v/release/142vip/408CSFamily" style="padding: 5px">
        <img alt="repo size" src="https://img.shields.io/github/repo-size/142vip/408CSFamily" style="padding: 5px">
    </div>
    <div id="repo-link">
        <a href="https://github.com/142vip/408CSFamily" target="_blank" style="padding: 5px">GitHub</a>
        |
        <a href="https://gitee.com/chufan443/408CSFamily" target="_blank" style="padding: 5px">Gitee</a>
    </div>
</div>

<!-- #region study-intro -->

## 写最前面

我把这份笔记叫作 `408CSFamily`，也就是计算机专业课的「全家桶」。408 是考研科目「计算机学科专业基础」的代码，考的是数据结构、操作系统、计算机组成原理和计算机网络。备考时要算的缓存命中率、要画的 TCP 时序图，工作以后排查性能问题时还会碰到。

这些笔记大多来自我自己的学习记录和资料整理。上班以后，能坐下来一口气读完一章的时间不多。我习惯把一道没做对的题留到第二天，先不翻答案，看看自己到底卡在哪一步。发现题目或推导有误，欢迎在仓库提 Issue 或 Pull Request，记得附上年份、题号或文章标题。

**阅读之前必看：**

- 用 `Ctrl + F`（macOS 用 `Command + F`）查找本页内容，跨章节查找用右上角的搜索框。大纲版和公众号版只列条目，读正文请看[站点版](https://408.142vip.cn/learning-path/site.html)。
- 建议先学**数据结构**，再交叉复习**操作系统**和**计算机组成原理**，最后学**计算机网络**。
- **抓大放小，先易后难，反复练习。** 看懂解析后，把答案遮住再算一遍。换个条件还能做对，才算真正掌握。

<!-- #endregion study-intro -->

<!-- #region quick-start -->

## 在线浏览

- 408CS 官网：<https://408.142vip.cn>

> 主站访问较慢或打不开时，可以使用以下托管地址

- Netlify 备用：<https://408-family.netlify.app>

## 学习资料

### 电子书 PDF

- 数据结构 2019：<https://pan.baidu.com/s/18x8AIfOkZxz197eY7HLRMg> 密码：euja
- 计算机组成原理 2019：<https://pan.baidu.com/s/1DiOBJMt9ZnZ6GK4CRCETJg> 密码：wic5
- 计算机网络 2019：<https://pan.baidu.com/s/1mmIZDugwY5YyytzIJoGQFw> 密码：dpkb
- 操作系统 2019：<https://pan.baidu.com/s/1gzuUqq09xqi8wQ8JJRF69g> 密码：o9b3

### 学习视频

> 不是王道工作人员，也不做任何推销。看书不太直观时，可以配合王道官方视频学习；如果链接失效，可以直接去 B 站搜索。

- [数据结构](https://www.bilibili.com/video/BV1b7411N798)
- [计算机组成原理](https://www.bilibili.com/video/BV1BE411D7ii)
- [操作系统](https://www.bilibili.com/video/BV1YE411D7nH)
- [计算机网络](https://www.bilibili.com/video/BV19E411D78Q)

## 数据结构

> 参考资料：
>
> - 《数据结构》严蔚敏著
> - 《大话数据结构》程杰著
> - 《数据结构考研复习指导》王道论坛

### 基础入门

- [基础概念](docs/ds/基础入门/1.基本概念.md)
- [数据结构三要素](docs/ds/基础入门/2.三要素.md)
- [算法与算法评价](docs/ds/基础入门/3.算法和算法评价.md)

### 线性表

- [基础概念和基本操作](docs/ds/线性表/1.基础概念和操作.md)
- [线性表的顺序表示](docs/ds/线性表/2.顺序表示.md)
- [线性表的链式表示](docs/ds/线性表/3.链式表示.md)
- [顺序表和链表的比较](docs/ds/线性表/4.总结.md)
- [存储结构的选取](docs/ds/线性表/4.总结.md)
- [知识补充](docs/ds/线性表/4.总结.md)

### 栈

- [基本概念和操作](docs/ds/栈和队列/1.栈的基本概念和基本操作.md)
- [顺序存储结构](docs/ds/栈和队列/2.栈的顺序存储结构.md)
- [链式存储结构](docs/ds/栈和队列/3.栈的链式存储结构.md)

### 队列

- [基本概念和操作](docs/ds/栈和队列/4.队列的基本概念和操作.md)
- [顺序存储结构](docs/ds/栈和队列/5.队列的顺序存储结构.md)
- [链式存储结构](docs/ds/栈和队列/6.队列的链式存储结构.md)
- [栈VS队列补充](docs/ds/栈和队列/7.栈VS队列补充.md)
- [数组与矩阵存储](docs/ds/栈和队列/8.数组与矩阵存储.md)

### 串

- [基本概念](docs/ds/串/1.基本概念.md)
- [简单的模式匹配](docs/ds/串/2.简单的模式匹配.md)
- [KMP算法](docs/ds/串/3.KMP算法.md)
- [一些总结](docs/ds/串/4.总结.md)

### 树和二叉树

- [基本概念](docs/ds/树和二叉树/1.基本概念.md)
- [二叉树](docs/ds/树和二叉树/2.二叉树.md)
- [二叉树的遍历](docs/ds/树和二叉树/3.二叉树的遍历.md)
- [线索二叉树](docs/ds/树和二叉树/4.线索二叉树.md)
- [树和森林](docs/ds/树和二叉树/5.树和森林.md)
- [树的应用](docs/ds/树和二叉树/6.树的应用.md)
- [一些总结](docs/ds/树和二叉树/7.总结.md)

### 图论

- [基本概念](docs/ds/图论/1.基本概念.md)
- [图的存储](docs/ds/图论/2.图的存储.md)
- [图的遍历](docs/ds/图论/3.图的遍历.md)
- [图的应用](docs/ds/图论/4.图的应用.md)
- [一些总结](docs/ds/图论/5.总结.md)

### 查找

- [基本概念](docs/ds/查找/1.基本概念.md)
- [顺序查找](docs/ds/查找/2.顺序查找.md)
- [折半查找](docs/ds/查找/3.折半查找.md)
- [B树和B+树](docs/ds/查找/4.B树和B+树.md)
- [散列表](docs/ds/查找/5.散列表.md)
- [一些总结](docs/ds/查找/6.总结.md)

### 排序

- [基本概念](docs/ds/排序/1.基本概念.md)
- [插入排序](docs/ds/排序/2.插入排序.md)
- [交换排序](docs/ds/排序/3.交换排序.md)
- [选择排序](docs/ds/排序/4.选择排序.md)
- [归并排序](docs/ds/排序/5.归并排序.md)
- [基数排序](docs/ds/排序/6.基数排序.md)
- [外部排序](docs/ds/排序/7.外部排序.md)
- [一些总结](docs/ds/排序/8.总结.md)

## 计算机操作系统

> 参考资料：
>
> - 《计算机操作系统》第四版 汤小丹、梁红兵、汤子瀛著
> - 《操作系统考研复习指导》王道论坛

### 系统概述

- [引论](docs/os/系统概述/1.操作系统引论.md)
- [发展和分类](docs/os/系统概述/2.发展和分类.md)
- [运行环境](docs/os/系统概述/3.运行环境.md)
- [体系结构](docs/os/系统概述/4.体系结构.md)

### 进程管理

- [进程和线程](docs/os/进程管理/1.进程和线程.md)
- [处理机调度](docs/os/进程管理/2.处理机调度.md)
- [进程同步](docs/os/进程管理/3.进程同步.md)
- [死锁](docs/os/进程管理/4.死锁.md)
- [一些总结](docs/os/进程管理/5.一些总结.md)

### 内存管理

- [引论](docs/os/内存管理/1.引论.md)
- [虚拟内存](docs/os/内存管理/2.虚拟内存.md)
- [一些总结](docs/os/内存管理/3.一些总结.md)

### 文件管理

- [基本概念](docs/os/文件管理/1.基本概念.md)
- [文件系统](docs/os/文件管理/2.文件系统.md)
- [磁盘管理](docs/os/文件管理/3.磁盘管理.md)
- [一些总结](docs/os/文件管理/4.一些总结.md)

### 输入、输出管理

- [基本概述](docs/os/输入、输出管理/1.基本概述.md)
- [核心子系统](docs/os/输入、输出管理/2.核心子系统.md)
- [高速缓存和缓冲区](docs/os/输入、输出管理/3.高速缓存和缓冲区.md)
- [一些总结](docs/os/输入、输出管理/4.一些总结.md)

## 计算机组成原理

> 参考资料：
>
> - 《计算机组成原理》第二版 唐朔飞
> - 《计算机组成原理考研复习指导》王道论坛

### 计算机引论

- [发展历程](docs/ccp/计算机引论/发展历程.md)
- [系统层次结构](docs/ccp/计算机引论/系统层次结构.md)
- [性能指标](docs/ccp/计算机引论/性能指标.md)

### 数据的表示和运算

- [数制和编码](docs/ccp/数据的表示和运算/数制和编码.md)
- [定点数](docs/ccp/数据的表示和运算/定点数.md)
- [浮点数](docs/ccp/数据的表示和运算/浮点数.md)
- [算术逻辑单元](docs/ccp/数据的表示和运算/算术逻辑单元.md)
- [一些总结](docs/ccp/数据的表示和运算/一些总结.md)

### 存储系统

- [存储器介绍](docs/ccp/存储系统/存储器介绍.md)
- [存储器的层次化结构](docs/ccp/存储系统/存储器的层次化结构.md)
- [随机存储器](docs/ccp/存储系统/随机存储器.md)
- [主存和CPU](docs/ccp/存储系统/主存和CPU.md)
- [双端口RAM和多模块存储器](docs/ccp/存储系统/双端口RAM和多模块存储器.md)
- [高速缓冲存储器](docs/ccp/存储系统/高速缓冲存储器.md)
- [虚拟存储器](docs/ccp/存储系统/虚拟存储器.md)
- [一些总结](docs/ccp/存储系统/一些总结.md)

### 指令系统

- [指令格式](docs/ccp/指令系统/指令格式.md)
- [寻址方式](docs/ccp/指令系统/寻址方式.md)
- [指令集](docs/ccp/指令系统/指令集.md)
- [一些总结](docs/ccp/指令系统/一些总结.md)

### 中央处理器

- [CPU的基本介绍](docs/ccp/中央处理器/CPU的基本介绍.md)
- [指令执行过程](docs/ccp/中央处理器/指令执行过程.md)
- [数据通路](docs/ccp/中央处理器/数据通路.md)
- [控制器](docs/ccp/中央处理器/控制器.md)
- [指令流水线](docs/ccp/中央处理器/指令流水线.md)
- [一些总结](docs/ccp/中央处理器/一些总结.md)

### 总线

- [总线介绍](docs/ccp/总线/总线介绍.md)
- [总线仲裁](docs/ccp/总线/总线仲裁.md)
- [总线的操作和定时](docs/ccp/总线/总线的操作和定时.md)
- [总线标准](docs/ccp/总线/总线标准.md)
- [一些总结](docs/ccp/总线/一些总结.md)

### 输入输出系统

- [基本概念](docs/ccp/输入输出系统/基本概念.md)
- [外部设备](docs/ccp/输入输出系统/外部设备.md)
- [输入输出接口](docs/ccp/输入输出系统/输入输出接口.md)
- [输入输出方式](docs/ccp/输入输出系统/输入输出方式.md)
- [一些总结](docs/ccp/输入输出系统/一些总结.md)

## 计算机网络

> 参考资料：
>
> - 《计算机网络》第七版 谢希仁著
> - 《计算机网络考研复习指导》王道论坛

### 体系结构

- [基本介绍](docs/cn/体系结构/1.引论.md)
- [体系结构与参考模型](docs/cn/体系结构/2.体系结构与参考模型.md)

### 物理层

- [通信基础](docs/cn/物理层/1.通信基础.md)
- [传输介质](docs/cn/物理层/2.传输介质.md)
- [物理层设备](docs/cn/物理层/3.物理层设备.md)
- [一些总结](docs/cn/物理层/4.总结.md)

### 数据链路层

- [基本功能](docs/cn/数据链路层/1.通信基础.md)
- [组帧](docs/cn/数据链路层/2.组帧.md)
- [差错控制](docs/cn/数据链路层/3.差错控制.md)
- [流量控制&可靠传输](docs/cn/数据链路层/4.流量控制&可靠传输.md)
- [介质访问控制](docs/cn/数据链路层/5.介质访问控制.md)
- [局域网](docs/cn/数据链路层/6.局域网.md)
- [广域网](docs/cn/数据链路层/7.广域网.md)
- [通信设备](docs/cn/数据链路层/7.通信设备.md)
- [一些总结](docs/cn/数据链路层/8.总结.md)

### 网络层

- [基本功能](docs/cn/网络层/1.基本功能.md)
- [路由算法](docs/cn/网络层/2.路由算法.md)
- [路由协议](docs/cn/网络层/3.路由协议.md)
- [IPv4](docs/cn/网络层/4.IPV4.md)
- [IPv6](docs/cn/网络层/5.IPV6.md)
- [IP组播&移动IP](docs/cn/网络层/6.IP组播&移动IP.md)
- [网络层设备](docs/cn/网络层/7.网络层设备.md)
- [一些总结](docs/cn/网络层/8.总结.md)

### 传输层

- [提供的服务](docs/cn/传输层/1.提供的服务.md)
- [UDP协议](docs/cn/传输层/2.UDP协议.md)
- [TCP协议](docs/cn/传输层/3.TCP协议.md)
- [一些总结](docs/cn/传输层/4.总结.md)

### 应用层

- [应用模型](docs/cn/应用层/1.应用模型.md)
- [DNS](docs/cn/应用层/2.DNS.md)
- [FTP](docs/cn/应用层/3.FTP.md)
- [电子邮件](docs/cn/应用层/4.电子邮件.md)
- [HTTP](docs/cn/应用层/4.HTTP.md)
- [一些总结](docs/cn/应用层/5.总结.md)

<!-- #endregion quick-start -->

## 本地预览与发布

本站使用 `@142vip/vuepress@0.0.1-alpha.37` 提供的 `vuepress` 命令，无需全局安装。请在仓库根目录运行，文章地址由各页的 `permalink` 决定。

```sh
./scripts/ci
pnpm dev
```

打开 <http://localhost:7200/>。保存文章后，正文和搜索索引会自动更新，无需手动设置 `hotReload`。修改 `vuepress.config.ts` 或它导入的配置文件时，开发服务会自动重启。导航和侧栏在 `.vuepress/config/sidebar.ts` 中维护，年份菜单按启动时读取的试卷文件生成，新增整卷后重启预览。

`pnpm build` 构建根路径版本，`pnpm build:proxy` 构建仓库子路径版本。除学习路线站点版外，正文链接写成站内永久地址，不加仓库名；例如 `/quick-start.html` 会随部署路径自动补上前缀。只发布 `.vuepress/dist/`，不要把变更记录和审校笔记放进公开目录。

## 维护学习路线

四科和历年真题按 `learning-path/outline.md` 排列。`site.md` 使用官网绝对地址，例如 `https://408.142vip.cn/past-exams/2026.html`。`wechat.md` 暂时保留纯文字。学习路线页的四张导图从大纲读取内容：二级标题写科目和分值，三级标题写章节，无序列表写考点。修改后检查章节展开、收起和全屏显示，无需另写 Mermaid 源码。

## 编写知识点

- 表格默认居中。文字较多时，在表前单独加一行 `<!-- vip-table align=left fixed-first -->`，横向滚动时仍能看到第一列。示例见[数组与矩阵存储](docs/ds/栈和队列/8.数组与矩阵存储.md)。
- 流程图和时序图写在 `mermaid` 代码块中。核对明暗模式、手机全屏和缩放，示例见[操作系统引论](docs/os/系统概述/1.操作系统引论.md)。
- 已有实现直接引用，例如 `@[code ts](@ds/ts/sort/RadixSort.ts)` 对应 `code/ds/ts/sort/RadixSort.ts`。修改示例后运行该文件，再检查正文中的输出。

## 真题校对

修改整卷或章节练习后，在仓库根目录运行 `node scripts/check-exams.mjs`。脚本按年份和题号检查题量、选项、参考答案、解析和本地题图，并比对同一题在章节和整卷中的内容。脚本不判断解题过程是否正确。

题干用正文排版，只有电路、拓扑等必要图示单独插图。题目与配套解析不一致时，在核算记录中说明取舍。试卷只保留解题所需的条件和假设。调整答案表前，先核对原始资料，再检查同题的章节练习。

逐题核算记录与[版本取舍](learning-path/exam-audit/README.md)仅供校对，不参与站点构建。改动公式、题设或答案时，同步检查记录中的中间值。

题号链接写成 `/past-exams/2025.html#q47`。构建时会给每道题生成 `q` 加题号的锚点，不要在试卷正文重复添加。修改题号后，核对首页和笔记里的题目链接。

年份页保留 `containerClass: exam-paper` 和一级标题。打印入口只放在卷首，不放进目录。浏览器直接打印和「试题版」都隐藏答案；「解析版」显示 40 道选择题的解析和 7 道综合题的答案要点。改动样式后，检查两种 A4 预览中的标题居中、表格对齐和无边框题图，并确认关闭预览后作答状态不变。

<!-- #region we-media -->

<!-- #region vip-thanks -->

## 赞赏列表

感谢以下读者对项目的支持，排名不分先后。

<div class="study-supporters">
  <a href="https://github.com/ChiefPing" target="_blank" style="margin: 5px">
    <img
        src="https://avatars2.githubusercontent.com/u/34122068?s=460&v=4"
        alt="ChiefPing"
        style="border-radius:5px;" width="50px"
    />
  </a>
  <a href="https://github.com/xiaoliuxin" target="_blank" style="margin: 5px">
    <img
        src="https://avatars2.githubusercontent.com/u/60652527?s=460&v=4"
        alt="xiaoliuxin"
        style="border-radius:5px;" width="50px"
    />
  </a>
</div>

<!-- #endregion vip-thanks -->

## 赞助商

以下排名不分先后。目前还没有收到赞助，位置先留着。

## 联系作者

如果这些内容对你有帮助，欢迎关注公众号，或加微信交流。**商务合作请备注来意。**

<div align="center" id="we-media-container">
<!-- #region vip-qrcodes -->
<img src="https://cdn.statically.io/gh/142vip/cdn_service@main/apps/media/wechat/chu-fan-code-450x450.webp" width="152" alt="关注公众号">
<img src="https://cdn.statically.io/gh/142vip/cdn_service@main/apps/media/wechat/chu-fan-443-450x450.jpg" width="152" alt="添加微信好友">
<!-- #endregion vip-qrcodes -->
<!-- #region vip-platforms -->
<div style="text-align: center;padding: 5px" align="center">
    <a
      href="https://github.com/mmdapl"
      rel="nofollow noreferrer"
      target="_blank"
      title="GitHub 主页"
    >
      <img src="https://cdn.statically.io/gh/142vip/cdn_service@main/apps/media/svg/github.svg" alt="GitHub" title="GitHub"
        style="margin: 5px;width: 24px;height: 24px;">
    </a>
    <a
      href="https://gitee.com/Mmdapl"
      rel="nofollow noreferrer"
      target="_blank"
      title="点击跳转码云主页"
    >
      <img src="https://cdn.statically.io/gh/142vip/cdn_service@main/apps/media/svg/gitee.svg" alt="Gitee" title="Gitee"
        style="margin: 5px;width: 24px;height: 24px;">
    </a>
    <a
      href="https://juejin.im/user/448256476724807"
      rel="nofollow noreferrer"
      target="_blank"
      title="点击跳转掘金主页"
    >
      <img src="https://cdn.statically.io/gh/142vip/cdn_service@main/apps/media/svg/juejin.svg" alt="掘金"
        style="margin: 5px;width: 24px;height: 24px;">
    </a>
    <a
      href="https://space.bilibili.com/350937042"
      rel="nofollow noreferrer"
      target="_blank"
      title="点击跳转B站主页"
    >
      <img
        src="https://cdn.statically.io/gh/142vip/cdn_service@main/apps/media/svg/bilibili.svg"
        alt="Bilibili"
        style="margin: 5px;width: 24px;height: 24px;">
    </a>
    <a
      href="https://blog.csdn.net/Mmdapl"
      rel="nofollow noreferrer"
      target="_blank"
      title="点击跳转CSDN博客主页"
    >
      <img
        src="https://cdn.statically.io/gh/142vip/cdn_service@main/apps/media/svg/csdn.svg"
        title="点击跳转CSDN博客主页" alt="CSDN"
        style="margin: 5px;width: 24px;height: 24px;"
      >
    </a>
</div>
<!-- #endregion vip-platforms -->
</div>

想交流、加群，或者有**问题、建议、需求**，都可以在公众号直接**私信**，看到后会尽快回复，偶尔回复不及时还请见谅。

<!-- #endregion we-media -->
