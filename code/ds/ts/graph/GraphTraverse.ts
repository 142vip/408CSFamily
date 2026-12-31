import { log } from 'node:console'

// 运行：node code/ds/ts/graph/GraphTraverse.ts（Node.js 23.6+ 可直接运行 TypeScript）
/**
 * 图的遍历：邻接表上的广度优先搜索（BFS）与深度优先搜索（DFS）
 */

/**
 * 邻接表：adj[v] 存放顶点 v 的所有邻接点
 */
function bfs(adj: number[][], start: number, visited: boolean[]): number[] {
  const order: number[] = []
  const queue: number[] = [start]
  visited[start] = true
  while (queue.length > 0) {
    const v = queue.shift()!
    order.push(v)
    for (const w of adj[v]) {
      if (!visited[w]) {
        visited[w] = true // 入队时标记，避免重复入队
        queue.push(w)
      }
    }
  }
  return order
}

/**
 * 深度优先搜索：访问顶点 v 后递归访问其所有未被访问的邻接点
 */
function dfs(adj: number[][], v: number, visited: boolean[], order: number[]): void {
  visited[v] = true
  order.push(v)
  for (const w of adj[v]) {
    if (!visited[w]) {
      dfs(adj, w, visited, order)
    }
  }
}

const n = 5
const adj: number[][] = Array.from({ length: n }, () => [])
const edges: [number, number][] = [[0, 1], [0, 2], [1, 3], [2, 3], [2, 4]]
for (const [u, v] of edges) {
  adj[u].push(v)
  adj[v].push(u)
}
log(`BFS：${bfs(adj, 0, Array.from({ length: n }, () => false)).join(' ')}`)
const dfsOrder: number[] = []
dfs(adj, 0, Array.from({ length: n }, () => false), dfsOrder)
log(`DFS：${dfsOrder.join(' ')}`)
