#include <iostream>
#include <string>
using namespace std;

/**
 * 简单模式匹配（BF 算法）：主串逐位与模式串比较，失配时主串指针回溯到下一位重新开始
 */
int indexBF(const string& text, const string& pattern) {
    string s = " " + text;  // 前面补一个空格，让字符从下标 1 开始
    string t = " " + pattern;
    int n = static_cast<int>(text.size());
    int m = static_cast<int>(pattern.size());
    int i = 1, j = 1;
    while (i <= n && j <= m) {
        if (s[i] == t[j]) {
            i++;
            j++;
        } else {
            i = i - j + 2;  // 回到本轮起点的下一个位置
            j = 1;
        }
    }
    return j > m ? i - m : 0;  // 返回模式串在主串中的起始位置，0 表示失败
}

/**
 * 程序入口：用示例数据调用上述操作并输出结果
 */
int main() {
    cout << indexBF("abababc", "ababc") << '\n';  // 输出 3
    return 0;
}
