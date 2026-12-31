import { log } from 'node:console'

// 运行：node code/ds/ts/search/BinarySearch.ts（Node.js 23.6+ 可直接运行 TypeScript）
/**
 * 折半查找（二分查找）：要求顺序存储且关键字有序，时间复杂度 O(log n)
 * 返回关键字在数组中的下标，查找失败返回 -1
 */
function binarySearch(a: number[], key: number): number {
  let low = 0
  let high = a.length - 1
  while (low <= high) {
    const mid = low + Math.floor((high - low) / 2) // 等价于向下取整 (low + high) / 2
    if (a[mid] === key)
      return mid
    if (a[mid] > key)
      high = mid - 1 // 目标在左半区
    else low = mid + 1 // 目标在右半区
  }
  return -1
}

const a = [7, 10, 13, 16, 19, 29, 32, 33, 37, 41, 43]
for (const key of [32, 11]) {
  const pos = binarySearch(a, key)
  if (pos === -1)
    log(`${key} 查找失败`)
  else log(`${key} 查找成功，下标 ${pos}`)
}
