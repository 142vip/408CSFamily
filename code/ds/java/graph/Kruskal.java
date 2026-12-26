import java.util.Arrays;

/**
 * Kruskal 算法：边按权值排序 + 并查集判环，时间复杂度 O(e log e)，适合稀疏图
 */
public class Kruskal {
    static class Edge {
        int u, v, w;

        Edge(int u, int v, int w) {
            this.u = u;
            this.v = v;
            this.w = w;
        }
    }

    /**
     * 并查集查找（路径压缩）
     */
    static int find(int[] fa, int x) {
        if (fa[x] != x) fa[x] = find(fa, fa[x]);
        return fa[x];
    }

    /**
     * 程序入口：用示例数据调用上述操作并输出结果
     */
    public static void main(String[] args) {
        int n = 5;
        // 无向图的边表 (u, v, w)
        Edge[] edges = {
            new Edge(0, 1, 10), new Edge(0, 3, 7), new Edge(0, 4, 5), new Edge(1, 2, 1),
            new Edge(1, 4, 2), new Edge(2, 3, 4), new Edge(3, 4, 2),
        };
        // 1. 按边权从小到大排序
        Arrays.sort(edges, (a, b) -> a.w - b.w);

        int[] fa = new int[n];
        for (int i = 0; i < n; i++) fa[i] = i; // 并查集初始化：每个顶点自成一个集合

        int total = 0, count = 0;
        for (Edge e : edges) {
            int ru = find(fa, e.u), rv = find(fa, e.v);
            if (ru == rv) continue; // 两端点已连通，选这条边会成环
            fa[ru] = rv;            // 合并两个连通分量
            total += e.w;
            count++;
            System.out.println("选边 <" + e.u + ", " + e.v + "> 权值 " + e.w);
            if (count == n - 1) break; // 选够 n - 1 条边即可结束
        }
        if (count < n - 1) {
            System.out.println("图不连通，不存在生成树");
        } else {
            System.out.println("最小生成树权值和：" + total); // 10
        }
    }
}
