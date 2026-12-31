import { log } from 'node:console'

// 运行：node code/ds/ts/tree/UnionFind.ts（Node.js 23.6+ 可直接运行 TypeScript）
/**
 * 并查集：用树的双亲表示法存储，查找带路径压缩，合并带按秩合并
 */
class UnionFind {
  private parent: number[]
  private rankVal: number[]
  private size: number[]

  /**
   * 构造并查集：每个顶点初始化为独立集合，父结点指向自身，集合大小为 1
   */
  constructor(n: number) {
    this.parent = Array.from({ length: n }, (_, i) => i) // 初始化：每个元素自成一个集合
    this.rankVal = Array.from({ length: n }, () => 0)
    this.size = Array.from({ length: n }, () => 1)
  }

  /**
   * 查找 x 所在集合的根，路径压缩：把沿途结点直接挂到根结点下
   */
  find(x: number): number {
    if (this.parent[x] !== x)
      this.parent[x] = this.find(this.parent[x])
    return this.parent[x]
  }

  /**
   * 合并 a、b 所在的两个集合，按秩合并：把矮树挂到高树下面
   */
  unite(a: number, b: number): void {
    let ra = this.find(a)
    let rb = this.find(b)
    if (ra === rb)
      return
    if (this.rankVal[ra] < this.rankVal[rb]) {
      const tmp = ra
      ra = rb
      rb = tmp
    }
    this.parent[rb] = ra
    this.size[ra] += this.size[rb]
    if (this.rankVal[ra] === this.rankVal[rb])
      this.rankVal[ra]++
  }

  /**
   * 判断两个元素是否属于同一个集合（根结点相同）
   */
  same(a: number, b: number): boolean {
    return this.find(a) === this.find(b)
  }

  /**
   * 返回元素所在集合的大小（即该集合中的元素个数）
   */
  setSize(x: number): number {
    return this.size[this.find(x)]
  }
}

const uf = new UnionFind(8)
/**
 * 依次合并 (0,1)、(2,3)、(4,5)、(6,7)、(1,3)、(5,7)、(3,5)
 */
const pairs: Array<[number, number]> = [[0, 1], [2, 3], [4, 5], [6, 7], [1, 3], [5, 7], [3, 5]]
for (const [a, b] of pairs) {
  if (uf.same(a, b)) {
    log(`(${a}, ${b}) 已在同一集合，跳过`)
    continue
  }
  uf.unite(a, b)
  log(`合并 (${a}, ${b})，集合大小：${uf.setSize(a)}`)
}
/* 是 */
log(`0 和 7 是否连通：${uf.same(0, 7) ? '是' : '否'}`)
