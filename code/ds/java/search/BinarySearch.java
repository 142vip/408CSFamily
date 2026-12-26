/**
 * 折半查找（二分查找）：要求顺序存储且关键字有序，时间复杂度 O(log n)
 */
public class BinarySearch {
    /**
     * 返回关键字在数组中的下标，查找失败返回 -1
     */
    static int binarySearch(int[] a, int key) {
        int low = 0, high = a.length - 1;
        while (low <= high) {
            int mid = low + (high - low) / 2; // 等价于向下取整 (low + high) / 2，且避免相加溢出
            if (a[mid] == key) return mid;
            if (a[mid] > key) high = mid - 1; // 目标在左半区
            else low = mid + 1;               // 目标在右半区
        }
        return -1;
    }

    /**
     * 程序入口：用示例数据调用上述操作并输出结果
     */
    public static void main(String[] args) {
        int[] a = {7, 10, 13, 16, 19, 29, 32, 33, 37, 41, 43};
        for (int key : new int[]{32, 11}) {
            int pos = binarySearch(a, key);
            if (pos == -1) System.out.println(key + " 查找失败");
            else System.out.println(key + " 查找成功，下标 " + pos);
        }
    }
}
