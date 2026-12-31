import { log } from 'node:console'

// 运行：node code/ds/ts/sort/ShellSort.ts（Node.js 23.6+ 可直接运行 TypeScript）
/**
 * 希尔排序：按增量 d 分组做直接插入排序，d 逐步缩小到 1
 */
export function shellSort(a: number[]): number[] {
  const n = a.length
  for (let d = Math.floor(n / 2); d >= 1; d = Math.floor(d / 2)) {
    // 增量序列 n/2, n/4, ..., 1
    for (let i = d; i < n; i++) {
      const temp = a[i]
      let j = i - d
      while (j >= 0 && a[j] > temp) {
        a[j + d] = a[j] // 组内后移
        j -= d
      }
      a[j + d] = temp
    }
  }
  return a
}

log(shellSort([49, 38, 65, 97, 76, 13, 27, 49]))
