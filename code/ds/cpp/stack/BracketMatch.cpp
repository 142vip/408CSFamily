#include <iostream>
#include <string>
#include <vector>
using namespace std;

/**
 * 括号匹配：左括号入栈，右括号与栈顶括号配对，扫描完且栈空则匹配成功
 */
bool bracketMatch(const string& expr) {
    vector<char> st; // 用数组模拟栈，只存放左括号
    for (char ch : expr) {
        if (ch == '(' || ch == '[' || ch == '{') {
            st.push_back(ch); // 左括号入栈，等待配对
        } else if (ch == ')' || ch == ']' || ch == '}') {
            if (st.empty())
                return false; // 栈空却遇到右括号，右括号多余
            char left = st.back();
            st.pop_back();
            // 右括号必须与栈顶左括号类型一致
            if ((ch == ')' && left != '(')
                || (ch == ']' && left != '[')
                || (ch == '}' && left != '{')) {
                return false;
            }
        }
    }
    return st.empty(); // 扫描结束栈空才说明所有左括号都被配对
}

/**
 * 程序入口：用示例数据调用上述操作并输出结果
 */
int main() {
    for (const string& expr : {"{[()]}", "{[()}", "(]"}) {
        cout << expr << " -> " << (bracketMatch(expr) ? "匹配" : "不匹配") << '\n';
    }
    return 0;
}
