/**
 * 散列表：除留余数法 + 线性探测法（开放定址），演示插入、查找与查找成功 ASL
 */
public class HashTable {
    static final int TABLE_SIZE = 13;
    static final int EMPTY = -1;

    /**
     * 散列函数（除留余数法）：对关键字取模得到散列地址
     */
    static int hashFunc(int key) {
        return key % TABLE_SIZE; // 除留余数法，p 取不大于表长的最大质数 13
    }

    /**
     * 插入：线性探测遇到冲突时依次向后寻找空位，返回最终存放的下标
     */
    static int insertKey(int[] table, int key) {
        int pos = hashFunc(key);
        while (table[pos] != EMPTY) {
            pos = (pos + 1) % TABLE_SIZE; // 探测下一个位置，到表尾回绕
        }
        table[pos] = key;
        return pos;
    }

    /**
     * 查找：返回比较次数；遇到空位置说明查找失败，返回 0
     */
    static int searchKey(int[] table, int key) {
        int pos = hashFunc(key);
        int count = 1;
        while (table[pos] != EMPTY) {
            if (table[pos] == key) return count;
            pos = (pos + 1) % TABLE_SIZE;
            count++;
        }
        return 0;
    }

    /**
     * 程序入口：用示例数据调用上述操作并输出结果
     */
    public static void main(String[] args) {
        int[] table = new int[TABLE_SIZE];
        for (int i = 0; i < TABLE_SIZE; i++) table[i] = EMPTY;
        int[] keys = {19, 14, 23, 1, 68, 20, 84, 27, 55, 11, 10, 79};
        for (int key : keys) insertKey(table, key);

        StringBuilder line = new StringBuilder("散列表（下标 0 ~ 12）：\n");
        for (int i = 0; i < TABLE_SIZE; i++) {
            line.append(i).append(":").append(table[i] == EMPTY ? "空" : String.valueOf(table[i]));
            line.append(i + 1 == TABLE_SIZE ? "\n" : "  ");
        }
        System.out.print(line);

        int total = 0;
        for (int key : keys) {
            int count = searchKey(table, key);
            System.out.println("查找 " + key + " 比较 " + count + " 次");
            total += count;
        }
        System.out.println("ASL(成功) = " + total + " / " + keys.length + " = " + (double) total / keys.length); // 2.5
    }
}
