/**
 * 拓扑排序（Kahn 算法）：邻接表 + 入度数组 + 队列，时间复杂度 O(n + e)
 */

#include <iostream>
#include <queue>
#include <vector>
using namespace std;

/**
 * edges 中的每个二元组表示一条有向边 <u, v>
 */
vector<int> topoSort(int n, const vector<pair<int, int>>& edges) {
    vector<vector<int>> adj(n);
    vector<int> indegree(n, 0);
    for (auto [u, v] : edges) {
        adj[u].push_back(v);
        indegree[v]++;  // 统计入度
    }

    queue<int> q;
    for (int i = 0; i < n; i++) {
        if (indegree[i] == 0) q.push(i);  // 入度为 0 的顶点先入队
    }

    vector<int> order;
    while (!q.empty()) {
        int u = q.front();
        q.pop();
        order.push_back(u);
        for (int v : adj[u]) {
            if (--indegree[v] == 0) q.push(v);  // 删去 u 的出边后入度变 0 则入队
        }
    }
    // 输出顶点数少于 n，说明有向图中存在环
    if ((int)order.size() < n) return {};
    return order;
}

/**
 * 程序入口：用示例数据调用上述操作并输出结果
 */
int main() {
    // 6 个顶点，有向边 0→1、0→2、1→3、2→3、3→4、4→5
    vector<pair<int, int>> edges = {{0, 1}, {0, 2}, {1, 3}, {2, 3}, {3, 4}, {4, 5}};
    vector<int> order = topoSort(6, edges);
    if (order.empty()) {
        cout << "图中存在环，无法进行拓扑排序\n";
    } else {
        for (int v : order) cout << v << ' ';
        cout << '\n';  // 输出：0 1 2 3 4 5
    }
    return 0;
}
