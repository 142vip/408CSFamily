#include <stdio.h>

/**
 * 直接插入排序：把待排序元素插入到前面已排好序的有序区
 */
void insertSort(int a[], int n) {
    for (int i = 1; i < n; i++) {
        if (a[i] < a[i - 1]) {
            int temp = a[i];
            int j = i - 1;
            while (j >= 0 && a[j] > temp) {
                a[j + 1] = a[j];  // 大于 temp 的元素后移
                j--;
            }
            a[j + 1] = temp;  // 插入到正确位置
        }
    }
}

/**
 * 程序入口：用示例数据调用上述操作并输出结果
 */
int main(void) {
    int a[] = {49, 38, 65, 97, 76, 13, 27, 49};
    int n = (int)(sizeof(a) / sizeof(a[0]));
    insertSort(a, n);
    for (int i = 0; i < n; i++) {
        printf("%d ", a[i]);
    }
    printf("\n");
    return 0;
}
