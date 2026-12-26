import java.util.Arrays;

/**
 * 折半插入排序：用折半查找定位插入位置，再统一后移元素
 */
public class BinaryInsertSort {
    /**
     * 折半插入排序：在有序区用折半查找定位插入位置，再统一后移并插入
     */
    public static void binaryInsertSort(int[] a) {
        int n = a.length;
        for (int i = 1; i < n; i++) {
            int temp = a[i];
            int low = 0, high = i - 1;
            while (low <= high) {
                int mid = (low + high) / 2;
                if (a[mid] > temp) {
                    high = mid - 1; // 插入点在左半区
                } else {
                    low = mid + 1; // 相等时向右，保证稳定性
                }
            }
            for (int j = i - 1; j >= low; j--) {
                a[j + 1] = a[j]; // 统一后移
            }
            a[low] = temp;
        }
    }

    /**
     * 程序入口：用示例数据调用上述操作并输出结果
     */
    public static void main(String[] args) {
        int[] a = {49, 38, 65, 97, 76, 13, 27, 49};
        binaryInsertSort(a);
        System.out.println(Arrays.toString(a));
    }
}
