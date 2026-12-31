import { log } from 'node:console'

// 运行：node code/ds/ts/graph/Dijkstra.ts（Node.js 23.6+ 可直接运行 TypeScript）
/**
 * Dijkstra 算法：邻接矩阵 + 一维距离数组，求单源最短路径，时间复杂度 O(n^2)
 */
const INF = 1e9

/**
 * 有向带权图 v0 ~ v4，INF 表示两点之间没有直接边
 */
const g: number[][] = [
  [0, 10, INF, 7, 5],
  [INF, 0, 1, INF, 2],
  [INF, INF, 0, 4, INF],
  [INF, INF, 6, 0, INF],
  [INF, 3, 9, 2, 0],
]
const n = g.length
const src = 0

/* dist[i]：源点到 i 的当前最短距离 */
const dist: number[] = Array.from({ length: n }, () => INF)
/* path[i]：i 在最短路径上的前驱 */
const path: number[] = Array.from({ length: n }, () => -1)
/* 标记顶点是否已加入集合 S */
const visited: boolean[] = Array.from({ length: n }, () => false)
dist[src] = 0

for (let round = 0; round < n; round++) {
  // 1. 在未加入 S 的顶点中选出 dist 最小的顶点 u
  let u = -1
  for (let i = 0; i < n; i++) {
    if (!visited[i] && (u === -1 || dist[i] < dist[u]))
      u = i
  }
  if (dist[u] === INF)
    break // 剩余顶点不可达
  visited[u] = true

  // 2. 用 u 松弛所有未加入 S 的邻接点
  for (let v = 0; v < n; v++) {
    if (!visited[v] && g[u][v] !== INF && dist[u] + g[u][v] < dist[v]) {
      dist[v] = dist[u] + g[u][v]
      path[v] = u
    }
  }
}

for (let i = 0; i < n; i++) {
  const route: number[] = []
  for (let cur = i; cur !== -1; cur = path[cur]) route.push(cur)
  route.reverse()
  const text = route.map(v => `v${v}`).join(' -> ')
  log(`v${src} 到 v${i} 最短距离：${dist[i]}，路径：${text}`)
}
