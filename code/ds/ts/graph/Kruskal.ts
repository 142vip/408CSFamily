import { log } from 'node:console'

// 运行：node code/ds/ts/graph/Kruskal.ts（Node.js 23.6+ 可直接运行 TypeScript）
/**
 * Kruskal 算法：边按权值排序 + 并查集判环，时间复杂度 O(e log e)，适合稀疏图
 */
interface Edge {
  u: number
  v: number
  w: number
}

/**
 * 并查集查找（路径压缩）
 */
function find(fa: number[], x: number): number {
  if (fa[x] !== x)
    fa[x] = find(fa, fa[x])
  return fa[x]
}

const n = 5
/**
 * 无向图的边表 (u, v, w)
 */
const edges: Edge[] = [
  { u: 0, v: 1, w: 10 },
  { u: 0, v: 3, w: 7 },
  { u: 0, v: 4, w: 5 },
  { u: 1, v: 2, w: 1 },
  { u: 1, v: 4, w: 2 },
  { u: 2, v: 3, w: 4 },
  { u: 3, v: 4, w: 2 },
]
/**
 * 1. 按边权从小到大排序
 */
edges.sort((a, b) => a.w - b.w)

/* 并查集初始化：每个顶点自成一个集合 */
const fa: number[] = Array.from({ length: n }, (_, i) => i)

let total = 0
let count = 0
for (const e of edges) {
  const ru = find(fa, e.u)
  const rv = find(fa, e.v)
  if (ru === rv)
    continue // 两端点已连通，选这条边会成环
  fa[ru] = rv // 合并两个连通分量
  total += e.w
  count++
  log(`选边 <${e.u}, ${e.v}> 权值 ${e.w}`)
  if (count === n - 1)
    break // 选够 n - 1 条边即可结束
}
if (count < n - 1) {
  log('图不连通，不存在生成树')
}
else {
  log(`最小生成树权值和：${total}`) // 10
}
