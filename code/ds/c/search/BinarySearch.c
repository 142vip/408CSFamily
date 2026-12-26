#include <stdio.h>

/**
 * 折半查找（二分查找）：要求顺序存储且关键字有序，时间复杂度 O(log n)，
 * 返回关键字在数组中的下标，查找失败返回 -1
 */
int binarySearch(const int a[], int n, int key) {
    int low = 0, high = n - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;  // 等价于向下取整 (low + high) / 2，且避免相加溢出
        if (a[mid] == key) return mid;
        if (a[mid] > key) high = mid - 1;  // 目标在左半区
        else low = mid + 1;                // 目标在右半区
    }
    return -1;
}

/**
 * 程序入口：用示例数据调用上述操作并输出结果
 */
int main(void) {
    const int a[] = {7, 10, 13, 16, 19, 29, 32, 33, 37, 41, 43};
    const int n = (int)(sizeof(a) / sizeof(a[0]));
    const int keys[] = {32, 11};
    for (int i = 0; i < 2; i++) {
        int key = keys[i];
        int pos = binarySearch(a, n, key);
        if (pos == -1) printf("%d 查找失败\n", key);
        else printf("%d 查找成功，下标 %d\n", key, pos);
    }
    return 0;
}
