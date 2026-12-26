#include <stdbool.h>
#include <stdio.h>
#include <stdlib.h>

/**
 * 顺序栈：用一段连续的存储单元存放栈元素，top 指向栈顶元素，初始为 -1
 */

struct SeqStack {
    int *data;    // 存放栈元素
    int maxSize;  // 最大容量
    int top;      // 栈顶指针，-1 表示栈空
};

/**
 * 初始化顺序栈：按容量 maxSize 分配存储空间，栈顶指针置 -1
 */
void ssInit(struct SeqStack *s, int maxSize) {
    s->data = (int *)malloc(sizeof(int) * maxSize);
    s->maxSize = maxSize;
    s->top = -1;
}

/**
 * 释放顺序栈占用的存储空间
 */
void ssDestroy(struct SeqStack *s) {
    free(s->data);
    s->data = NULL;
    s->top = -1;
}

/**
 * 判断栈是否为空
 */
bool ssEmpty(const struct SeqStack *s) {
    return s->top == -1;
}

/**
 * 判断栈是否已满
 */
bool ssFull(const struct SeqStack *s) {
    return s->top == s->maxSize - 1;
}

/**
 * 返回栈中元素个数
 */
int ssSize(const struct SeqStack *s) {
    return s->top + 1;
}

/**
 * 进栈：栈不满时先移动栈顶指针，再存入元素
 */
bool ssPush(struct SeqStack *s, int x) {
    if (ssFull(s))
        return false;
    s->data[++s->top] = x;
    return true;
}

/**
 * 出栈：栈非空时先取出栈顶元素，再移动栈顶指针
 */
bool ssPop(struct SeqStack *s, int *x) {
    if (ssEmpty(s))
        return false;
    *x = s->data[s->top--];
    return true;
}

/**
 * 读栈顶元素，不改变栈
 */
bool ssGetTop(const struct SeqStack *s, int *x) {
    if (ssEmpty(s))
        return false;
    *x = s->data[s->top];
    return true;
}

/**
 * 程序入口：用示例数据调用上述操作并输出结果
 */
int main(void) {
    struct SeqStack s;
    ssInit(&s, 5);
    ssPush(&s, 1);
    ssPush(&s, 2);
    ssPush(&s, 3);

    int x = 0;
    ssGetTop(&s, &x);
    printf("栈顶元素: %d，栈长: %d\n", x, ssSize(&s));

    while (ssPop(&s, &x))
        printf("出栈: %d\n", x);
    printf("出栈后栈空: %s\n", ssEmpty(&s) ? "是" : "否");
    ssDestroy(&s);
    return 0;
}
