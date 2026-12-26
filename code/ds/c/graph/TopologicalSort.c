#include <stdio.h>

/**
 * 拓扑排序（Kahn 算法）：邻接表 + 入度数组 + 队列，时间复杂度 O(n + e)
 */

#define MAXN 10

/**
 * edges 中的每个二元组表示一条有向边 <u, v>，返回拓扑序列长度，存在环时返回 0
 */
int topoSort(int n, const int edges[][2], int m, int order[]) {
    int adj[MAXN][MAXN] = {{0}};
    int indegree[MAXN] = {0};
    for (int i = 0; i < m; i++) {
        int u = edges[i][0], v = edges[i][1];
        adj[u][v] = 1;
        indegree[v]++;  // 统计入度
    }

    int q[MAXN];
    int front = 0, rear = 0;
    for (int i = 0; i < n; i++) {
        if (indegree[i] == 0) q[rear++] = i;  // 入度为 0 的顶点先入队
    }

    int count = 0;
    while (front < rear) {
        int u = q[front++];
        order[count++] = u;
        for (int v = 0; v < n; v++) {
            if (adj[u][v] && --indegree[v] == 0) q[rear++] = v;  // 删去 u 的出边后入度变 0 则入队
        }
    }
    // 输出顶点数少于 n，说明有向图中存在环
    if (count < n) return 0;
    return count;
}

/**
 * 程序入口：用示例数据调用上述操作并输出结果
 */
int main(void) {
    // 6 个顶点，有向边 0→1、0→2、1→3、2→3、3→4、4→5
    const int edges[][2] = {{0, 1}, {0, 2}, {1, 3}, {2, 3}, {3, 4}, {4, 5}};
    const int m = (int)(sizeof(edges) / sizeof(edges[0]));
    int order[MAXN];
    int count = topoSort(6, edges, m, order);
    if (count == 0) {
        printf("图中存在环，无法进行拓扑排序\n");
    } else {
        for (int i = 0; i < count; i++) printf("%d ", order[i]);
        printf("\n");  // 输出：0 1 2 3 4 5
    }
    return 0;
}
