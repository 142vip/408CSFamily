#include <iostream>
using namespace std;

/**
 * 循环队列：把顺序队列的存储空间在逻辑上看成一个环
 * 约定牺牲一个单元区分队空与队满
 * front 指向队头元素，rear 指向队尾元素的下一个位置
 */

const int MaxSize = 6; // 数组容量，最多存放 MaxSize - 1 个元素

class CircularQueue {
private:
    int data[MaxSize];
    int front, rear;

public:
    CircularQueue() : front(0), rear(0) {}

    /**
     * 队空条件：front == rear
     */
    bool empty() const { return front == rear; }

    /**
     * 队满条件：队尾指针再进 1 就会追上队头指针
     */
    bool full() const { return (rear + 1) % MaxSize == front; }

    /**
     * 队列长度（元素个数）
     */
    int length() const { return (rear + MaxSize - front) % MaxSize; }

    /**
     * 入队：队尾赋值后，队尾指针循环后移 1 位
     */
    bool enqueue(int x) {
        if (full())
            return false;
        data[rear] = x;
        rear = (rear + 1) % MaxSize;
        return true;
    }

    /**
     * 出队：取出队头元素后，队头指针循环后移 1 位
     */
    bool dequeue(int& x) {
        if (empty())
            return false;
        x = data[front];
        front = (front + 1) % MaxSize;
        return true;
    }

    /**
     * 读队头元素，不出队
     */
    bool getHead(int& x) const {
        if (empty())
            return false;
        x = data[front];
        return true;
    }
};

/**
 * 程序入口：用示例数据调用上述操作并输出结果
 */
int main() {
    CircularQueue q;
    for (int i = 1; i <= 6; ++i)
        cout << "入队 " << i << ": " << (q.enqueue(i) ? "成功" : "失败（队满）") << '\n';
    cout << "当前队列长度: " << q.length() << '\n';

    int x = 0;
    q.dequeue(x);
    q.dequeue(x);
    q.getHead(x);
    cout << "出队两次后，队头元素: " << x << "，队列长度: " << q.length() << '\n';

    while (q.dequeue(x))
        cout << "出队: " << x << '\n';
    cout << "全部出队后队空: " << (q.empty() ? "是" : "否") << '\n';
    return 0;
}
