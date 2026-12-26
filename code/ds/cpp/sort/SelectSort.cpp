#include <iostream>
#include <vector>
using namespace std;

/**
 * 简单选择排序：每趟从未排序区选出最小元素，放到已排序区末尾
 */
void selectSort(vector<int>& a) {
    int n = static_cast<int>(a.size());
    for (int i = 0; i < n - 1; i++) {
        int minIdx = i;  // 记录本轮最小元素的下标
        for (int j = i + 1; j < n; j++) {
            if (a[j] < a[minIdx]) {
                minIdx = j;
            }
        }
        if (minIdx != i) {
            swap(a[i], a[minIdx]);
        }
    }
}

/**
 * 程序入口：用示例数据调用上述操作并输出结果
 */
int main() {
    vector<int> a = {49, 38, 65, 97, 76, 13, 27, 49};
    selectSort(a);
    for (int x : a) {
        cout << x << ' ';
    }
    cout << '\n';
    return 0;
}
