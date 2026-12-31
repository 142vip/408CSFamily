import { log } from 'node:console'

// 运行：node code/ds/ts/sort/SelectSort.ts（Node.js 23.6+ 可直接运行 TypeScript）
/**
 * 简单选择排序：每趟从未排序区间中选出最小元素，与区间首元素交换
 */
export function selectSort(a: number[]): number[] {
  const n = a.length
  for (let i = 0; i < n - 1; i++) {
    let minIdx = i // 记录本轮最小元素的下标
    for (let j = i + 1; j < n; j++) {
      if (a[j] < a[minIdx]) {
        minIdx = j
      }
    }
    if (minIdx !== i) {
      const temp = a[i]
      a[i] = a[minIdx]
      a[minIdx] = temp
    }
  }
  return a
}

log(selectSort([49, 38, 65, 97, 76, 13, 27, 49]))
