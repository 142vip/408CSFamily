#include <iostream>
#include <utility>
#include <vector>
using namespace std;

/**
 * 并查集：用树的双亲表示法存储，查找带路径压缩，合并带按秩合并
 */

class UnionFind {
public:
    /**
     * 构造并查集：每个顶点初始化为独立集合，父结点指向自身，集合大小为 1
     */
    explicit UnionFind(int n) : parent(n), rankVal(n, 0), size(n, 1) {
        for (int i = 0; i < n; i++) parent[i] = i;  // 初始化：每个元素自成一个集合
    }

    /**
     * 查找 x 所在集合的根，路径压缩：把沿途结点直接挂到根结点下
     */
    int find(int x) {
        if (parent[x] != x) parent[x] = find(parent[x]);
        return parent[x];
    }

    /**
     * 合并 a、b 所在的两个集合，按秩合并：把矮树挂到高树下面
     */
    void unite(int a, int b) {
        int ra = find(a), rb = find(b);
        if (ra == rb) return;
        if (rankVal[ra] < rankVal[rb]) swap(ra, rb);
        parent[rb] = ra;
        size[ra] += size[rb];
        if (rankVal[ra] == rankVal[rb]) rankVal[ra]++;
    }

    /**
     * 判断两个元素是否属于同一个集合（根结点相同）
     */
    bool same(int a, int b) {
        return find(a) == find(b);
    }

    /**
     * 返回元素所在集合的大小（即该集合中的元素个数）
     */
    int setSize(int x) {
        return size[find(x)];
    }

private:
    vector<int> parent;
    vector<int> rankVal;
    vector<int> size;
};

/**
 * 程序入口：用示例数据调用上述操作并输出结果
 */
int main() {
    UnionFind uf(8);
    // 依次合并 (0,1)、(2,3)、(4,5)、(6,7)、(1,3)、(5,7)、(3,5)
    int pairs[][2] = {{0, 1}, {2, 3}, {4, 5}, {6, 7}, {1, 3}, {5, 7}, {3, 5}};
    for (auto& p : pairs) {
        if (uf.same(p[0], p[1])) {
            cout << "(" << p[0] << ", " << p[1] << ") 已在同一集合，跳过\n";
            continue;
        }
        uf.unite(p[0], p[1]);
        cout << "合并 (" << p[0] << ", " << p[1] << ")，集合大小：" << uf.setSize(p[0]) << '\n';
    }
    cout << "0 和 7 是否连通：" << (uf.same(0, 7) ? "是" : "否") << '\n';  // 是
    return 0;
}
