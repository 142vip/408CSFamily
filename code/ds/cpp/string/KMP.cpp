/**
 * KMP 算法：模式串下标从 1 开始，失配时主串指针不回溯
 */

#include <iostream>
#include <string>
#include <vector>
using namespace std;

/**
 * 求 next 数组：next[j] 表示第 j 个字符失配时，下一次与主串比较的位置
 */
vector<int> buildNext(const string& pattern) {
    int m = static_cast<int>(pattern.size());
    string t = " " + pattern;  // 下标 1 开始存储
    vector<int> next(m + 1);
    next[1] = 0;
    int j = 1, k = 0;  // k 为当前最长相等前后缀长度
    while (j < m) {
        if (k == 0 || t[j] == t[k]) {
            j++;
            k++;
            next[j] = k;
        } else {
            k = next[k];  // 前缀后缀不能延长，回退继续尝试
        }
    }
    return next;
}

/**
 * KMP 模式匹配：利用 next 数组，失配时只回退模式串指针，主串指针不回溯
 */
int indexKMP(const string& text, const string& pattern, const vector<int>& next) {
    string s = " " + text;
    string t = " " + pattern;
    int n = static_cast<int>(text.size());
    int m = static_cast<int>(pattern.size());
    int i = 1, j = 1;
    while (i <= n && j <= m) {
        if (j == 0 || s[i] == t[j]) {
            i++;
            j++;
        } else {
            j = next[j];  // 只回退模式串指针，主串指针不回溯
        }
    }
    return j > m ? i - m : 0;
}

/**
 * 程序入口：用示例数据调用上述操作并输出结果
 */
int main() {
    string pattern = "abaabc";
    vector<int> next = buildNext(pattern);
    for (int j = 1; j <= static_cast<int>(pattern.size()); j++) {
        cout << next[j] << ' ';  // 0 1 1 2 2 3
    }
    cout << '\n';
    cout << indexKMP("ababaabaabc", pattern, next) << '\n';  // 输出 6
    return 0;
}
