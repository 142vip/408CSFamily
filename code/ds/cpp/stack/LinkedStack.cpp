#include <iostream>
using namespace std;

/**
 * 链栈：以单链表实现栈，栈顶设在链表头部，不需要头结点
 * 进栈、出栈都在表头进行，时间复杂度均为 O(1)
 */

struct StackNode {
    int data;           // 数据域
    StackNode* next;    // 指针域，指向下一个结点
};

class LinkedStack {
private:
    StackNode* top;     // 栈顶指针，NULL 表示栈空
    int count;          // 栈中元素个数

public:
    LinkedStack() : top(nullptr), count(0) {}

    /**
     * 释放所有结点
     */
    ~LinkedStack() {
        while (top != nullptr) {
            StackNode* p = top;
            top = top->next;
            delete p;
        }
    }

    bool empty() const { return top == nullptr; }
    int size() const { return count; }

    /**
     * 进栈：新结点插在表头，成为新的栈顶
     */
    void push(int x) {
        StackNode* node = new StackNode;
        node->data = x;
        node->next = top; // 新结点指向原栈顶
        top = node;       // 栈顶指针移向新结点
        count++;
    }

    /**
     * 出栈：删除表头结点
     */
    bool pop(int& x) {
        if (empty())
            return false;
        StackNode* p = top; // 待出栈结点
        x = p->data;
        top = p->next;      // 栈顶指针移向其后继结点
        delete p;
        count--;
        return true;
    }

    /**
     * 读栈顶元素
     */
    bool getTop(int& x) const {
        if (empty())
            return false;
        x = top->data;
        return true;
    }
};

/**
 * 程序入口：用示例数据调用上述操作并输出结果
 */
int main() {
    LinkedStack s;
    s.push(10);
    s.push(20);
    s.push(30);

    int x = 0;
    s.getTop(x);
    cout << "栈顶元素: " << x << "，栈长: " << s.size() << '\n';

    while (s.pop(x))
        cout << "出栈: " << x << '\n';
    cout << "出栈后栈空: " << (s.empty() ? "是" : "否") << '\n';
    return 0;
}
