#include <stdio.h>

/**
 * 简单选择排序：每趟从未排序区选出最小元素，放到已排序区末尾
 */
void selectSort(int a[], int n) {
    for (int i = 0; i < n - 1; i++) {
        int minIdx = i;  // 记录本轮最小元素的下标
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
int main(void) {
    int a[] = {49, 38, 65, 97, 76, 13, 27, 49};
    int n = (int)(sizeof(a) / sizeof(a[0]));
    selectSort(a, n);
    for (int i = 0; i < n; i++) {
        printf("%d ", a[i]);
    }
    printf("\n");
    return 0;
}
