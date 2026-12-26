#include <iostream>
#include <vector>
using namespace std;

/**
 * Floyd 算法：三重循环求任意两点最短路径，时间复杂度 O(n^3)，允许负权边但不允许负权回路
 */

const int INF = 1e9;

/**
 * 程序入口：用示例数据调用上述操作并输出结果
 */
int main() {
    const int n = 3;
    // 初始邻接矩阵：有向图 0→1(4)、0→2(11)、1→0(6)、1→2(2)、2→0(3)、2→1(7)
    vector<vector<int>> dist = {
        {0, 4, 11},
        {6, 0, 2},
        {3, 7, 0},
    };
    vector<vector<int>> next(n, vector<int>(n, -1));  // next[i][j]：i→j 最短路径上 i 的下一个顶点
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            if (dist[i][j] != INF) next[i][j] = j;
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

    cout << "最终最短路径矩阵：\n";
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) cout << dist[i][j] << ' ';
        cout << '\n';
    }
    // 输出：0 4 6 / 5 0 2 / 3 7 0
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            if (i == j) continue;
            cout << i << " 到 " << j << " 路径：";
            int cur = i;
            while (true) {
                cout << cur;
                if (cur == j) break;
                cout << " -> ";
                cur = next[cur][j];
            }
            cout << '\n';
        }
    }
    return 0;
}
