#include <stdbool.h>
#include <stdio.h>
#include <stdlib.h>

/**
 * 单链表（带头结点）：头结点的数据域不存有效元素，统一第一个位置的插入和删除操作
 */

struct LNode {
    int data;            // 数据域
    struct LNode *next;  // 指针域
};

struct LinkedList {
    struct LNode *head;  // 头指针，指向头结点
    int length;          // 表中元素个数（不含头结点）
};

/**
 * 创建结点：数据域为 value，指针域置空
 */
struct LNode *newNode(int value) {
    struct LNode *node = (struct LNode *)malloc(sizeof(struct LNode));
    node->data = value;
    node->next = NULL;
    return node;
}

/**
 * 清空链表：释放所有数据结点，只保留头结点，表长置 0
 */
void clear(struct LinkedList *L) {
    struct LNode *p = L->head->next;
    while (p != NULL) {
        struct LNode *next = p->next;
        free(p);
        p = next;
    }
    L->head->next = NULL;
    L->length = 0;
}

/**
 * 初始化链表：创建头结点并清空表长
 */
void initList(struct LinkedList *L) {
    L->head = newNode(0);
    L->length = 0;
}

/**
 * 销毁链表：释放数据结点与头结点
 */
void destroyList(struct LinkedList *L) {
    clear(L);
    free(L->head);
    L->head = NULL;
}

/**
 * 判断链表是否为空
 */
bool empty(const struct LinkedList *L) {
    return L->head->next == NULL;
}

/**
 * 返回表中元素个数（不含头结点）
 */
int size(const struct LinkedList *L) {
    return L->length;
}

/**
 * 尾插法建立单链表：读入顺序与链表顺序一致
 */
void createByTail(struct LinkedList *L, const int values[], int n) {
    clear(L);
    struct LNode *r = L->head;  // r 始终指向当前表尾结点
    for (int i = 0; i < n; i++) {
        struct LNode *node = newNode(values[i]);
        r->next = node;  // 新结点接在表尾
        r = node;        // r 指向新的表尾
        L->length++;
    }
}

/**
 * 头插法建立单链表：读入顺序与链表顺序相反
 */
void createByHead(struct LinkedList *L, const int values[], int n) {
    clear(L);
    for (int i = 0; i < n; i++) {
        struct LNode *node = newNode(values[i]);
        node->next = L->head->next;  // 新结点指向原第一个结点
        L->head->next = node;        // 头结点指向新结点
        L->length++;
    }
}

/**
 * 按序号查找：取第 i 个元素（1 <= i <= length）
 */
bool getElem(const struct LinkedList *L, int i, int *e) {
    if (i < 1 || i > L->length)
        return false;
    struct LNode *p = L->head->next;
    int j = 1;
    while (p != NULL && j < i) {
        p = p->next;
        j++;
    }
    *e = p->data;
    return true;
}

/**
 * 按值查找：返回第一个值为 e 的元素的位序，找不到返回 0
 */
int locateElem(const struct LinkedList *L, int e) {
    struct LNode *p = L->head->next;
    int i = 1;
    while (p != NULL && p->data != e) {
        p = p->next;
        i++;
    }
    return p == NULL ? 0 : i;
}

/**
 * 插入：在第 i 个位置插入 x（1 <= i <= length + 1）
 */
bool listInsert(struct LinkedList *L, int i, int x) {
    if (i < 1 || i > L->length + 1)
        return false;
    // 先找到第 i - 1 个结点（前驱结点）
    struct LNode *p = L->head;
    int j = 0;
    while (p != NULL && j < i - 1) {
        p = p->next;
        j++;
    }
    if (p == NULL)
        return false;
    struct LNode *node = newNode(x);
    node->next = p->next;  // 新结点指向原第 i 个结点
    p->next = node;        // 前驱结点指向新结点
    L->length++;
    return true;
}

/**
 * 删除：删除第 i 个元素并通过 e 返回（1 <= i <= length）
 */
bool listDelete(struct LinkedList *L, int i, int *e) {
    if (i < 1 || i > L->length)
        return false;
    // 找到第 i - 1 个结点（待删结点的前驱）
    struct LNode *p = L->head;
    int j = 0;
    while (p != NULL && j < i - 1) {
        p = p->next;
        j++;
    }
    if (p == NULL || p->next == NULL)
        return false;
    struct LNode *q = p->next;  // 待删除结点
    *e = q->data;
    p->next = q->next;  // 前驱结点越过待删结点
    free(q);
    L->length--;
    return true;
}

/**
 * 输出表中所有元素，便于验证操作结果
 */
void print(const struct LinkedList *L) {
    for (struct LNode *p = L->head->next; p != NULL; p = p->next)
        printf("%d%c", p->data, p->next == NULL ? '\n' : ' ');
}

/**
 * 程序入口：用示例数据调用上述操作并输出结果
 */
int main(void) {
    struct LinkedList L;
    initList(&L);
    const int values[] = {1, 2, 3};
    createByTail(&L, values, 3);
    printf("尾插法建立: ");
    print(&L);

    listInsert(&L, 2, 99);
    printf("在第 2 个位置插入 99: ");
    print(&L);

    int e = 0;
    getElem(&L, 3, &e);
    printf("第 3 个元素: %d\n", e);
    printf("值为 3 的位序: %d\n", locateElem(&L, 3));

    listDelete(&L, 2, &e);
    printf("删除第 2 个元素: %d，当前表长: %d\n", e, size(&L));
    printf("删除后链表: ");
    print(&L);

    createByHead(&L, values, 3);
    printf("头插法建立: ");
    print(&L);
    destroyList(&L);
    return 0;
}
