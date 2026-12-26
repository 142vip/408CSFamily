#include <stdio.h>
#include <string.h>

/**
 * 简单模式匹配（BF 算法）：主串逐位与模式串比较，失配时主串指针回溯到下一位重新开始
 */
int indexBF(const char text[], const char pattern[]) {
    int n = (int)strlen(text);
    int m = (int)strlen(pattern);
    // 前面留出 1 个位置，让字符从下标 1 开始
    char s[256] = " ";
    char t[256] = " ";
    strcat(s, text);
    strcat(t, pattern);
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
int main(void) {
    printf("%d\n", indexBF("abababc", "ababc"));  // 输出 3
    return 0;
}
