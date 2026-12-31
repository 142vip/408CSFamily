import { log } from 'node:console'

// 运行：node code/ds/ts/graph/Floyd.ts（Node.js 23.6+ 可直接运行 TypeScript）
/**
 * Floyd 算法：三重循环求任意两点最短路径，时间复杂度 O(n^3)，允许负权边但不允许负权回路
 */
const n = 3
/**
 * 初始邻接矩阵：有向图 0→1(4)、0→2(11)、1→0(6)、1→2(2)、2→0(3)、2→1(7)
 */
const dist: number[][] = [
  [0, 4, 11],
  [6, 0, 2],
  [3, 7, 0],
]
/**
 * next[i][j]：i→j 最短路径上 i 的下一个顶点
 */
const next: number[][] = Array.from({ length: n }, () => Array.from({ length: n }, () => -1))
for (let i = 0; i < n; i++) {
  for (let j = 0; j < n; j++) {
    if (dist[i][j] !== Infinity)
      next[i][j] = j
  }
}

/**
 * k 表示允许经过的中间顶点，必须写在最外层
 */
for (let k = 0; k < n; k++) {
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      if (dist[i][k] !== Infinity && dist[k][j] !== Infinity && dist[i][k] + dist[k][j] < dist[i][j]) {
        dist[i][j] = dist[i][k] + dist[k][j]
        next[i][j] = next[i][k]
      }
    }
  }
}

log('最终最短路径矩阵：')
for (let i = 0; i < n; i++) log(dist[i].join(' '))
/**
 * 输出：0 4 6 / 5 0 2 / 3 7 0
 */
for (let i = 0; i < n; i++) {
  for (let j = 0; j < n; j++) {
    if (i === j)
      continue
    const route: number[] = []
    let cur = i
    while (true) {
      route.push(cur)
      if (cur === j)
        break
      cur = next[cur][j]
    }
    log(`${i} 到 ${j} 路径：${route.join(' -> ')}`)
  }
}
