/**
 * 单链表（带头结点）：头结点的数据域不存有效元素，统一第一个位置的插入和删除操作
 */
public class LinkedList {
    private static class LNode {
        int data;      // 数据域
        LNode next;    // 指针域

        LNode(int data, LNode next) {
            this.data = data;
            this.next = next;
        }
    }

    private final LNode head; // 头指针，指向头结点
    private int length;       // 表中元素个数（不含头结点）

    /**
     * 构造方法：创建头结点并初始化空链表
     */
    public LinkedList() {
        head = new LNode(0, null);
        length = 0;
    }

    /**
     * 判断表/栈/队列是否为空
     */
    public boolean empty() {
        return head.next == null;
    }

    /**
     * 返回当前元素个数
     */
    public int size() {
        return length;
    }

    /**
     * 尾插法建立单链表：读入顺序与链表顺序一致
     */
    public void createByTail(int[] values) {
        head.next = null;
        length = 0;
        LNode r = head; // r 始终指向当前表尾结点
        for (int x : values) {
            LNode node = new LNode(x, null);
            r.next = node; // 新结点接在表尾
            r = node;      // r 指向新的表尾
            length++;
        }
    }

    /**
     * 头插法建立单链表：读入顺序与链表顺序相反
     */
    public void createByHead(int[] values) {
        head.next = null;
        length = 0;
        for (int x : values) {
            LNode node = new LNode(x, head.next); // 新结点指向原第一个结点
            head.next = node;                     // 头结点指向新结点
            length++;
        }
    }

    /**
     * 按序号查找：取第 i 个元素（1 <= i <= length）
     */
    public Integer getElem(int i) {
        if (i < 1 || i > length)
            return null;
        LNode p = head.next;
        int j = 1;
        while (p != null && j < i) {
            p = p.next;
            j++;
        }
        return p.data;
    }

    /**
     * 按值查找：返回第一个值为 e 的元素的位序，找不到返回 0
     */
    public int locateElem(int e) {
        LNode p = head.next;
        int i = 1;
        while (p != null && p.data != e) {
            p = p.next;
            i++;
        }
        return p == null ? 0 : i;
    }

    /**
     * 插入：在第 i 个位置插入 x（1 <= i <= length + 1）
     */
    public boolean listInsert(int i, int x) {
        if (i < 1 || i > length + 1)
            return false;
        // 先找到第 i - 1 个结点（前驱结点）
        LNode p = head;
        int j = 0;
        while (p != null && j < i - 1) {
            p = p.next;
            j++;
        }
        if (p == null)
            return false;
        LNode node = new LNode(x, p.next); // 新结点指向原第 i 个结点
        p.next = node;                     // 前驱结点指向新结点
        length++;
        return true;
    }

    /**
     * 删除：删除第 i 个元素并通过 out[0] 返回（1 <= i <= length）
     */
    public boolean listDelete(int i, int[] out) {
        if (i < 1 || i > length)
            return false;
        // 找到第 i - 1 个结点（待删结点的前驱）
        LNode p = head;
        int j = 0;
        while (p != null && j < i - 1) {
            p = p.next;
            j++;
        }
        if (p == null || p.next == null)
            return false;
        LNode q = p.next; // 待删除结点
        out[0] = q.data;
        p.next = q.next;  // 前驱结点越过待删结点
        length--;
        return true;
    }

    /**
     * 输出表中所有元素，便于验证操作结果
     */
    public void print() {
        StringBuilder sb = new StringBuilder();
        for (LNode p = head.next; p != null; p = p.next) {
            if (sb.length() > 0)
                sb.append(' ');
            sb.append(p.data);
        }
        System.out.println(sb.toString());
    }

    /**
     * 程序入口：用示例数据调用上述操作并输出结果
     */
    public static void main(String[] args) {
        LinkedList L = new LinkedList();
        L.createByTail(new int[]{1, 2, 3});
        System.out.print("尾插法建立: ");
        L.print();

        L.listInsert(2, 99);
        System.out.print("在第 2 个位置插入 99: ");
        L.print();

        System.out.println("第 3 个元素: " + L.getElem(3));
        System.out.println("值为 3 的位序: " + L.locateElem(3));

        int[] out = new int[1];
        L.listDelete(2, out);
        System.out.println("删除第 2 个元素: " + out[0] + "，当前表长: " + L.size());
        System.out.print("删除后链表: ");
        L.print();

        L.createByHead(new int[]{1, 2, 3});
        System.out.print("头插法建立: ");
        L.print();
    }
}
