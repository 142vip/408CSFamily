/**
 * 链栈：以单链表实现栈，栈顶设在链表头部，不需要头结点
 * 进栈、出栈都在表头进行，时间复杂度均为 O(1)
 */
public class LinkedStack {
    private static class StackNode {
        int data;          // 数据域
        StackNode next;    // 指针域，指向下一个结点

        StackNode(int data, StackNode next) {
            this.data = data;
            this.next = next;
        }
    }

    private StackNode top; // 栈顶指针，null 表示栈空
    private int count;     // 栈中元素个数

    /**
     * 构造方法：创建头结点，初始为空栈
     */
    public LinkedStack() {
        top = null;
        count = 0;
    }

    /**
     * 判断表/栈/队列是否为空
     */
    public boolean empty() {
        return top == null;
    }

    /**
     * 返回当前元素个数
     */
    public int size() {
        return count;
    }

    /**
     * 进栈：新结点插在表头，成为新的栈顶
     */
    public void push(int x) {
        top = new StackNode(x, top);
        count++;
    }

    /**
     * 出栈：删除表头结点
     */
    public boolean pop(int[] out) {
        if (empty())
            return false;
        StackNode p = top; // 待出栈结点
        out[0] = p.data;
        top = p.next;      // 栈顶指针移向其后继结点
        count--;
        return true;
    }

    /**
     * 读栈顶元素
     */
    public Integer getTop() {
        if (empty())
            return null;
        return top.data;
    }

    /**
     * 程序入口：用示例数据调用上述操作并输出结果
     */
    public static void main(String[] args) {
        LinkedStack s = new LinkedStack();
        s.push(10);
        s.push(20);
        s.push(30);

        System.out.println("栈顶元素: " + s.getTop() + "，栈长: " + s.size());

        int[] out = new int[1];
        while (s.pop(out))
            System.out.println("出栈: " + out[0]);
        System.out.println("出栈后栈空: " + (s.empty() ? "是" : "否"));
    }
}
