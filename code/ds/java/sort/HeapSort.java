import java.util.Arrays;

/**
 * 堆排序：大根堆建堆后，反复把堆顶换到末尾并向下调整，得到升序序列
 */
public class HeapSort {
    /**
     * 向下调整：把 a[k] 下沉到合适位置，n 为当前堆的大小
     */
    public static void siftDown(int[] a, int k, int n) {
        int temp = a[k];
        for (int i = 2 * k + 1; i < n; i = 2 * i + 1) {
            if (i + 1 < n && a[i + 1] > a[i]) {
                i++; // 取较大的孩子
            }
            if (temp >= a[i]) {
                break;
            }
            a[k] = a[i]; // 较大孩子上移
            k = i;
        }
        a[k] = temp;
    }

    /**
     * 堆排序：先自底向上建大根堆，再反复把堆顶换到末尾并向下调整剩余堆
     */
    public static void heapSort(int[] a) {
        int n = a.length;
        // 建大根堆：从最后一个非叶结点开始自底向上调整
        for (int i = n / 2 - 1; i >= 0; i--) {
            siftDown(a, i, n);
        }
        // 每次把堆顶最大值换到未排序区间末尾，再调整剩余堆
        for (int i = n - 1; i > 0; i--) {
            int temp = a[0];
            a[0] = a[i];
            a[i] = temp;
            siftDown(a, 0, i);
        }
    }

    /**
     * 程序入口：用示例数据调用上述操作并输出结果
     */
    public static void main(String[] args) {
        int[] a = {49, 38, 65, 97, 76, 13, 27, 49};
        heapSort(a);
        System.out.println(Arrays.toString(a));
    }
}
