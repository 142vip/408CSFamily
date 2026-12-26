/**
 * 循环队列：把顺序队列的存储空间在逻辑上看成一个环
 * 约定牺牲一个单元区分队空与队满
 * front 指向队头元素，rear 指向队尾元素的下一个位置
 */
public class CircularQueue {
    private static final int MaxSize = 6; // 数组容量，最多存放 MaxSize - 1 个元素

    private final int[] data = new int[MaxSize];
    private int front, rear;

    /**
     * 构造方法：分配循环队列数组并初始化队头、队尾指针
     */
    public CircularQueue() {
        front = 0;
        rear = 0;
    }

    /**
     * 队空条件：front == rear
     */
    public boolean empty() {
        return front == rear;
    }

    /**
     * 队满条件：队尾指针再进 1 就会追上队头指针
     */
    public boolean full() {
        return (rear + 1) % MaxSize == front;
    }

    /**
     * 队列长度（元素个数）
     */
    public int length() {
        return (rear + MaxSize - front) % MaxSize;
    }

    /**
     * 入队：队尾赋值后，队尾指针循环后移 1 位
     */
    public boolean enqueue(int x) {
        if (full())
            return false;
        data[rear] = x;
        rear = (rear + 1) % MaxSize;
        return true;
    }

    /**
     * 出队：取出队头元素后，队头指针循环后移 1 位
     */
    public boolean dequeue(int[] out) {
        if (empty())
            return false;
        out[0] = data[front];
        front = (front + 1) % MaxSize;
        return true;
    }

    /**
     * 读队头元素，不出队
     */
    public Integer getHead() {
        if (empty())
            return null;
        return data[front];
    }

    /**
     * 程序入口：用示例数据调用上述操作并输出结果
     */
    public static void main(String[] args) {
        CircularQueue q = new CircularQueue();
        for (int i = 1; i <= 6; i++)
            System.out.println("入队 " + i + ": " + (q.enqueue(i) ? "成功" : "失败（队满）"));
        System.out.println("当前队列长度: " + q.length());

        int[] out = new int[1];
        q.dequeue(out);
        q.dequeue(out);
        System.out.println("出队两次后，队头元素: " + q.getHead() + "，队列长度: " + q.length());

        while (q.dequeue(out))
            System.out.println("出队: " + out[0]);
        System.out.println("全部出队后队空: " + (q.empty() ? "是" : "否"));
    }
}
