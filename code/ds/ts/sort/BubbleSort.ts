import { log } from 'node:console'

// 运行：node code/ds/ts/sort/BubbleSort.ts（Node.js 23.6+ 可直接运行 TypeScript）
/**
 * 冒泡排序：每一趟把当前未排序区间的最大元素“冒”到区间末尾
 */
export function bubbleSort(a: number[]): number[] {
  const n = a.length
  for (let i = 0; i < n - 1; i++) {
    let swapped = false // 记录本趟是否发生交换
    for (let j = 0; j < n - 1 - i; j++) {
      if (a[j] > a[j + 1]) {
        const temp = a[j]
        a[j] = a[j + 1]
        a[j + 1] = temp
        swapped = true
      }
    }
    if (!swapped) {
      break // 本趟没有交换，序列已有序，提前结束
    }
  }
  return a
}

log(bubbleSort([5, 2, 9, 1, 5, 6]))
