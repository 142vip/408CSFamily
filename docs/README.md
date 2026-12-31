---
home: true
title: 408 考研复习笔记与历年真题
description: 按数据结构、计算机组成原理、操作系统和计算机网络梳理 408 考点。可分章练习，也可按年份作答，分别打印试题和解析。
permalink: /
heroAlt: 计算机 408 专业课笔记
heroText: 计算机408全家桶
tagline: 持续学习，读研或工作，做适合自己的选择
actions:
  - text: 快速开始
    link: /quick-start.html
    type: primary
    icon: 'lucide:zap'
  - text: 历年真题
    link: /past-exams/2026.html
    type: secondary
    icon: 'lucide:book-open-text'
  - text: 公众号文章
    link: https://142vip.cn/extra/wechat
    type: secondary
    icon: '/wechat-mp.svg'
highlights:
  - features:
      - title: 数据结构
        icon: 'lucide:list-tree'
        details: 线性表、栈和队列、串、树和二叉树、图论、查找与排序
        link: /ds/
      - title: 操作系统
        icon: 'lucide:monitor-cog'
        details: 系统概述、进程管理、内存管理、文件管理、输入输出管理
        link: /os/
      - title: 计算机组成原理
        icon: 'lucide:cpu'
        details: 数据的表示和运算、存储系统、指令系统、中央处理器、总线、输入输出系统
        link: /ccp/
      - title: 计算机网络
        icon: 'lucide:network'
        details: 体系结构、物理层、数据链路层、网络层、传输层、应用层
        link: /cn/
---

<!-- @include: ../README.md#study-intro -->

## 复习从哪里开始？

- **第一次准备 408**：对照[考试大纲](/exam-syllabus.html)圈出没学过的章节，再按[学习路线](/learning-path/site.html)安排复习。
- **刚学完一章**：学完高速缓存后，对照做 [2018 年第 44 题](/past-exams/2018.html#q44) 和 [2025 年第 43 题](/past-exams/2025.html#q43)。先看映射方式，再划分地址字段。
- **准备限时模考**：打开 [2026 年真题](/past-exams/2026.html)，打印「试题版」。计时 180 分钟，交卷后再用「解析版」核对。

## 团队介绍

<div class="study-team">
  <a href="https://github.com/142vip">
    <img src="https://github.com/142vip.png" alt="" width="64" height="64" loading="lazy" no-view>
    <strong>142vip</strong>
    <span>开源组织</span>
  </a>
  <div>
    <a href="https://github.com/mmdapl">
      <img src="https://github.com/mmdapl.png" alt="" width="64" height="64" loading="lazy" no-view>
      <strong>储凡</strong>
    </a>
    <span>Creator @ <a href="https://github.com/142vip">142vip</a></span>
  </div>
</div>

<!-- @include: ../README.md#vip-thanks -->

## 贡献

感谢所有参与仓库建设的开发者。

<a href="https://github.com/142vip/core-x/graphs/contributors" class="study-contributors">
  <img src="https://contrib.rocks/image?repo=142vip/core-x" alt="感谢向 core-x 提交 PR 的所有开发者" loading="lazy" no-view>
</a>

## 开源趋势

<StarHistory />

<VipGithubPins />

<script setup>
import { useDarkMode } from '@vuepress/helper/client'
import { computed, h, onMounted, ref } from 'vue'

// 外部头像可能在水合前已加载失败。团队卡保留姓名，其他链接改用图片说明。
onMounted(() => {
  for (const img of document.querySelectorAll('.study-team img, .study-contributors img, .study-supporters img')) {
    const fallback = () => img.replaceWith(img.alt)
    if (img.complete && !img.naturalWidth)
      fallback()
    else if (!img.complete)
      img.addEventListener('error', fallback, { once: true })
  }
})

// 图表是外部 SVG，站点手动切换外观时也要同步文字和坐标轴的颜色。
const dark = useDarkMode()
const historyUrl = computed(() => {
  const params = new URLSearchParams({
    repos: '142vip/core-x,142vip/408csfamily,142vip/javascriptcollection',
    type: 'Date',
  })
  if (dark.value)
    params.set('theme', 'dark')
  return `https://api.star-history.com/svg?${params}`
})
const failed = ref('')
const StarHistory = () => h('a', { href: historyUrl.value, class: 'study-history' },
  failed.value === historyUrl.value
    ? '在 Star History 查看星标趋势'
    : h('img', {
        key: historyUrl.value,
        src: historyUrl.value,
        alt: 'GitHub 仓库星标数随时间的变化',
        loading: 'lazy',
        onError: (event) => {
          failed.value = event.target.src
        },
      }))
</script>

## 联系作者

发现题解有误？请附上年份、题号和你的推导，方便核对。

<VipContact />

<!-- @include: ../README.md#vip-platforms -->
