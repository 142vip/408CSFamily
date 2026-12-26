import java.util.Arrays;

/**
 * 简单选择排序：每趟从未排序区间中选出最小元素，与区间首元素交换
 */
public class SelectSort {
    /**
     * 简单选择排序：每趟从未排序区选出最小元素，放到已排序区末尾
     */
    public static void selectSort(int[] a) {
        int n = a.length;
        for (int i = 0; i < n - 1; i++) {
            int minIdx = i; // 记录本轮最小元素的下标
            for (int j = i + 1; j < n; j++) {
                if (a[j] < a[minIdx]) {
                    minIdx = j;
                }
            }
            if (minIdx != i) {
                int temp = a[i];
                a[i] = a[minIdx];
                a[minIdx] = temp;
            }
        }
    }

    /**
     * 程序入口：用示例数据调用上述操作并输出结果
     */
    public static void main(String[] args) {
        int[] a = {49, 38, 65, 97, 76, 13, 27, 49};
        selectSort(a);
        System.out.println(Arrays.toString(a));
    }
}
