#include <stdio.h>
#include <stdlib.h>

/**
 * Kruskal 算法：边按权值排序 + 并查集判环，时间复杂度 O(e log e)，适合稀疏图
 */

struct Edge {
    int u, v, w;
};

/**
 * 并查集查找（路径压缩）
 */
int find(int fa[], int x) {
    if (fa[x] != x) fa[x] = find(fa, fa[x]);
    return fa[x];
}

/**
 * 边按权值从小到大排序的比较函数
 */
int cmpEdge(const void *a, const void *b) {
    const struct Edge *ea = (const struct Edge *)a;
    const struct Edge *eb = (const struct Edge *)b;
    return ea->w - eb->w;
}

/**
 * 程序入口：用示例数据调用上述操作并输出结果
 */
int main(void) {
    const int n = 5;
    // 无向带的边表 (u, v, w)
    struct Edge edges[] = {
        {0, 1, 10}, {0, 3, 7}, {0, 4, 5}, {1, 2, 1},
        {1, 4, 2}, {2, 3, 4}, {3, 4, 2},
    };
    const int m = (int)(sizeof(edges) / sizeof(edges[0]));
    // 1. 按边权从小到大排序
    qsort(edges, m, sizeof(edges[0]), cmpEdge);

    int fa[5];
    for (int i = 0; i < n; i++) fa[i] = i;  // 并查集初始化：每个顶点自成一个集合

    int total = 0, count = 0;
    for (int i = 0; i < m; i++) {
        int ru = find(fa, edges[i].u), rv = find(fa, edges[i].v);
        if (ru == rv) continue;  // 两端点已连通，选这条边会成环
        fa[ru] = rv;             // 合并两个连通分量
        total += edges[i].w;
        count++;
        printf("选边 <%d, %d> 权值 %d\n", edges[i].u, edges[i].v, edges[i].w);
        if (count == n - 1) break;  // 选够 n - 1 条边即可结束
    }
    if (count < n - 1) {
        printf("图不连通，不存在生成树\n");
    } else {
        printf("最小生成树权值和：%d\n", total);  // 10
    }
    return 0;
}
