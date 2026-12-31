import { log } from 'node:console'

// 运行：node code/ds/ts/stack/SeqStack.ts（Node.js 23.6+ 可直接运行 TypeScript）
/**
 * 顺序栈：用一段连续的存储单元存放栈元素，top 指向栈顶元素，初始为 -1
 */
class SeqStack {
  private data: number[] // 存放栈元素
  private top: number // 栈顶指针，-1 表示栈空

  /**
   * 构造方法：按容量 maxSize 分配数组，栈顶指针初始化为 -1
   */
  constructor(maxSize: number) {
    this.data = Array.from({ length: maxSize }, () => 0)
    this.top = -1
  }

  /**
   * 判断表/栈/队列是否为空
   */
  empty(): boolean {
    return this.top === -1
  }

  /**
   * 判断栈/队列是否已满
   */
  full(): boolean {
    return this.top === this.data.length - 1
  }

  /**
   * 返回当前元素个数
   */
  size(): number {
    return this.top + 1
  }

  /**
   * 进栈：栈不满时先移动栈顶指针，再存入元素
   */
  push(x: number): boolean {
    if (this.full())
      return false
    this.data[++this.top] = x
    return true
  }

  /**
   * 出栈：栈非空时先取出栈顶元素，再移动栈顶指针
   */
  pop(): number | null {
    if (this.empty())
      return null
    return this.data[this.top--]
  }

  /**
   * 读栈顶元素，不改变栈
   */
  getTop(): number | null {
    if (this.empty())
      return null
    return this.data[this.top]
  }
}

const s = new SeqStack(5)
s.push(1)
s.push(2)
s.push(3)

log(`栈顶元素: ${s.getTop()}，栈长: ${s.size()}`)

let x = s.pop()
while (x !== null) {
  log(`出栈: ${x}`)
  x = s.pop()
}
log(`出栈后栈空: ${s.empty() ? '是' : '否'}`)
