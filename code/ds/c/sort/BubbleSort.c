#include <stdbool.h>
#include <stdio.h>

/**
 * 冒泡排序：每趟比较相邻元素，逆序则交换，把当前最大元素沉到末尾
 */
void bubbleSort(int a[], int n) {
    for (int i = 0; i < n - 1; i++) {
        bool swapped = false;  // 记录本趟是否发生交换
        for (int j = 0; j < n - 1 - i; j++) {
            if (a[j] > a[j + 1]) {  // 逆序则交换
                int temp = a[j];
                a[j] = a[j + 1];
                a[j + 1] = temp;
                swapped = true;
            }
        }
        if (!swapped) {
            return;  // 本趟没有交换，序列已有序，提前结束
        }
    }
}

/**
 * 程序入口：用示例数据调用上述操作并输出结果
 */
int main(void) {
    int a[] = {5, 2, 9, 1, 5, 6};
    int n = (int)(sizeof(a) / sizeof(a[0]));
    bubbleSort(a, n);
    for (int i = 0; i < n; i++) {
        printf("%d ", a[i]);
    }
    printf("\n");
    return 0;
}
