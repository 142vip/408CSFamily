#include <stdbool.h>
#include <stdio.h>

/**
 * 图的遍历：邻接表上的广度优先搜索（BFS）与深度优先搜索（DFS）
 */

#define MAXN 5

static int adj[MAXN][MAXN];  // 邻接矩阵：adj[u][v] = 1 表示顶点 u 与 v 之间有边

/**
 * 添加无向边 (u, v)：邻接矩阵中对称赋值
 */
void addEdge(int u, int v) {
    adj[u][v] = 1;
    adj[v][u] = 1;
}

/**
 * 广度优先搜索：借助队列按层次访问，入队时标记避免重复入队
 */
void bfs(int n, int start, bool visited[]) {
    int q[MAXN];
    int front = 0, rear = 0;
    visited[start] = true;
    q[rear++] = start;
    while (front < rear) {
        int v = q[front++];
        printf("%d ", v);
        for (int w = 0; w < n; w++) {
            if (adj[v][w] && !visited[w]) {
                visited[w] = true;  // 入队时标记，避免重复入队
                q[rear++] = w;
            }
        }
    }
}

/**
 * 深度优先搜索：访问顶点 v 后递归访问其所有未被访问的邻接点
 */
void dfs(int n, int v, bool visited[]) {
    visited[v] = true;
    printf("%d ", v);
    for (int w = 0; w < n; w++) {
        if (adj[v][w] && !visited[w]) {
            dfs(n, w, visited);
        }
    }
}

/**
 * 程序入口：用示例数据调用上述操作并输出结果
 */
int main(void) {
    const int n = 5;
    addEdge(0, 1);
    addEdge(0, 2);
    addEdge(1, 3);
    addEdge(2, 3);
    addEdge(2, 4);

    bool visited[MAXN] = {false};
    printf("BFS：");
    bfs(n, 0, visited);
    printf("\n");

    for (int i = 0; i < n; i++) visited[i] = false;
    printf("DFS：");
    dfs(n, 0, visited);
    printf("\n");
    return 0;
}
