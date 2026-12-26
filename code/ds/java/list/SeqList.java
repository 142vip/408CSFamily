/**
 * 顺序表：用一段地址连续的存储单元依次存放线性表中的元素
 * 位序 i 从 1 开始，对应数组下标 i - 1
 */
public class SeqList {
    private final int[] data; // 存放顺序表元素
    private int length;       // 当前表长

    /**
     * 构造方法：按容量 maxSize 分配存储空间，初始表长为 0
     */
    public SeqList(int maxSize) {
        data = new int[maxSize];
        length = 0;
    }

    /**
     * 返回当前元素个数
     */
    public int size() {
        return length;
    }

    /**
     * 判断表/栈/队列是否为空
     */
    public boolean empty() {
        return length == 0;
    }

    /**
     * 按位查找：取第 i 个元素（1 <= i <= length）
     */
    public Integer getElem(int i) {
        if (i < 1 || i > length)
            return null;
        return data[i - 1];
    }

    /**
     * 按值查找：返回第一个值为 e 的元素的位序，找不到返回 0
     */
    public int locateElem(int e) {
        for (int i = 0; i < length; i++) {
            if (data[i] == e)
                return i + 1;
        }
        return 0;
    }

    /**
     * 插入：在第 i 个位置插入 e（1 <= i <= length + 1）
     */
    public boolean listInsert(int i, int e) {
        if (i < 1 || i > length + 1)
            return false;
        if (length >= data.length)
            return false; // 存储空间已满
        // 第 i 个位置及之后的元素依次后移，从后往前移动避免覆盖
        for (int j = length; j >= i; j--)
            data[j] = data[j - 1];
        data[i - 1] = e;
        length++;
        return true;
    }

    /**
     * 删除：删除第 i 个元素并通过 out[0] 返回（1 <= i <= length）
     */
    public boolean listDelete(int i, int[] out) {
        if (i < 1 || i > length)
            return false;
        out[0] = data[i - 1];
        // 第 i 个位置之后的元素依次前移，从前往后移动
        for (int j = i; j < length; j++)
            data[j - 1] = data[j];
        length--;
        return true;
    }

    /**
     * 输出表中所有元素，便于验证操作结果
     */
    public void print() {
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < length; i++) {
            if (i > 0)
                sb.append(' ');
            sb.append(data[i]);
        }
        System.out.println(sb.toString());
    }

    /**
     * 程序入口：用示例数据调用上述操作并输出结果
     */
    public static void main(String[] args) {
        SeqList L = new SeqList(10);
        L.listInsert(1, 10);
        L.listInsert(2, 20);
        L.listInsert(3, 30);
        L.listInsert(2, 15); // 在第 2 个位置插入 15
        System.out.print("插入后顺序表: ");
        L.print();

        System.out.println("位序 2 的元素: " + L.getElem(2));
        System.out.println("值为 30 的位序: " + L.locateElem(30));

        int[] out = new int[1];
        L.listDelete(3, out);
        System.out.println("删除第 3 个元素: " + out[0] + "，当前表长: " + L.size());
        System.out.print("删除后顺序表: ");
        L.print();
    }
}
