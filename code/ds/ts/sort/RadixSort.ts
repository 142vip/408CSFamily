import { log } from 'node:console'

// 运行：node code/ds/ts/sort/RadixSort.ts（Node.js 23.6+ 可直接运行 TypeScript）
/**
 * 基数排序（LSD）：按个位、十位、百位依次“分配”到桶中再“收集”，适用于非负整数
 */
export function radixSort(a: number[]): number[] {
  const n = a.length
  if (n === 0) {
    return a
  }
  const maxVal = Math.max(...a)
  const tmp: number[] = Array.from({ length: n }, () => 0)
  for (let exp = 1; Math.floor(maxVal / exp) > 0; exp *= 10) {
    const count: number[] = Array.from({ length: 10 }, () => 0)
    for (const x of a) {
      count[Math.floor(x / exp) % 10]++ // 统计当前位各数字出现次数
    }
    for (let i = 1; i < 10; i++) {
      count[i] += count[i - 1] // 前缀和，确定每个桶的结束位置
    }
    for (let i = n - 1; i >= 0; i--) {
      const digit = Math.floor(a[i] / exp) % 10
      tmp[--count[digit]] = a[i] // 倒序回放，保证稳定性
    }
    for (let i = 0; i < n; i++) {
      a[i] = tmp[i]
    }
  }
  return a
}

log(radixSort([278, 109, 63, 930, 589, 184, 505]))
