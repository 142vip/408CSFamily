import java.util.Arrays;

/**
 * 基数排序（LSD）：按个位、十位、百位依次“分配”到桶中再“收集”，适用于非负整数
 */
public class RadixSort {
    /**
     * 基数排序：按最低位到最高位依次分配与收集，完成非负整数排序
     */
    public static void radixSort(int[] a) {
        int n = a.length;
        if (n == 0) {
            return;
        }
        int maxVal = 0;
        for (int x : a) {
            maxVal = Math.max(maxVal, x);
        }
        int[] tmp = new int[n];
        for (int exp = 1; maxVal / exp > 0; exp *= 10) {
            int[] count = new int[10];
            for (int x : a) {
                count[(x / exp) % 10]++; // 统计当前位各数字出现次数
            }
            for (int i = 1; i < 10; i++) {
                count[i] += count[i - 1]; // 前缀和，确定每个桶的结束位置
            }
            for (int i = n - 1; i >= 0; i--) {
                int digit = (a[i] / exp) % 10;
                tmp[--count[digit]] = a[i]; // 倒序回放，保证稳定性
            }
            System.arraycopy(tmp, 0, a, 0, n);
        }
    }

    /**
     * 程序入口：用示例数据调用上述操作并输出结果
     */
    public static void main(String[] args) {
        int[] a = {278, 109, 63, 930, 589, 184, 505};
        radixSort(a);
        System.out.println(Arrays.toString(a));
    }
}
