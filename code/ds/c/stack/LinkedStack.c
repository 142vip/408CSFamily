#include <stdbool.h>
#include <stdio.h>
#include <stdlib.h>

/**
 * 链栈：以单链表实现栈，栈顶设在链表头部，不需要头结点
 * 进栈、出栈都在表头进行，时间复杂度均为 O(1)
 */

struct StackNode {
    int data;               // 数据域
    struct StackNode *next; // 指针域，指向下一个结点
};

struct LinkedStack {
    struct StackNode *top;  // 栈顶指针，NULL 表示栈空
    int count;              // 栈中元素个数
};

/**
 * 初始化链栈：栈顶指针置空，元素个数置 0
 */
void lsInit(struct LinkedStack *s) {
    s->top = NULL;
    s->count = 0;
}

/**
 * 释放所有结点
 */
void lsDestroy(struct LinkedStack *s) {
    while (s->top != NULL) {
        struct StackNode *p = s->top;
        s->top = s->top->next;
        free(p);
    }
    s->count = 0;
}

/**
 * 判断栈是否为空
 */
bool lsEmpty(const struct LinkedStack *s) {
    return s->top == NULL;
}

/**
 * 返回栈中元素个数
 */
int lsSize(const struct LinkedStack *s) {
    return s->count;
}

/**
 * 进栈：新结点插在表头，成为新的栈顶
 */
void lsPush(struct LinkedStack *s, int x) {
    struct StackNode *node = (struct StackNode *)malloc(sizeof(struct StackNode));
    node->data = x;
    node->next = s->top;  // 新结点指向原栈顶
    s->top = node;        // 栈顶指针移向新结点
    s->count++;
}

/**
 * 出栈：删除表头结点
 */
bool lsPop(struct LinkedStack *s, int *x) {
    if (lsEmpty(s))
        return false;
    struct StackNode *p = s->top;  // 待出栈结点
    *x = p->data;
    s->top = p->next;  // 栈顶指针移向其后继结点
    free(p);
    s->count--;
    return true;
}

/**
 * 读栈顶元素
 */
bool lsGetTop(const struct LinkedStack *s, int *x) {
    if (lsEmpty(s))
        return false;
    *x = s->top->data;
    return true;
}

/**
 * 程序入口：用示例数据调用上述操作并输出结果
 */
int main(void) {
    struct LinkedStack s;
    lsInit(&s);
    lsPush(&s, 10);
    lsPush(&s, 20);
    lsPush(&s, 30);

    int x = 0;
    lsGetTop(&s, &x);
    printf("栈顶元素: %d，栈长: %d\n", x, lsSize(&s));

    while (lsPop(&s, &x))
        printf("出栈: %d\n", x);
    printf("出栈后栈空: %s\n", lsEmpty(&s) ? "是" : "否");
    lsDestroy(&s);
    return 0;
}
