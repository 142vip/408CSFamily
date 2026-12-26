#include <stdbool.h>
#include <stdio.h>

/**
 * Dijkstra 算法：邻接矩阵 + 一维距离数组，求单源最短路径，时间复杂度 O(n^2)
 */

#define INF 1000000000

/**
 * 程序入口：用示例数据调用上述操作并输出结果
 */
int main(void) {
    const int n = 5;
    // 有向带权图 v0 ~ v4，INF 表示两点之间没有直接边
    int g[5][5] = {
        {0, 10, INF, 7, 5},
        {INF, 0, 1, INF, 2},
        {INF, INF, 0, 4, INF},
        {INF, INF, 6, 0, INF},
        {INF, 3, 9, 2, 0},
    };
    const int src = 0;

    int dist[5];
    int path[5];
    bool visited[5] = {false};
    for (int i = 0; i < n; i++) {
        dist[i] = INF;  // dist[i]：源点到 i 的当前最短距离
        path[i] = -1;   // path[i]：i 在最短路径上的前驱
    }
    dist[src] = 0;

    for (int round = 0; round < n; round++) {
        // 1. 在未加入 S 的顶点中选出 dist 最小的顶点 u
        int u = -1;
        for (int i = 0; i < n; i++) {
            if (!visited[i] && (u == -1 || dist[i] < dist[u])) u = i;
        }
        if (dist[u] == INF) break;  // 剩余顶点不可达
        visited[u] = true;

        // 2. 用 u 松弛所有未加入 S 的邻接点
        for (int v = 0; v < n; v++) {
            if (!visited[v] && g[u][v] != INF && dist[u] + g[u][v] < dist[v]) {
                dist[v] = dist[u] + g[u][v];
                path[v] = u;
            }
        }
    }

    for (int i = 0; i < n; i++) {
        printf("v%d 到 v%d 最短距离：%d，路径：", src, i, dist[i]);
        int route[5];
        int len = 0;
        for (int cur = i; cur != -1; cur = path[cur]) route[len++] = cur;
        for (int k = len - 1; k >= 0; k--) {
            printf("v%d%s", route[k], k == 0 ? "" : " -> ");
        }
        printf("\n");
    }
    return 0;
}
