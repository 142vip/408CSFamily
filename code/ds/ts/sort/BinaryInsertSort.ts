import { log } from 'node:console'

// 运行：node code/ds/ts/sort/BinaryInsertSort.ts（Node.js 23.6+ 可直接运行 TypeScript）
/**
 * 折半插入排序：用折半查找定位插入位置，再统一后移元素
 */
export function binaryInsertSort(a: number[]): number[] {
  const n = a.length
  for (let i = 1; i < n; i++) {
    const temp = a[i]
    let low = 0
    let high = i - 1
    while (low <= high) {
      const mid = Math.floor((low + high) / 2)
      if (a[mid] > temp) {
        high = mid - 1 // 插入点在左半区
      }
      else {
        low = mid + 1 // 相等时向右，保证稳定性
      }
    }
    for (let j = i - 1; j >= low; j--) {
      a[j + 1] = a[j] // 统一后移
    }
    a[low] = temp
  }
  return a
}

log(binaryInsertSort([49, 38, 65, 97, 76, 13, 27, 49]))
