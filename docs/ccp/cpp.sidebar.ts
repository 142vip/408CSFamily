import type { SidebarArrayOptions } from '@142vip/vuepress'

/**
 * 计算机组成原理
 */
export const CppSidebar = [
  {
    text: '计算机引论',
    icon: 'lucide:book-open',
    children: [
      { text: '发展历程', link: '/ccp/ccp-introduction/develop.html' },
      { text: '系统层次结构', link: '/ccp/ccp-introduction/system-layer-info.html' },
      { text: '性能指标', link: '/ccp/ccp-introduction/performance-metrics.html' },
    ],
  },
  {
    text: '数据的表示和运算',
    icon: 'lucide:binary',
    children: [
      { text: '数制和编码', link: '/ccp/data-represent-compute/number-coding.html' },
      { text: '定点数', link: '/ccp/data-represent-compute/fixed-number.html' },
      { text: '浮点数', link: '/ccp/data-represent-compute/float-number.html' },
      { text: '算术逻辑单元', link: '/ccp/data-represent-compute/arithmetic-logical-unit.html' },
      { text: '一些总结', link: '/ccp/data-represent-compute/summary.html' },
    ],
  },
  {
    text: '存储系统',
    icon: 'lucide:memory-stick',
    children: [
      { text: '存储器介绍', link: '/ccp/store-memory/storage-introduce.html' },
      { text: '存储器的层次化结构', link: '/ccp/store-memory/storage-layer-structure.html' },
      { text: '随机存储器', link: '/ccp/store-memory/ram.html' },
      { text: '主存和CPU', link: '/ccp/store-memory/cpu-storage.html' },
      { text: '双端口RAM和多模块存储器', link: '/ccp/store-memory/ram-storage.html' },
      { text: '高速缓冲存储器', link: '/ccp/store-memory/cache.html' },
      { text: '虚拟存储器', link: '/ccp/store-memory/virtual-storage.html' },
      { text: '一些总结', link: '/ccp/store-memory/summary.html' },
    ],
  },
  {
    text: '指令系统',
    icon: 'lucide:square-terminal',
    children: [
      { text: '指令格式', link: '/ccp/directive-system/directive-style.html' },
      { text: '寻址方式', link: '/ccp/directive-system/address-method.html' },
      { text: '指令集', link: '/ccp/directive-system/directive-collection.html' },
      { text: '一些总结', link: '/ccp/directive/summary.html' },
    ],
  },
  {
    text: '中央处理器',
    icon: 'lucide:cpu',
    children: [
      { text: 'CPU的基本介绍', link: '/ccp/cpu/base-introduce.html' },
      { text: '指令执行过程', link: '/ccp/cpu/instruct-exec-process.html' },
      { text: '数据通路', link: '/ccp/cpu/data-pathways.html' },
      { text: '控制器', link: '/ccp/cpu/controller.html' },
      { text: '指令流水线', link: '/ccp/cpu/instruct-line.html' },
      { text: '一些总结', link: '/ccp/cpu/summary.html' },
    ],
  },
  {
    text: '总线',
    icon: 'lucide:circuit-board',
    children: [
      { text: '总线介绍', link: '/ccp/bus/introduce.html' },
      { text: '总线仲裁', link: '/ccp/bus/bus-quorum.html' },
      { text: '总线的操作和定时', link: '/ccp/bus/operate-schedule.html' },
      { text: '总线标准', link: '/ccp/bus/bus-standard.html' },
      { text: '一些总结', link: '/ccp/bus/summary.html' },
    ],
  },
  {
    text: '输入输出系统',
    icon: 'lucide:arrow-left-right',
    children: [
      { text: '基本概念', link: '/ccp/in-out/base-concept.html' },
      { text: '外部设备', link: '/ccp/in-out/outer-equipment.html' },
      { text: '输入输出接口', link: '/ccp/in-out/io-interface.html' },
      { text: '输入输出方式', link: '/ccp/in-out/io-model.html' },
      { text: '一些总结', link: '/ccp/in-out/summary.html' },
    ],
  },
] satisfies SidebarArrayOptions
