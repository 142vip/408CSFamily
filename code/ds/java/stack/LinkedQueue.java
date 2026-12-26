/**
 * 链式队列（带头结点）：用单链表存储队列
 * front 指向头结点，rear 指向队尾结点；入队在表尾，出队在表头
 */
public class LinkedQueue {
    private static class LinkNode {
        int data;        // 数据域
        LinkNode next;   // 指针域

        LinkNode(int data, LinkNode next) {
            this.data = data;
            this.next = next;
        }
    }

    private LinkNode front; // 队头指针，指向头结点
    private LinkNode rear;  // 队尾指针，指向队尾结点

    /**
     * 构造方法：创建头结点，队头、队尾指针均指向头结点，初始为空队列
     */
    public LinkedQueue() {
        front = rear = new LinkNode(0, null); // 创建头结点，front 和 rear 同时指向它
    }

    /**
     * 队空条件：front == rear，二者都指向头结点
     */
    public boolean empty() {
        return front == rear;
    }

    /**
     * 入队：在队尾插入新结点
     */
    public void enqueue(int x) {
        LinkNode node = new LinkNode(x, null);
        rear.next = node; // 新结点接到队尾之后
        rear = node;      // 队尾指针移向新结点
    }

    /**
     * 出队：删除头结点之后的第一个结点
     */
    public boolean dequeue(int[] out) {
        if (empty())
            return false;
        LinkNode p = front.next; // 待出队结点
        out[0] = p.data;
        front.next = p.next;     // 头结点越过待删结点
        if (rear == p)           // 队列中只有一个元素，出队后要修改 rear
            rear = front;
        return true;
    }

    /**
     * 读队头元素，不出队
     */
    public Integer getHead() {
        if (empty())
            return null;
        return front.next.data;
    }

    /**
     * 程序入口：用示例数据调用上述操作并输出结果
     */
    public static void main(String[] args) {
        LinkedQueue q = new LinkedQueue();
        q.enqueue(10);
        q.enqueue(20);
        q.enqueue(30);

        System.out.println("队头元素: " + q.getHead());

        int[] out = new int[1];
        while (q.dequeue(out))
            System.out.println("出队: " + out[0]);
        System.out.println("全部出队后队空: " + (q.empty() ? "是" : "否"));
    }
}
