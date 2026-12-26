#include <stdbool.h>
#include <stdio.h>

/**
 * 循环队列：把顺序队列的存储空间在逻辑上看成一个环
 * 约定牺牲一个单元区分队空与队满
 * front 指向队头元素，rear 指向队尾元素的下一个位置
 */

#define MAX_SIZE 6  // 数组容量，最多存放 MAX_SIZE - 1 个元素

struct CircularQueue {
    int data[MAX_SIZE];
    int front, rear;
};

/**
 * 初始化循环队列：队头、队尾指针都置 0，表示队空
 */
void cqInit(struct CircularQueue *q) {
    q->front = 0;
    q->rear = 0;
}

/**
 * 队空条件：front == rear
 */
bool cqEmpty(const struct CircularQueue *q) {
    return q->front == q->rear;
}

/**
 * 队满条件：队尾指针再进 1 就会追上队头指针
 */
bool cqFull(const struct CircularQueue *q) {
    return (q->rear + 1) % MAX_SIZE == q->front;
}

/**
 * 队列长度（元素个数）
 */
int cqLength(const struct CircularQueue *q) {
    return (q->rear + MAX_SIZE - q->front) % MAX_SIZE;
}

/**
 * 入队：队尾赋值后，队尾指针循环后移 1 位
 */
bool cqEnqueue(struct CircularQueue *q, int x) {
    if (cqFull(q))
        return false;
    q->data[q->rear] = x;
    q->rear = (q->rear + 1) % MAX_SIZE;
    return true;
}

/**
 * 出队：取出队头元素后，队头指针循环后移 1 位
 */
bool cqDequeue(struct CircularQueue *q, int *x) {
    if (cqEmpty(q))
        return false;
    *x = q->data[q->front];
    q->front = (q->front + 1) % MAX_SIZE;
    return true;
}

/**
 * 读队头元素，不出队
 */
bool cqGetHead(const struct CircularQueue *q, int *x) {
    if (cqEmpty(q))
        return false;
    *x = q->data[q->front];
    return true;
}

/**
 * 程序入口：用示例数据调用上述操作并输出结果
 */
int main(void) {
    struct CircularQueue q;
    cqInit(&q);
    for (int i = 1; i <= 6; i++)
        printf("入队 %d: %s\n", i, cqEnqueue(&q, i) ? "成功" : "失败（队满）");
    printf("当前队列长度: %d\n", cqLength(&q));

    int x = 0;
    cqDequeue(&q, &x);
    cqDequeue(&q, &x);
    cqGetHead(&q, &x);
    printf("出队两次后，队头元素: %d，队列长度: %d\n", x, cqLength(&q));

    while (cqDequeue(&q, &x))
        printf("出队: %d\n", x);
    printf("全部出队后队空: %s\n", cqEmpty(&q) ? "是" : "否");
    return 0;
}
