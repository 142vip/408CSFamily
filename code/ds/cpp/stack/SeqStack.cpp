#include <iostream>
#include <vector>
using namespace std;

/**
 * 顺序栈：用一段连续的存储单元存放栈元素，top 指向栈顶元素，初始为 -1
 */

class SeqStack {
private:
    vector<int> data; // 存放栈元素
    int top;          // 栈顶指针，-1 表示栈空

public:
    explicit SeqStack(int maxSize) : data(maxSize), top(-1) {}

    bool empty() const { return top == -1; }
    bool full() const { return top == (int)data.size() - 1; }
    int size() const { return top + 1; }

    /**
     * 进栈：栈不满时先移动栈顶指针，再存入元素
     */
    bool push(int x) {
        if (full())
            return false;
        data[++top] = x;
        return true;
    }

    /**
     * 出栈：栈非空时先取出栈顶元素，再移动栈顶指针
     */
    bool pop(int& x) {
        if (empty())
            return false;
        x = data[top--];
        return true;
    }

    /**
     * 读栈顶元素，不改变栈
     */
    bool getTop(int& x) const {
        if (empty())
            return false;
        x = data[top];
        return true;
    }
};

/**
 * 程序入口：用示例数据调用上述操作并输出结果
 */
int main() {
    SeqStack s(5);
    s.push(1);
    s.push(2);
    s.push(3);

    int x = 0;
    s.getTop(x);
    cout << "栈顶元素: " << x << "，栈长: " << s.size() << '\n';

    while (s.pop(x))
        cout << "出栈: " << x << '\n';
    cout << "出栈后栈空: " << (s.empty() ? "是" : "否") << '\n';
    return 0;
}
