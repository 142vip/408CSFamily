#include <stdio.h>

/**
 * 基数排序：按最低位到最高位依次分配与收集，完成非负整数排序
 */
void radixSort(int a[], int n) {
    if (n == 0) {
        return;
    }
    int maxVal = a[0];
    for (int i = 1; i < n; i++) {
        if (a[i] > maxVal) maxVal = a[i];
    }
    int tmp[64];
    for (int exp = 1; maxVal / exp > 0; exp *= 10) {
        int count[10] = {0};
        for (int i = 0; i < n; i++) {
            count[(a[i] / exp) % 10]++;  // 统计当前位各数字出现次数
        }
        for (int i = 1; i < 10; i++) {
            count[i] += count[i - 1];  // 前缀和，确定每个桶的结束位置
        }
        for (int i = n - 1; i >= 0; i--) {
            int digit = (a[i] / exp) % 10;
            tmp[--count[digit]] = a[i];  // 倒序回放，保证稳定性
        }
        for (int i = 0; i < n; i++) {
            a[i] = tmp[i];
        }
    }
}

/**
 * 程序入口：用示例数据调用上述操作并输出结果
 */
int main(void) {
    int a[] = {278, 109, 63, 930, 589, 184, 505};
    int n = (int)(sizeof(a) / sizeof(a[0]));
    radixSort(a, n);
    for (int i = 0; i < n; i++) {
        printf("%d ", a[i]);
    }
    printf("\n");
    return 0;
}
