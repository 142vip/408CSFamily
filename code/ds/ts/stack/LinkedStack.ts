import { log } from 'node:console'

// 运行：node code/ds/ts/stack/LinkedStack.ts（Node.js 23.6+ 可直接运行 TypeScript）
/**
 * 链栈：以单链表实现栈，栈顶设在链表头部，不需要头结点
 * 进栈、出栈都在表头进行，时间复杂度均为 O(1)
 */
class StackNode {
  data: number // 数据域
  next: StackNode | null // 指针域，指向下一个结点

  /**
   * 构造结点：保存数据并将 next 指针初始化为空
   */
  constructor(data: number, next: StackNode | null) {
    this.data = data
    this.next = next
  }
}

class LinkedStack {
  private top: StackNode | null // 栈顶指针，null 表示栈空
  private count: number // 栈中元素个数

  /**
   * 构造方法：创建头结点，初始为空栈
   */
  constructor() {
    this.top = null
    this.count = 0
  }

  /**
   * 判断表/栈/队列是否为空
   */
  empty(): boolean {
    return this.top === null
  }

  /**
   * 返回当前元素个数
   */
  size(): number {
    return this.count
  }

  /**
   * 进栈：新结点插在表头，成为新的栈顶
   */
  push(x: number): void {
    this.top = new StackNode(x, this.top)
    this.count++
  }

  /**
   * 出栈：删除表头结点
   */
  pop(): number | null {
    if (this.top === null)
      return null
    const p = this.top // 待出栈结点
    const x = p.data
    this.top = p.next // 栈顶指针移向其后继结点
    this.count--
    return x
  }

  /**
   * 读栈顶元素
   */
  getTop(): number | null {
    return this.top === null ? null : this.top.data
  }
}

const s = new LinkedStack()
s.push(10)
s.push(20)
s.push(30)

log(`栈顶元素: ${s.getTop()}，栈长: ${s.size()}`)

let x = s.pop()
while (x !== null) {
  log(`出栈: ${x}`)
  x = s.pop()
}
log(`出栈后栈空: ${s.empty() ? '是' : '否'}`)
