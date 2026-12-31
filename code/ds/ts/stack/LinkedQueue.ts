import { log } from 'node:console'

// 运行：node code/ds/ts/stack/LinkedQueue.ts（Node.js 23.6+ 可直接运行 TypeScript）
/**
 * 链式队列（带头结点）：用单链表存储队列
 * front 指向头结点，rear 指向队尾结点；入队在表尾，出队在表头
 */
class LinkNode {
  data: number // 数据域
  next: LinkNode | null // 指针域

  /**
   * 构造结点：保存数据并将 next 指针初始化为空
   */
  constructor(data: number, next: LinkNode | null) {
    this.data = data
    this.next = next
  }
}

class LinkedQueue {
  private front: LinkNode // 队头指针，指向头结点
  private rear: LinkNode // 队尾指针，指向队尾结点

  /**
   * 构造方法：创建头结点，队头、队尾指针均指向头结点，初始为空队列
   */
  constructor() {
    this.front = this.rear = new LinkNode(0, null) // 创建头结点，front 和 rear 同时指向它
  }

  /**
   * 队空条件：front == rear，二者都指向头结点
   */
  empty(): boolean {
    return this.front === this.rear
  }

  /**
   * 入队：在队尾插入新结点
   */
  enqueue(x: number): void {
    const node = new LinkNode(x, null)
    this.rear.next = node // 新结点接到队尾之后
    this.rear = node // 队尾指针移向新结点
  }

  /**
   * 出队：删除头结点之后的第一个结点
   */
  dequeue(): number | null {
    if (this.empty())
      return null
    const p = this.front.next! // 待出队结点
    const x = p.data
    this.front.next = p.next // 头结点越过待删结点
    if (this.rear === p) // 队列中只有一个元素，出队后要修改 rear
      this.rear = this.front
    return x
  }

  /**
   * 读队头元素，不出队
   */
  getHead(): number | null {
    if (this.empty())
      return null
    return this.front.next!.data
  }
}

const q = new LinkedQueue()
q.enqueue(10)
q.enqueue(20)
q.enqueue(30)

log(`队头元素: ${q.getHead()}`)

let x = q.dequeue()
while (x !== null) {
  log(`出队: ${x}`)
  x = q.dequeue()
}
log(`全部出队后队空: ${q.empty() ? '是' : '否'}`)
