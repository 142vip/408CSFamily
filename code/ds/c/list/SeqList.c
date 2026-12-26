#include <stdbool.h>
#include <stdio.h>
#include <stdlib.h>

/**
 * 顺序表：用一段地址连续的存储单元依次存放线性表中的元素
 * 位序 i 从 1 开始，对应数组下标 i - 1
 */

struct SeqList {
    int *data;    // 存放顺序表元素
    int maxSize;  // 最大容量
    int length;   // 当前表长
};

/**
 * 初始化顺序表：按容量 maxSize 分配存储空间，初始表长为 0
 */
void initList(struct SeqList *L, int maxSize) {
    L->data = (int *)malloc(sizeof(int) * maxSize);
    L->maxSize = maxSize;
    L->length = 0;
}

/**
 * 释放顺序表占用的存储空间
 */
void destroyList(struct SeqList *L) {
    free(L->data);
    L->data = NULL;
    L->length = 0;
}

/**
 * 返回当前表长
 */
int size(const struct SeqList *L) {
    return L->length;
}

/**
 * 判断顺序表是否为空
 */
bool empty(const struct SeqList *L) {
    return L->length == 0;
}

/**
 * 按位查找：取第 i 个元素（1 <= i <= length）
 */
bool getElem(const struct SeqList *L, int i, int *e) {
    if (i < 1 || i > L->length)
        return false;
    *e = L->data[i - 1];
    return true;
}

/**
 * 按值查找：返回第一个值为 e 的元素的位序，找不到返回 0
 */
int locateElem(const struct SeqList *L, int e) {
    for (int i = 0; i < L->length; i++) {
        if (L->data[i] == e)
            return i + 1;
    }
    return 0;
}

/**
 * 插入：在第 i 个位置插入 e（1 <= i <= length + 1）
 */
bool listInsert(struct SeqList *L, int i, int e) {
    if (i < 1 || i > L->length + 1)
        return false;
    if (L->length >= L->maxSize)
        return false;  // 存储空间已满
    // 第 i 个位置及之后的元素依次后移，从后往前移动避免覆盖
    for (int j = L->length; j >= i; j--)
        L->data[j] = L->data[j - 1];
    L->data[i - 1] = e;
    L->length++;
    return true;
}

/**
 * 删除：删除第 i 个元素并用 e 返回（1 <= i <= length）
 */
bool listDelete(struct SeqList *L, int i, int *e) {
    if (i < 1 || i > L->length)
        return false;
    *e = L->data[i - 1];
    // 第 i 个位置之后的元素依次前移，从前往后移动
    for (int j = i; j < L->length; j++)
        L->data[j - 1] = L->data[j];
    L->length--;
    return true;
}

/**
 * 输出表中所有元素，便于验证操作结果
 */
void print(const struct SeqList *L) {
    for (int i = 0; i < L->length; i++)
        printf("%d%c", L->data[i], i + 1 == L->length ? '\n' : ' ');
}

/**
 * 程序入口：用示例数据调用上述操作并输出结果
 */
int main(void) {
    struct SeqList L;
    initList(&L, 10);
    listInsert(&L, 1, 10);
    listInsert(&L, 2, 20);
    listInsert(&L, 3, 30);
    listInsert(&L, 2, 15);  // 在第 2 个位置插入 15
    printf("插入后顺序表: ");
    print(&L);

    int e = 0;
    getElem(&L, 2, &e);
    printf("位序 2 的元素: %d\n", e);
    printf("值为 30 的位序: %d\n", locateElem(&L, 30));

    listDelete(&L, 3, &e);
    printf("删除第 3 个元素: %d，当前表长: %d\n", e, size(&L));
    printf("删除后顺序表: ");
    print(&L);
    destroyList(&L);
    return 0;
}
