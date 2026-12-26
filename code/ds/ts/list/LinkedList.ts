// 运行：node code/ds/ts/list/LinkedList.ts（Node.js 23.6+ 可直接运行 TypeScript）
/**
 * 单链表（带头结点）：头结点的数据域不存有效元素，统一第一个位置的插入和删除操作
 */
class LNode {
  data: number // 数据域
  next: LNode | null // 指针域

  /**
   * 构造结点：保存数据并将 next 指针初始化为空
   */
  constructor(data: number, next: LNode | null = null) {
    this.data = data
    this.next = next
  }
}

class LinkedList {
  private head: LNode // 头指针，指向头结点
  private length: number // 表中元素个数（不含头结点）

  /**
   * 构造方法：创建头结点并初始化空链表
   */
  constructor() {
    this.head = new LNode(0)
    this.length = 0
  }

  /**
   * 判断表/栈/队列是否为空
   */
  empty(): boolean {
    return this.head.next === null
  }

  /**
   * 返回当前元素个数
   */
  size(): number {
    return this.length
  }

  /**
   * 尾插法建立单链表：读入顺序与链表顺序一致
   */
  createByTail(values: number[]): void {
    this.head.next = null
    this.length = 0
    let r = this.head // r 始终指向当前表尾结点
    for (const x of values) {
      const node = new LNode(x)
      r.next = node // 新结点接在表尾
      r = node // r 指向新的表尾
      this.length++
    }
  }

  /**
   * 头插法建立单链表：读入顺序与链表顺序相反
   */
  createByHead(values: number[]): void {
    this.head.next = null
    this.length = 0
    for (const x of values) {
      const node: LNode = new LNode(x, this.head.next) // 新结点指向原第一个结点
      this.head.next = node // 头结点指向新结点
      this.length++
    }
  }

  /**
   * 按序号查找：取第 i 个元素（1 <= i <= length）
   */
  getElem(i: number): number | null {
    if (i < 1 || i > this.length)
      return null
    let p = this.head.next!
    let j = 1
    while (p !== null && j < i) {
      p = p.next!
      j++
    }
    return p.data
  }

  /**
   * 按值查找：返回第一个值为 e 的元素的位序，找不到返回 0
   */
  locateElem(e: number): number {
    let p = this.head.next
    let i = 1
    while (p !== null && p.data !== e) {
      p = p.next
      i++
    }
    return p === null ? 0 : i
  }

  /**
   * 插入：在第 i 个位置插入 x（1 <= i <= length + 1）
   */
  listInsert(i: number, x: number): boolean {
    if (i < 1 || i > this.length + 1)
      return false
    // 先找到第 i - 1 个结点（前驱结点）
    let p: LNode | null = this.head
    let j = 0
    while (p !== null && j < i - 1) {
      p = p.next
      j++
    }
    if (p === null)
      return false
    const node = new LNode(x, p.next) // 新结点指向原第 i 个结点
    p.next = node // 前驱结点指向新结点
    this.length++
    return true
  }

  /**
   * 删除：删除第 i 个元素并返回（1 <= i <= length）
   */
  listDelete(i: number): number | null {
    if (i < 1 || i > this.length)
      return null
    // 找到第 i - 1 个结点（待删结点的前驱）
    let p: LNode | null = this.head
    let j = 0
    while (p !== null && j < i - 1) {
      p = p.next
      j++
    }
    if (p === null || p.next === null)
      return null
    const q = p.next // 待删除结点
    p.next = q.next // 前驱结点越过待删结点
    this.length--
    return q.data
  }

  /**
   * 以字符串形式返回表中所有元素，便于打印
   */
  toString(): string {
    const out: number[] = []
    for (let p = this.head.next; p !== null; p = p.next)
      out.push(p.data)
    return out.join(' ')
  }
}

const L = new LinkedList()
L.createByTail([1, 2, 3])
console.log(`尾插法建立: ${L.toString()}`)

L.listInsert(2, 99)
console.log(`在第 2 个位置插入 99: ${L.toString()}`)

console.log(`第 3 个元素: ${L.getElem(3)}`)
console.log(`值为 3 的位序: ${L.locateElem(3)}`)

const deleted = L.listDelete(2)
console.log(`删除第 2 个元素: ${deleted}，当前表长: ${L.size()}`)
console.log(`删除后链表: ${L.toString()}`)

L.createByHead([1, 2, 3])
console.log(`头插法建立: ${L.toString()}`)
