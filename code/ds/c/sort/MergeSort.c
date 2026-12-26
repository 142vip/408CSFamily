/**
 * 二路归并排序：分治思想，先分别排好左右子区间，再合并两个有序区间
 */

#include <stdio.h>

/**
 * 合并 a[low..mid] 和 a[mid+1..high]，结果写回 a，tmp 为辅助数组
 */
void merge(int a[], int tmp[], int low, int mid, int high) {
    int i = low, j = mid + 1, k = low;
    while (i <= mid && j <= high) {
        if (a[i] <= a[j]) {
            tmp[k++] = a[i++];  // 相等时优先取左边，保证稳定
        } else {
            tmp[k++] = a[j++];
        }
    }
    while (i <= mid) {
        tmp[k++] = a[i++];
    }
    while (j <= high) {
        tmp[k++] = a[j++];
    }
    for (int t = low; t <= high; t++) {
        a[t] = tmp[t];
    }
}

/**
 * 归并排序：递归把区间对半分，再把左右两个有序子区间合并成一个有序区间
 */
void mergeSort(int a[], int tmp[], int low, int high) {
    if (low >= high) {
        return;
    }
    int mid = low + (high - low) / 2;
    mergeSort(a, tmp, low, mid);
    mergeSort(a, tmp, mid + 1, high);
    merge(a, tmp, low, mid, high);
}

/**
 * 程序入口：用示例数据调用上述操作并输出结果
 */
int main(void) {
    int a[] = {49, 38, 65, 97, 76, 13, 27, 49};
    int n = (int)(sizeof(a) / sizeof(a[0]));
    int tmp[32];
    mergeSort(a, tmp, 0, n - 1);
    for (int i = 0; i < n; i++) {
        printf("%d ", a[i]);
    }
    printf("\n");
    return 0;
}
