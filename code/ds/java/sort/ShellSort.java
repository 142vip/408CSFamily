import java.util.Arrays;

/**
 * 希尔排序：按增量 d 分组做直接插入排序，d 逐步缩小到 1
 */
public class ShellSort {
    /**
     * 希尔排序：按递减的增量把序列分组做直接插入排序，最后对整体再做一次直接插入排序
     */
    public static void shellSort(int[] a) {
        int n = a.length;
        for (int d = n / 2; d >= 1; d /= 2) { // 增量序列 n/2, n/4, ..., 1
            for (int i = d; i < n; i++) {
                int temp = a[i];
                int j = i - d;
                while (j >= 0 && a[j] > temp) {
                    a[j + d] = a[j]; // 组内后移
                    j -= d;
                }
                a[j + d] = temp;
            }
        }
    }

    /**
     * 程序入口：用示例数据调用上述操作并输出结果
     */
    public static void main(String[] args) {
        int[] a = {49, 38, 65, 97, 76, 13, 27, 49};
        shellSort(a);
        System.out.println(Arrays.toString(a));
    }
}
