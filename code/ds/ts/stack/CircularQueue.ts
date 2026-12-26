// 运行：node code/ds/ts/stack/CircularQueue.ts（Node.js 23.6+ 可直接运行 TypeScript）
/**
 * 循环队列：把顺序队列的存储空间在逻辑上看成一个环
 * 约定牺牲一个单元区分队空与队满
 * front 指向队头元素，rear 指向队尾元素的下一个位置
 */
/* 数组容量，最多存放 MaxSize - 1 个元素 */
const MaxSize = 6

class CircularQueue {
  private data: number[]
  private front: number
  private rear: number

  /**
   * 构造方法：分配循环队列数组并初始化队头、队尾指针
   */
  constructor() {
    this.data = Array.from({ length: MaxSize }, () => 0)
    this.front = 0
    this.rear = 0
  }

  /**
   * 队空条件：front == rear
   */
  empty(): boolean {
    return this.front === this.rear
  }

  /**
   * 队满条件：队尾指针再进 1 就会追上队头指针
   */
  full(): boolean {
    return (this.rear + 1) % MaxSize === this.front
  }

  /**
   * 队列长度（元素个数）
   */
  length(): number {
    return (this.rear + MaxSize - this.front) % MaxSize
  }

  /**
   * 入队：队尾赋值后，队尾指针循环后移 1 位
   */
  enqueue(x: number): boolean {
    if (this.full())
      return false
    this.data[this.rear] = x
    this.rear = (this.rear + 1) % MaxSize
    return true
  }

  /**
   * 出队：取出队头元素后，队头指针循环后移 1 位
   */
  dequeue(): number | null {
    if (this.empty())
      return null
    const x = this.data[this.front]
    this.front = (this.front + 1) % MaxSize
    return x
  }

  /**
   * 读队头元素，不出队
   */
  getHead(): number | null {
    if (this.empty())
      return null
    return this.data[this.front]
  }
}

const q = new CircularQueue()
for (let i = 1; i <= 6; i++)
  console.log(`入队 ${i}: ${q.enqueue(i) ? '成功' : '失败（队满）'}`)
console.log(`当前队列长度: ${q.length()}`)

q.dequeue()
q.dequeue()
console.log(`出队两次后，队头元素: ${q.getHead()}，队列长度: ${q.length()}`)

let x = q.dequeue()
while (x !== null) {
  console.log(`出队: ${x}`)
  x = q.dequeue()
}
console.log(`全部出队后队空: ${q.empty() ? '是' : '否'}`)
