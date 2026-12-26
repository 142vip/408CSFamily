// 运行：node code/ds/ts/list/SeqList.ts（Node.js 23.6+ 可直接运行 TypeScript）
/**
 * 顺序表：用一段地址连续的存储单元依次存放线性表中的元素
 * 位序 i 从 1 开始，对应数组下标 i - 1
 */
class SeqList {
  private data: number[] // 存放顺序表元素
  private length: number // 当前表长

  /**
   * 构造方法：按容量 maxSize 分配存储空间，初始表长为 0
   */
  constructor(maxSize: number) {
    this.data = Array.from({ length: maxSize }, () => 0)
    this.length = 0
  }

  /**
   * 返回当前元素个数
   */
  size(): number {
    return this.length
  }

  /**
   * 判断表/栈/队列是否为空
   */
  empty(): boolean {
    return this.length === 0
  }

  /**
   * 按位查找：取第 i 个元素（1 <= i <= length）
   */
  getElem(i: number): number | null {
    if (i < 1 || i > this.length)
      return null
    return this.data[i - 1]
  }

  /**
   * 按值查找：返回第一个值为 e 的元素的位序，找不到返回 0
   */
  locateElem(e: number): number {
    for (let i = 0; i < this.length; i++) {
      if (this.data[i] === e)
        return i + 1
    }
    return 0
  }

  /**
   * 插入：在第 i 个位置插入 e（1 <= i <= length + 1）
   */
  listInsert(i: number, e: number): boolean {
    if (i < 1 || i > this.length + 1)
      return false
    if (this.length >= this.data.length)
      return false // 存储空间已满
    // 第 i 个位置及之后的元素依次后移，从后往前移动避免覆盖
    for (let j = this.length; j >= i; j--)
      this.data[j] = this.data[j - 1]
    this.data[i - 1] = e
    this.length++
    return true
  }

  /**
   * 删除：删除第 i 个元素并返回（1 <= i <= length）
   */
  listDelete(i: number): number | null {
    if (i < 1 || i > this.length)
      return null
    const e = this.data[i - 1]
    // 第 i 个位置之后的元素依次前移，从前往后移动
    for (let j = i; j < this.length; j++)
      this.data[j - 1] = this.data[j]
    this.length--
    return e
  }

  /**
   * 以字符串形式返回表中所有元素，便于打印
   */
  toString(): string {
    return this.data.slice(0, this.length).join(' ')
  }
}

const L = new SeqList(10)
L.listInsert(1, 10)
L.listInsert(2, 20)
L.listInsert(3, 30)
/* 在第 2 个位置插入 15 */
L.listInsert(2, 15)
console.log(`插入后顺序表: ${L.toString()}`)

console.log(`位序 2 的元素: ${L.getElem(2)}`)
console.log(`值为 30 的位序: ${L.locateElem(30)}`)

const deleted = L.listDelete(3)
console.log(`删除第 3 个元素: ${deleted}，当前表长: ${L.size()}`)
console.log(`删除后顺序表: ${L.toString()}`)
