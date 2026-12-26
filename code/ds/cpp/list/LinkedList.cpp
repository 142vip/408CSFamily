#include <iostream>
#include <vector>
using namespace std;

/**
 * 单链表（带头结点）：头结点的数据域不存有效元素，统一第一个位置的插入和删除操作
 */

struct LNode {
    int data;      // 数据域
    LNode* next;   // 指针域
    explicit LNode(int value = 0) : data(value), next(nullptr) {}
};

class LinkedList {
private:
    LNode* head; // 头指针，指向头结点
    int length;  // 表中元素个数（不含头结点）

    /**
     * 清空链表：释放所有数据结点，只保留头结点，表长置 0
     */
    void clear() {
        LNode* p = head->next;
        while (p != nullptr) {
            LNode* next = p->next;
            delete p;
            p = next;
        }
        head->next = nullptr;
        length = 0;
    }

public:
    LinkedList() : length(0) { head = new LNode(); }

    /**
     * 构造方法：创建头结点并初始化空链表
     */
    ~LinkedList() {
        clear();
        delete head;
    }

    bool empty() const { return head->next == nullptr; }
    int size() const { return length; }

    /**
     * 尾插法建立单链表：读入顺序与链表顺序一致
     */
    void createByTail(const vector<int>& values) {
        clear();
        LNode* r = head; // r 始终指向当前表尾结点
        for (int x : values) {
            LNode* node = new LNode(x);
            r->next = node; // 新结点接在表尾
            r = node;       // r 指向新的表尾
            length++;
        }
    }

    /**
     * 头插法建立单链表：读入顺序与链表顺序相反
     */
    void createByHead(const vector<int>& values) {
        clear();
        for (int x : values) {
            LNode* node = new LNode(x);
            node->next = head->next; // 新结点指向原第一个结点
            head->next = node;       // 头结点指向新结点
            length++;
        }
    }

    /**
     * 按序号查找：取第 i 个元素（1 <= i <= length）
     */
    bool getElem(int i, int& e) const {
        if (i < 1 || i > length)
            return false;
        LNode* p = head->next;
        int j = 1;
        while (p != nullptr && j < i) {
            p = p->next;
            j++;
        }
        e = p->data;
        return true;
    }

    /**
     * 按值查找：返回第一个值为 e 的元素的位序，找不到返回 0
     */
    int locateElem(int e) const {
        LNode* p = head->next;
        int i = 1;
        while (p != nullptr && p->data != e) {
            p = p->next;
            i++;
        }
        return p == nullptr ? 0 : i;
    }

    /**
     * 插入：在第 i 个位置插入 x（1 <= i <= length + 1）
     */
    bool listInsert(int i, int x) {
        if (i < 1 || i > length + 1)
            return false;
        // 先找到第 i - 1 个结点（前驱结点）
        LNode* p = head;
        int j = 0;
        while (p != nullptr && j < i - 1) {
            p = p->next;
            j++;
        }
        if (p == nullptr)
            return false;
        LNode* node = new LNode(x);
        node->next = p->next; // 新结点指向原第 i 个结点
        p->next = node;       // 前驱结点指向新结点
        length++;
        return true;
    }

    /**
     * 删除：删除第 i 个元素并通过 e 返回（1 <= i <= length）
     */
    bool listDelete(int i, int& e) {
        if (i < 1 || i > length)
            return false;
        // 找到第 i - 1 个结点（待删结点的前驱）
        LNode* p = head;
        int j = 0;
        while (p != nullptr && j < i - 1) {
            p = p->next;
            j++;
        }
        if (p == nullptr || p->next == nullptr)
            return false;
        LNode* q = p->next; // 待删除结点
        e = q->data;
        p->next = q->next;  // 前驱结点越过待删结点
        delete q;
        length--;
        return true;
    }

    /**
     * 输出表中所有元素，便于验证操作结果
     */
    void print() const {
        for (LNode* p = head->next; p != nullptr; p = p->next)
            cout << p->data << (p->next == nullptr ? '\n' : ' ');
    }
};

/**
 * 程序入口：用示例数据调用上述操作并输出结果
 */
int main() {
    LinkedList L;
    L.createByTail({1, 2, 3});
    cout << "尾插法建立: ";
    L.print();

    L.listInsert(2, 99);
    cout << "在第 2 个位置插入 99: ";
    L.print();

    int e = 0;
    L.getElem(3, e);
    cout << "第 3 个元素: " << e << '\n';
    cout << "值为 3 的位序: " << L.locateElem(3) << '\n';

    L.listDelete(2, e);
    cout << "删除第 2 个元素: " << e << "，当前表长: " << L.size() << '\n';
    cout << "删除后链表: ";
    L.print();

    L.createByHead({1, 2, 3});
    cout << "头插法建立: ";
    L.print();
    return 0;
}
