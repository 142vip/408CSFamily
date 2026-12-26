/**
 * 图的遍历：邻接表上的广度优先搜索（BFS）与深度优先搜索（DFS）
 */

#include <iostream>
#include <queue>
#include <vector>
using namespace std;

/**
 * 邻接表：adj[v] 存放顶点 v 的所有邻接点
 */
void bfs(const vector<vector<int>>& adj, int start, vector<bool>& visited) {
    queue<int> q;
    visited[start] = true;
    q.push(start);
    while (!q.empty()) {
        int v = q.front();
        q.pop();
        cout << v << ' ';
        for (int w : adj[v]) {
            if (!visited[w]) {
                visited[w] = true;  // 入队时标记，避免重复入队
                q.push(w);
            }
        }
    }
}

/**
 * 深度优先搜索：访问顶点 v 后递归访问其所有未被访问的邻接点
 */
void dfs(const vector<vector<int>>& adj, int v, vector<bool>& visited) {
    visited[v] = true;
    cout << v << ' ';
    for (int w : adj[v]) {
        if (!visited[w]) {
            dfs(adj, w, visited);
        }
    }
}

/**
 * 程序入口：用示例数据调用上述操作并输出结果
 */
int main() {
    int n = 5;
    vector<vector<int>> adj(n);
    auto addEdge = [&](int u, int v) {
        adj[u].push_back(v);
        adj[v].push_back(u);
    };
    addEdge(0, 1);
    addEdge(0, 2);
    addEdge(1, 3);
    addEdge(2, 3);
    addEdge(2, 4);

    vector<bool> visited(n, false);
    cout << "BFS：";
    bfs(adj, 0, visited);
    cout << '\n';

    fill(visited.begin(), visited.end(), false);
    cout << "DFS：";
    dfs(adj, 0, visited);
    cout << '\n';
    return 0;
}
