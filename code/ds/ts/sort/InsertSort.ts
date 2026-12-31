import { log } from 'node:console'

// 运行：node code/ds/ts/sort/InsertSort.ts（Node.js 23.6+ 可直接运行 TypeScript）
/**
 * 直接插入排序：把 a[i] 插入到已有序的 a[0..i-1] 中
 */
export function insertSort(a: number[]): number[] {
  const n = a.length
  for (let i = 1; i < n; i++) {
    if (a[i] < a[i - 1]) {
      const temp = a[i]
      let j = i - 1
      while (j >= 0 && a[j] > temp) {
        a[j + 1] = a[j] // 大于 temp 的元素后移
        j--
      }
      a[j + 1] = temp // 插入到正确位置
    }
  }
  return a
}

log(insertSort([49, 38, 65, 97, 76, 13, 27, 49]))
