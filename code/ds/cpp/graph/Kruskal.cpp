#include <algorithm>
#include <iostream>
#include <numeric>
#include <vector>
using namespace std;

/**
 * Kruskal 算法：边按权值排序 + 并查集判环，时间复杂度 O(e log e)，适合稀疏图
 */

struct Edge {
    int u, v, w;
};

/**
 * 并查集查找（路径压缩）
 */
int find(vector<int>& fa, int x) {
    if (fa[x] != x) fa[x] = find(fa, fa[x]);
    return fa[x];
}

/**
 * 程序入口：用示例数据调用上述操作并输出结果
 */
int main() {
    const int n = 5;
    // 无向带的边表 (u, v, w)
    vector<Edge> edges = {
        {0, 1, 10}, {0, 3, 7}, {0, 4, 5}, {1, 2, 1},
        {1, 4, 2}, {2, 3, 4}, {3, 4, 2},
    };
    // 1. 按边权从小到大排序
    sort(edges.begin(), edges.end(), [](const Edge& a, const Edge& b) { return a.w < b.w; });

    vector<int> fa(n);
    iota(fa.begin(), fa.end(), 0);  // 并查集初始化：每个顶点自成一个集合

    int total = 0, count = 0;
    for (const Edge& e : edges) {
        int ru = find(fa, e.u), rv = find(fa, e.v);
        if (ru == rv) continue;  // 两端点已连通，选这条边会成环
        fa[ru] = rv;             // 合并两个连通分量
        total += e.w;
        count++;
        cout << "选边 <" << e.u << ", " << e.v << "> 权值 " << e.w << '\n';
        if (count == n - 1) break;  // 选够 n - 1 条边即可结束
    }
    if (count < n - 1) {
        cout << "图不连通，不存在生成树\n";
    } else {
        cout << "最小生成树权值和：" << total << '\n';  // 10
    }
    return 0;
}
