import type { SidebarArrayOptions } from '@142vip/vuepress'

/**
 * 数据结构
 */
export const DsSidebar = [
  {
    text: '基础入门',
    icon: 'lucide:book-open',
    collapsible: true,
    children: [
      { text: '基本概念', link: '/ds/introduction-basic-concepts.html' },
      { text: '三要素', link: '/ds/introduction-three-elements.html' },
      { text: '算法和算法评价', link: '/ds/introduction-algorithm-evaluation.html' },
    ],
  },
  {
    text: '线性表',
    icon: 'lucide:list',
    collapsible: true,
    children: [
      { text: '基础概念和操作', link: '/ds/linear-table/basic-concepts.html' },
      { text: '顺序表示', link: '/ds/linear-table/sequential-representation.html' },
      { text: '链式表示', link: '/ds/linear-table/chained-representation.html' },
      { text: '一些总结', link: '/ds/linear-table/summary.html' },
    ],
  },
  {
    text: '栈',
    icon: 'lucide:layers',
    collapsible: true,
    children: [
      { text: '基本概念和操作', link: '/ds/stack-queue/stack-basic-concepts.html' },
      { text: '顺序存储结构', link: '/ds/stack-queue/stack-sequential-storage.html' },
      { text: '链式存储结构', link: '/ds/stack-queue/stack-chained-storage.html' },
    ],
  },
  {
    text: '队列和数组',
    icon: 'lucide:list-end',
    collapsible: true,
    children: [
      { text: '基本概念和操作', link: '/ds/stack-queue/queue-basic-concepts.html' },
      { text: '顺序存储结构', link: '/ds/stack-queue/queue-sequential-storage.html' },
      { text: '链式存储结构', link: '/ds/stack-queue/queue-chained-storage.html' },
      { text: '栈VS队列补充', link: '/ds/stack-queue/stack-vs-queue.html' },
      { text: '数组与矩阵存储', link: '/ds/stack-queue/array-storage.html' },
    ],
  },
  {
    text: '串',
    icon: 'lucide:type',
    collapsible: true,
    children: [
      { text: '基本概念', link: '/ds/string/base-concept.html' },
      { text: '简单的模式匹配', link: '/ds/string/simple-pattern-matching.html' },
      { text: 'KMP算法', link: '/ds/string/kmp.html' },
      { text: '一些总结', link: '/ds/string/summary.html' },
    ],
  },
  {
    text: '树和二叉树',
    icon: 'lucide:list-tree',
    collapsible: true,
    children: [
      { text: '基本概念', link: '/ds/tree/base-concept.html' },
      { text: '二叉树', link: '/ds/tree/binary-tree.html' },
      { text: '二叉树的遍历', link: '/ds/tree/binary-tree-traverse.html' },
      { text: '线索二叉树', link: '/ds/tree/threaded-binary-tree.html' },
      { text: '树和森林', link: '/ds/tree/tree-forest.html' },
      { text: '树的应用', link: '/ds/tree/tree-application.html' },
      { text: '一些总结', link: '/ds/tree/summary.html' },
    ],
  },
  {
    text: '图论',
    icon: 'lucide:waypoints',
    collapsible: true,
    children: [
      { text: '基本概念', link: '/ds/graph/base-concept.html' },
      { text: '图的存储', link: '/ds/graph/store.html' },
      { text: '图的遍历', link: '/ds/graph/traverse.html' },
      { text: '图的应用', link: '/ds/graph/apply.html' },
      { text: '一些总结', link: '/ds/graph/summary.html' },
    ],
  },
  {
    text: '查找',
    icon: 'lucide:search',
    collapsible: true,
    children: [
      { text: '基本概念', link: '/ds/search-algorithm/base-concept.html' },
      { text: '顺序查找', link: '/ds/search-algorithm/order-search.html' },
      { text: '折半查找', link: '/ds/search-algorithm/binary-search.html' },
      { text: 'B树和B+树', link: '/ds/search-algorithm/balance-tree.html' },
      { text: '散列表', link: '/ds/search-algorithm/hash-table.html' },
      { text: '一些总结', link: '/ds/search-algorithm/summary.html' },
    ],
  },
  {
    text: '排序',
    icon: 'lucide:arrow-up-down',
    collapsible: true,
    children: [
      { text: '基本概念', link: '/ds/sort-algorithm/base-concept.html' },
      { text: '插入排序', link: '/ds/sort-algorithm/insert-sort.html' },
      { text: '交换排序', link: '/ds/sort-algorithm/swap-sort.html' },
      { text: '选择排序', link: '/ds/sort-algorithm/select-sort.html' },
      { text: '归并排序', link: '/ds/sort-algorithm/merge-sort.html' },
      { text: '基数排序', link: '/ds/sort-algorithm/radix-sort.html' },
      { text: '外部排序', link: '/ds/sort-algorithm/outer-sort.html' },
      { text: '一些总结', link: '/ds/sort-algorithm/summary.html' },
    ],
  },
] satisfies SidebarArrayOptions
