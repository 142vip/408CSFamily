#include <stdbool.h>
#include <stdio.h>

/**
 * 括号匹配：左括号入栈，右括号与栈顶括号配对，扫描完且栈空则匹配成功
 */
bool bracketMatch(const char expr[]) {
    char st[256];  // 用数组模拟栈，只存放左括号
    int top = -1;
    for (int i = 0; expr[i] != '\0'; i++) {
        char ch = expr[i];
        if (ch == '(' || ch == '[' || ch == '{') {
            st[++top] = ch;  // 左括号入栈，等待配对
        } else if (ch == ')' || ch == ']' || ch == '}') {
            if (top == -1)
                return false;  // 栈空却遇到右括号，右括号多余
            char left = st[top--];
            // 右括号必须与栈顶左括号类型一致
            if ((ch == ')' && left != '(')
                || (ch == ']' && left != '[')
                || (ch == '}' && left != '{')) {
                return false;
            }
        }
    }
    return top == -1;  // 扫描结束栈空才说明所有左括号都被配对
}

/**
 * 程序入口：用示例数据调用上述操作并输出结果
 */
int main(void) {
    const char *exprs[] = {"{[()]}", "{[()}", "(]"};
    for (int i = 0; i < 3; i++) {
        printf("%s -> %s\n", exprs[i], bracketMatch(exprs[i]) ? "匹配" : "不匹配");
    }
    return 0;
}
