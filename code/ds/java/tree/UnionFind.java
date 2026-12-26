/**
 * 并查集：用树的双亲表示法存储，查找带路径压缩，合并带按秩合并
 */
public class UnionFind {
    private final int[] parent;
    private final int[] rankVal;
    private final int[] size;

    /**
     * 构造并查集：每个顶点初始化为独立集合，父结点指向自身，集合大小为 1
     */
    UnionFind(int n) {
        parent = new int[n];
        rankVal = new int[n];
        size = new int[n];
        for (int i = 0; i < n; i++) {
            parent[i] = i; // 初始化：每个元素自成一个集合
            size[i] = 1;
        }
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
        if (rankVal[ra] < rankVal[rb]) {
            int tmp = ra;
            ra = rb;
            rb = tmp;
        }
        parent[rb] = ra;
        size[ra] += size[rb];
        if (rankVal[ra] == rankVal[rb]) rankVal[ra]++;
    }

    boolean same(int a, int b) {
        return find(a) == find(b);
    }

    int setSize(int x) {
        return size[find(x)];
    }

    /**
     * 程序入口：用示例数据调用上述操作并输出结果
     */
    public static void main(String[] args) {
        UnionFind uf = new UnionFind(8);
        // 依次合并 (0,1)、(2,3)、(4,5)、(6,7)、(1,3)、(5,7)、(3,5)
        int[][] pairs = {{0, 1}, {2, 3}, {4, 5}, {6, 7}, {1, 3}, {5, 7}, {3, 5}};
        for (int[] p : pairs) {
            if (uf.same(p[0], p[1])) {
                System.out.println("(" + p[0] + ", " + p[1] + ") 已在同一集合，跳过");
                continue;
            }
            uf.unite(p[0], p[1]);
            System.out.println("合并 (" + p[0] + ", " + p[1] + ")，集合大小：" + uf.setSize(p[0]));
        }
        System.out.println("0 和 7 是否连通：" + (uf.same(0, 7) ? "是" : "否")); // 是
    }
}
