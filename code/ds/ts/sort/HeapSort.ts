import { log } from 'node:console'

// 运行：node code/ds/ts/sort/HeapSort.ts（Node.js 23.6+ 可直接运行 TypeScript）
/**
 * 堆排序：大根堆建堆后，反复把堆顶换到末尾并向下调整，得到升序序列
 */

/**
 * 向下调整：把 a[k] 下沉到合适位置，n 为当前堆的大小
 */
function siftDown(a: number[], k: number, n: number): void {
  const temp = a[k]
  for (let i = 2 * k + 1; i < n; i = 2 * i + 1) {
    if (i + 1 < n && a[i + 1] > a[i]) {
      i++ // 取较大的孩子
    }
    if (temp >= a[i]) {
      break
    }
    a[k] = a[i] // 较大孩子上移
    k = i
  }
  a[k] = temp
}

/**
 * 堆排序：先自底向上建大根堆，再反复把堆顶换到末尾并向下调整剩余堆
 */
export function heapSort(a: number[]): number[] {
  const n = a.length
  // 建大根堆：从最后一个非叶结点开始自底向上调整
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    siftDown(a, i, n)
  }
  // 每次把堆顶最大值换到未排序区间末尾，再调整剩余堆
  for (let i = n - 1; i > 0; i--) {
    const temp = a[0]
    a[0] = a[i]
    a[i] = temp
    siftDown(a, 0, i)
  }
  return a
}

log(heapSort([49, 38, 65, 97, 76, 13, 27, 49]))
