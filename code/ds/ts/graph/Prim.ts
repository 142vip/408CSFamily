import { log } from 'node:console'

// 运行：node code/ds/ts/graph/Prim.ts（Node.js 23.6+ 可直接运行 TypeScript）
/**
 * Prim 算法：从顶点出发每次选权值最小的生成树边，时间复杂度 O(n^2)，适合稠密图
 */
const INF = 1e9
const n = 5
/**
 * 无向带权图的邻接矩阵，g[i][j] 表示边 <i, j> 的权值
 */
const g: number[][] = [
  [0, 10, INF, 7, 5],
  [10, 0, 1, INF, 2],
  [INF, 1, 0, 4, INF],
  [7, INF, 4, 0, 2],
  [5, 2, INF, 2, 0],
]

/* lowcost[v]：v 到当前生成树的最小边权 */
const lowcost: number[] = Array.from({ length: n }, () => INF)
/* parentVertex[v]：最小边在生成树中的另一端 */
const parentVertex: number[] = Array.from({ length: n }, () => -1)
const inTree: boolean[] = Array.from({ length: n }, () => false)
lowcost[0] = 0

let total = 0
for (let round = 0; round < n; round++) {
  // 1. 选出未加入生成树且 lowcost 最小的顶点 u
  let u = -1
  for (let i = 0; i < n; i++) {
    if (!inTree[i] && (u === -1 || lowcost[i] < lowcost[u]))
      u = i
  }
  if (lowcost[u] === INF) {
    log('图不连通，不存在生成树')
    break
  }
  inTree[u] = true
  if (parentVertex[u] !== -1) {
    log(`选边 <${parentVertex[u]}, ${u}> 权值 ${lowcost[u]}`)
    total += lowcost[u]
  }

  // 2. 用 u 更新其余顶点的 lowcost 与 parentVertex
  for (let v = 0; v < n; v++) {
    if (!inTree[v] && g[u][v] < lowcost[v]) {
      lowcost[v] = g[u][v]
      parentVertex[v] = u
    }
  }
}
/* 10 */
log(`最小生成树权值和：${total}`)
