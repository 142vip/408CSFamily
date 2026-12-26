import java.util.Arrays;

/**
 * 快速排序：以区间首元素为基准，划分后递归处理左右子区间
 */
public class QuickSort {
    /**
     * 一次划分：把小于基准的元素放左边，大于基准的元素放右边，返回基准最终下标
     */
    public static int partition(int[] a, int low, int high) {
        int pivot = a[low]; // 暂存基准，a[low] 位置空出
        while (low < high) {
            while (low < high && a[high] >= pivot) {
                high--;
            }
            a[low] = a[high]; // 右侧小于基准的元素移到左端
            while (low < high && a[low] <= pivot) {
                low++;
            }
            a[high] = a[low]; // 左侧大于基准的元素移到右端
        }
        a[low] = pivot; // 基准归位
        return low;
    }

    /**
     * 快速排序：以区间首元素为枢轴划分左右子区间，再递归排序左右子区间
     */
    public static void quickSort(int[] a, int low, int high) {
        if (low < high) {
            int pos = partition(a, low, high);
            quickSort(a, low, pos - 1);
            quickSort(a, pos + 1, high);
        }
    }

    /**
     * 程序入口：用示例数据调用上述操作并输出结果
     */
    public static void main(String[] args) {
        int[] a = {49, 38, 65, 97, 76, 13, 27, 49};
        quickSort(a, 0, a.length - 1);
        System.out.println(Arrays.toString(a));
    }
}
