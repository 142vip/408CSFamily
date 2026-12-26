#include <iostream>
using namespace std;

/**
 * 链式队列（带头结点）：用单链表存储队列
 * front 指向头结点，rear 指向队尾结点；入队在表尾，出队在表头
 */

struct LinkNode {
    int data;           // 数据域
    LinkNode* next;     // 指针域
    explicit LinkNode(int value) : data(value), next(nullptr) {}
};

class LinkedQueue {
private:
    LinkNode* front;    // 队头指针，指向头结点
    LinkNode* rear;     // 队尾指针，指向队尾结点

public:
    /**
     * 构造方法：创建头结点，队头、队尾指针均指向头结点，初始为空队列
     */
    LinkedQueue() {
        front = rear = new LinkNode(0); // 创建头结点，front 和 rear 同时指向它
    }

    /**
     * 构造方法：创建头结点，队头、队尾指针均指向头结点，初始为空队列
     */
    ~LinkedQueue() {
        while (front != nullptr) {
            LinkNode* p = front;
            front = front->next;
            delete p;
        }
    }

    /**
     * 队空条件：front == rear，二者都指向头结点
     */
    bool empty() const { return front == rear; }

    /**
     * 入队：在队尾插入新结点
     */
    void enqueue(int x) {
        LinkNode* node = new LinkNode(x);
        rear->next = node; // 新结点接到队尾之后
        rear = node;       // 队尾指针移向新结点
    }

    /**
     * 出队：删除头结点之后的第一个结点
     */
    bool dequeue(int& x) {
        if (empty())
            return false;
        LinkNode* p = front->next; // 待出队结点
        x = p->data;
        front->next = p->next;     // 头结点越过待删结点
        if (rear == p)             // 队列中只有一个元素，出队后要修改 rear
            rear = front;
        delete p;
        return true;
    }

    /**
     * 读队头元素，不出队
     */
    bool getHead(int& x) const {
        if (empty())
            return false;
        x = front->next->data;
        return true;
    }
};

/**
 * 程序入口：用示例数据调用上述操作并输出结果
 */
int main() {
    LinkedQueue q;
    q.enqueue(10);
    q.enqueue(20);
    q.enqueue(30);

    int x = 0;
    q.getHead(x);
    cout << "队头元素: " << x << '\n';

    while (q.dequeue(x))
        cout << "出队: " << x << '\n';
    cout << "全部出队后队空: " << (q.empty() ? "是" : "否") << '\n';
    return 0;
}
