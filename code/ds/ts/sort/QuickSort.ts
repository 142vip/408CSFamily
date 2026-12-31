import { log } from 'node:console'

// 运行：node code/ds/ts/sort/QuickSort.ts（Node.js 23.6+ 可直接运行 TypeScript）
/**
 * 快速排序：以区间首元素为基准，划分后递归处理左右子区间
 */

/**
 * 一次划分：返回基准元素的最终下标
 */
function partition(a: number[], low: number, high: number): number {
  const pivot = a[low] // 暂存基准，a[low] 位置空出
  while (low < high) {
    while (low < high && a[high] >= pivot) {
      high--
    }
    a[low] = a[high] // 右侧小于基准的元素移到左端

    while (low < high && a[low] <= pivot) {
      low++
    }
    a[high] = a[low] // 左侧大于基准的元素移到右端
  }
  a[low] = pivot // 基准归位
  return low
}

/**
 * 快速排序：以区间首元素为枢轴划分左右子区间，再递归排序左右子区间
 */
export function quickSort(a: number[], low = 0, high = a.length - 1): number[] {
  if (low < high) {
    const pos = partition(a, low, high)
    quickSort(a, low, pos - 1)
    quickSort(a, pos + 1, high)
  }
  return a
}

log(quickSort([49, 38, 65, 97, 76, 13, 27, 49]))
