#include <stdbool.h>
#include <stdio.h>
#include <stdlib.h>

/**
 * 链式队列（带头结点）：用单链表存储队列
 * front 指向头结点，rear 指向队尾结点；入队在表尾，出队在表头
 */

struct LinkNode {
    int data;            // 数据域
    struct LinkNode *next;  // 指针域
};

struct LinkedQueue {
    struct LinkNode *front;  // 队头指针，指向头结点
    struct LinkNode *rear;   // 队尾指针，指向队尾结点
};

/**
 * 创建结点：数据域为 value，指针域置空
 */
struct LinkNode *newNode(int value) {
    struct LinkNode *node = (struct LinkNode *)malloc(sizeof(struct LinkNode));
    node->data = value;
    node->next = NULL;
    return node;
}

/**
 * 初始化队列：创建头结点，队头、队尾指针均指向头结点，初始为空队列
 */
void lqInit(struct LinkedQueue *q) {
    q->front = q->rear = newNode(0);  // 创建头结点，front 和 rear 同时指向它
}

/**
 * 销毁队列：释放包括头结点在内的所有结点
 */
void lqDestroy(struct LinkedQueue *q) {
    while (q->front != NULL) {
        struct LinkNode *p = q->front;
        q->front = q->front->next;
        free(p);
    }
    q->rear = NULL;
}

/**
 * 队空条件：front == rear，二者都指向头结点
 */
bool lqEmpty(const struct LinkedQueue *q) {
    return q->front == q->rear;
}

/**
 * 入队：在队尾插入新结点
 */
void lqEnqueue(struct LinkedQueue *q, int x) {
    struct LinkNode *node = newNode(x);
    q->rear->next = node;  // 新结点接到队尾之后
    q->rear = node;        // 队尾指针移向新结点
}

/**
 * 出队：删除头结点之后的第一个结点
 */
bool lqDequeue(struct LinkedQueue *q, int *x) {
    if (lqEmpty(q))
        return false;
    struct LinkNode *p = q->front->next;  // 待出队结点
    *x = p->data;
    q->front->next = p->next;  // 头结点越过待删结点
    if (q->rear == p)          // 队列中只有一个元素，出队后要修改 rear
        q->rear = q->front;
    free(p);
    return true;
}

/**
 * 读队头元素，不出队
 */
bool lqGetHead(const struct LinkedQueue *q, int *x) {
    if (lqEmpty(q))
        return false;
    *x = q->front->next->data;
    return true;
}

/**
 * 程序入口：用示例数据调用上述操作并输出结果
 */
int main(void) {
    struct LinkedQueue q;
    lqInit(&q);
    lqEnqueue(&q, 10);
    lqEnqueue(&q, 20);
    lqEnqueue(&q, 30);

    int x = 0;
    lqGetHead(&q, &x);
    printf("队头元素: %d\n", x);

    while (lqDequeue(&q, &x))
        printf("出队: %d\n", x);
    printf("全部出队后队空: %s\n", lqEmpty(&q) ? "是" : "否");
    lqDestroy(&q);
    return 0;
}
