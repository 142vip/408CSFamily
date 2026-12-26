#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

/**
 * 基数排序：按最低位到最高位依次分配与收集，完成非负整数排序
 */
void radixSort(vector<int>& a) {
    int n = static_cast<int>(a.size());
    if (n == 0) {
        return;
    }
    int maxVal = *max_element(a.begin(), a.end());
    vector<int> tmp(n);
    for (int exp = 1; maxVal / exp > 0; exp *= 10) {
        vector<int> count(10, 0);
        for (int x : a) {
            count[(x / exp) % 10]++;  // 统计当前位各数字出现次数
        }
        for (int i = 1; i < 10; i++) {
            count[i] += count[i - 1];  // 前缀和，确定每个桶的结束位置
        }
        for (int i = n - 1; i >= 0; i--) {
            int digit = (a[i] / exp) % 10;
            tmp[--count[digit]] = a[i];  // 倒序回放，保证稳定性
        }
        a.swap(tmp);
    }
}

/**
 * 程序入口：用示例数据调用上述操作并输出结果
 */
int main() {
    vector<int> a = {278, 109, 63, 930, 589, 184, 505};
    radixSort(a);
    for (int x : a) {
        cout << x << ' ';
    }
    cout << '\n';
    return 0;
}
