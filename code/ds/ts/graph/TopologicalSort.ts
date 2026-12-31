import { log } from 'node:console'

// 运行：node code/ds/ts/graph/TopologicalSort.ts（Node.js 23.6+ 可直接运行 TypeScript）
/**
 * 拓扑排序（Kahn 算法）：邻接表 + 入度数组 + 队列，时间复杂度 O(n + e)
 */
function topoSort(n: number, edges: Array<[number, number]>): number[] {
  const adj: number[][] = Array.from({ length: n }, () => [])
  const indegree: number[] = Array.from({ length: n }, () => 0)
  for (const [u, v] of edges) {
    adj[u].push(v)
    indegree[v]++ // 统计入度
  }

  const queue: number[] = []
  for (let i = 0; i < n; i++) {
    if (indegree[i] === 0)
      queue.push(i) // 入度为 0 的顶点先入队
  }

  const order: number[] = []
  while (queue.length > 0) {
    const u = queue.shift()!
    order.push(u)
    for (const v of adj[u]) {
      indegree[v]--
      if (indegree[v] === 0)
        queue.push(v) // 删去 u 的出边后入度变 0 则入队
    }
  }
  // 输出顶点数少于 n，说明有向图中存在环
  return order.length < n ? [] : order
}

/**
 * 6 个顶点，有向边 0→1、0→2、1→3、2→3、3→4、4→5
 */
const edges: Array<[number, number]> = [[0, 1], [0, 2], [1, 3], [2, 3], [3, 4], [4, 5]]
const order = topoSort(6, edges)
if (order.length === 0) {
  log('图中存在环，无法进行拓扑排序')
}
else {
  log(order.join(' ')) // 输出：0 1 2 3 4 5
}
