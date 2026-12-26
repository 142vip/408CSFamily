#include <iostream>
#include <vector>
using namespace std;

/**
 * 冒泡排序：每趟比较相邻元素，逆序则交换，把当前最大元素沉到末尾
 */
void bubbleSort(vector<int>& a) {
    int n = static_cast<int>(a.size());
    for (int i = 0; i < n - 1; i++) {
        bool swapped = false;  // 记录本趟是否发生交换
        for (int j = 0; j < n - 1 - i; j++) {
            if (a[j] > a[j + 1]) {  // 逆序则交换
                swap(a[j], a[j + 1]);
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
int main() {
    vector<int> a = {5, 2, 9, 1, 5, 6};
    bubbleSort(a);
    for (int x : a) {
        cout << x << ' ';
    }
    cout << '\n';
    return 0;
}
