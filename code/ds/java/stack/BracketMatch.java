/**
 * 括号匹配：从左到右扫描表达式，遇到左括号入栈，遇到右括号与栈顶左括号配对
 */
public class BracketMatch {
    /**
     * 括号匹配：左括号入栈，右括号与栈顶括号配对，扫描完且栈空则匹配成功
     */
    static boolean bracketMatch(String expr) {
        char[] st = new char[expr.length()]; // 用数组模拟栈，只存放左括号
        int top = -1;
        for (int i = 0; i < expr.length(); i++) {
            char ch = expr.charAt(i);
            if (ch == '(' || ch == '[' || ch == '{') {
                st[++top] = ch; // 左括号入栈，等待配对
            } else if (ch == ')' || ch == ']' || ch == '}') {
                if (top == -1)
                    return false; // 栈空却遇到右括号，右括号多余
                char left = st[top--];
                // 右括号必须与栈顶左括号类型一致
                if ((ch == ')' && left != '(')
                        || (ch == ']' && left != '[')
                        || (ch == '}' && left != '{')) {
                    return false;
                }
            }
        }
        return top == -1; // 扫描结束栈空才说明所有左括号都被配对
    }

    /**
     * 程序入口：用示例数据调用上述操作并输出结果
     */
    public static void main(String[] args) {
        String[] cases = {"{[()]}", "{[()}", "(]"};
        for (String expr : cases)
            System.out.println(expr + " -> " + (bracketMatch(expr) ? "匹配" : "不匹配"));
    }
}
