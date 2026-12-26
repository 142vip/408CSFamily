/**
 * 顺序栈：用一段连续的存储单元存放栈元素，top 指向栈顶元素，初始为 -1
 */
public class SeqStack {
    private final int[] data; // 存放栈元素
    private int top;          // 栈顶指针，-1 表示栈空

    /**
     * 构造方法：按容量 maxSize 分配数组，栈顶指针初始化为 -1
     */
    public SeqStack(int maxSize) {
        data = new int[maxSize];
        top = -1;
    }

    /**
     * 判断表/栈/队列是否为空
     */
    public boolean empty() {
        return top == -1;
    }

    /**
     * 判断栈/队列是否已满
     */
    public boolean full() {
        return top == data.length - 1;
    }

    /**
     * 返回当前元素个数
     */
    public int size() {
        return top + 1;
    }

    /**
     * 进栈：栈不满时先移动栈顶指针，再存入元素
     */
    public boolean push(int x) {
        if (full())
            return false;
        data[++top] = x;
        return true;
    }

    /**
     * 出栈：栈非空时先取出栈顶元素，再移动栈顶指针
     */
    public boolean pop(int[] out) {
        if (empty())
            return false;
        out[0] = data[top--];
        return true;
    }

    /**
     * 读栈顶元素，不改变栈
     */
    public Integer getTop() {
        if (empty())
            return null;
        return data[top];
    }

    /**
     * 程序入口：用示例数据调用上述操作并输出结果
     */
    public static void main(String[] args) {
        SeqStack s = new SeqStack(5);
        s.push(1);
        s.push(2);
        s.push(3);

        System.out.println("栈顶元素: " + s.getTop() + "，栈长: " + s.size());

        int[] out = new int[1];
        while (s.pop(out))
            System.out.println("出栈: " + out[0]);
        System.out.println("出栈后栈空: " + (s.empty() ? "是" : "否"));
    }
}
