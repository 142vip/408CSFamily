#include <iostream>
#include <vector>
using namespace std;

/**
 * 顺序表：用一段地址连续的存储单元依次存放线性表中的元素
 * 位序 i 从 1 开始，对应数组下标 i - 1
 */

class SeqList {
private:
    vector<int> data; // 存放顺序表元素
    int length;       // 当前表长

public:
    explicit SeqList(int maxSize) : data(maxSize), length(0) {}

    int size() const { return length; }
    bool empty() const { return length == 0; }

    /**
     * 按位查找：取第 i 个元素（1 <= i <= length）
     */
    bool getElem(int i, int& e) const {
        if (i < 1 || i > length)
            return false;
        e = data[i - 1];
        return true;
    }

    /**
     * 按值查找：返回第一个值为 e 的元素的位序，找不到返回 0
     */
    int locateElem(int e) const {
        for (int i = 0; i < length; i++) {
            if (data[i] == e)
                return i + 1;
        }
        return 0;
    }

    /**
     * 插入：在第 i 个位置插入 e（1 <= i <= length + 1）
     */
    bool listInsert(int i, int e) {
        if (i < 1 || i > length + 1)
            return false;
        if (length >= (int)data.size())
            return false; // 存储空间已满
        // 第 i 个位置及之后的元素依次后移，从后往前移动避免覆盖
        for (int j = length; j >= i; j--)
            data[j] = data[j - 1];
        data[i - 1] = e;
        length++;
        return true;
    }

    /**
     * 删除：删除第 i 个元素并用 e 返回（1 <= i <= length）
     */
    bool listDelete(int i, int& e) {
        if (i < 1 || i > length)
            return false;
        e = data[i - 1];
        // 第 i 个位置之后的元素依次前移，从前往后移动
        for (int j = i; j < length; j++)
            data[j - 1] = data[j];
        length--;
        return true;
    }

    /**
     * 输出表中所有元素，便于验证操作结果
     */
    void print() const {
        for (int i = 0; i < length; i++)
            cout << data[i] << (i + 1 == length ? '\n' : ' ');
    }
};

/**
 * 程序入口：用示例数据调用上述操作并输出结果
 */
int main() {
    SeqList L(10);
    L.listInsert(1, 10);
    L.listInsert(2, 20);
    L.listInsert(3, 30);
    L.listInsert(2, 15); // 在第 2 个位置插入 15
    cout << "插入后顺序表: ";
    L.print();

    int e = 0;
    L.getElem(2, e);
    cout << "位序 2 的元素: " << e << '\n';
    cout << "值为 30 的位序: " << L.locateElem(30) << '\n';

    L.listDelete(3, e);
    cout << "删除第 3 个元素: " << e << "，当前表长: " << L.size() << '\n';
    cout << "删除后顺序表: ";
    L.print();
    return 0;
}
