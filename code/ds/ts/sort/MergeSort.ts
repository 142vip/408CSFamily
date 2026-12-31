import { log } from 'node:console'

// 运行：node code/ds/ts/sort/MergeSort.ts（Node.js 23.6+ 可直接运行 TypeScript）
/**
 * 二路归并排序：分治思想，先分别排好左右子区间，再合并两个有序区间
 */

/**
 * 合并 a[low..mid] 和 a[mid+1..high]，结果写回 a
 */
function merge(a: number[], tmp: number[], low: number, mid: number, high: number): void {
  let i = low
  let j = mid + 1
  let k = low
  while (i <= mid && j <= high) {
    if (a[i] <= a[j]) {
      tmp[k++] = a[i++] // 相等时优先取左边，保证稳定
    }
    else {
      tmp[k++] = a[j++]
    }
  }
  while (i <= mid) {
    tmp[k++] = a[i++]
  }
  while (j <= high) {
    tmp[k++] = a[j++]
  }
  for (let t = low; t <= high; t++) {
    a[t] = tmp[t]
  }
}

/**
 * 归并排序：递归把区间对半分，再把左右两个有序子区间合并成一个有序区间
 */
export function mergeSort(a: number[], tmp: number[] = [], low = 0, high = a.length - 1): number[] {
  if (low >= high) {
    return a
  }
  const mid = low + Math.floor((high - low) / 2)
  mergeSort(a, tmp, low, mid)
  mergeSort(a, tmp, mid + 1, high)
  merge(a, tmp, low, mid, high)
  return a
}

const arr = [49, 38, 65, 97, 76, 13, 27, 49]
log(mergeSort(arr, Array.from({ length: arr.length }, () => 0)))
