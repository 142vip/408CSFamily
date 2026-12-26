#include <stdbool.h>
#include <stdio.h>

/**
 * Floyd 算法：三重循环求任意两点最短路径，时间复杂度 O(n^3)，允许负权边但不允许负权回路
 */

#define INF 1000000000

/**
 * 程序入口：用示例数据调用上述操作并输出结果
 */
int main(void) {
    const int n = 3;
    // 初始邻接矩阵：有向图 0→1(4)、0→2(11)、1→0(6)、1→2(2)、2→0(3)、2→1(7)
    int dist[3][3] = {
        {0, 4, 11},
        {6, 0, 2},
        {3, 7, 0},
    };
    int next[3][3];  // next[i][j]：i→j 最短路径上 i 的下一个顶点
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            next[i][j] = dist[i][j] != INF ? j : -1;
        }
    }

    // k 表示允许经过的中间顶点，必须写在最外层
    for (int k = 0; k < n; k++) {
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                if (dist[i][k] != INF && dist[k][j] != INF && dist[i][k] + dist[k][j] < dist[i][j]) {
                    dist[i][j] = dist[i][k] + dist[k][j];
                    next[i][j] = next[i][k];
                }
            }
        }
    }

    printf("最终最短路径矩阵：\n");
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) printf("%d ", dist[i][j]);
        printf("\n");
    }
    // 输出：0 4 6 / 5 0 2 / 3 7 0
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            if (i == j) continue;
            printf("%d 到 %d 路径：", i, j);
            int cur = i;
            while (true) {
                printf("%d", cur);
                if (cur == j) break;
                printf(" -> ");
                cur = next[cur][j];
            }
            printf("，长度：%d\n", dist[i][j]);
        }
    }
    return 0;
}
