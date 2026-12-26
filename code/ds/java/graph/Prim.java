/**
 * Prim 算法：从顶点出发每次选权值最小的生成树边，时间复杂度 O(n^2)，适合稠密图
 */
public class Prim {
    static final int INF = 1_000_000_000;

    /**
     * 程序入口：用示例数据调用上述操作并输出结果
     */
    public static void main(String[] args) {
        int n = 5;
        // 无向带权图的邻接矩阵，g[i][j] 表示边 <i, j> 的权值
        int[][] g = {
            {0, 10, INF, 7, 5},
            {10, 0, 1, INF, 2},
            {INF, 1, 0, 4, INF},
            {7, INF, 4, 0, 2},
            {5, 2, INF, 2, 0},
        };

        int[] lowcost = new int[n];     // lowcost[v]：v 到当前生成树的最小边权
        int[] parent = new int[n];      // parent[v]：最小边在生成树中的另一端
        boolean[] inTree = new boolean[n];
        for (int i = 0; i < n; i++) {
            lowcost[i] = INF;
            parent[i] = -1;
        }
        lowcost[0] = 0;

        int total = 0;
        for (int round = 0; round < n; round++) {
            // 1. 选出未加入生成树且 lowcost 最小的顶点 u
            int u = -1;
            for (int i = 0; i < n; i++) {
                if (!inTree[i] && (u == -1 || lowcost[i] < lowcost[u])) u = i;
            }
            if (lowcost[u] == INF) {
                System.out.println("图不连通，不存在生成树");
                return;
            }
            inTree[u] = true;
            if (parent[u] != -1) {
                System.out.println("选边 <" + parent[u] + ", " + u + "> 权值 " + lowcost[u]);
                total += lowcost[u];
            }

            // 2. 用 u 更新其余顶点的 lowcost 与 parent
            for (int v = 0; v < n; v++) {
                if (!inTree[v] && g[u][v] < lowcost[v]) {
                    lowcost[v] = g[u][v];
                    parent[v] = u;
                }
            }
        }
        System.out.println("最小生成树权值和：" + total); // 10
    }
}
