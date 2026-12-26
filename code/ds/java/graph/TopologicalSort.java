import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.List;
import java.util.Queue;

/**
 * 拓扑排序（Kahn 算法）：邻接表 + 入度数组 + 队列，时间复杂度 O(n + e)
 */
public class TopologicalSort {
    /**
     * edges 中的每个二元组表示一条有向边 <u, v>
     */
    static List<Integer> topoSort(int n, int[][] edges) {
        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        int[] indegree = new int[n];
        for (int[] e : edges) {
            adj.get(e[0]).add(e[1]);
            indegree[e[1]]++; // 统计入度
        }

        Queue<Integer> q = new ArrayDeque<>();
        for (int i = 0; i < n; i++) {
            if (indegree[i] == 0) q.offer(i); // 入度为 0 的顶点先入队
        }

        List<Integer> order = new ArrayList<>();
        while (!q.isEmpty()) {
            int u = q.poll();
            order.add(u);
            for (int v : adj.get(u)) {
                if (--indegree[v] == 0) q.offer(v); // 删去 u 的出边后入度变 0 则入队
            }
        }
        // 输出顶点数少于 n，说明有向图中存在环
        if (order.size() < n) return new ArrayList<>();
        return order;
    }

    /**
     * 程序入口：用示例数据调用上述操作并输出结果
     */
    public static void main(String[] args) {
        // 6 个顶点，有向边 0→1、0→2、1→3、2→3、3→4、4→5
        int[][] edges = {{0, 1}, {0, 2}, {1, 3}, {2, 3}, {3, 4}, {4, 5}};
        List<Integer> order = topoSort(6, edges);
        if (order.isEmpty()) {
            System.out.println("图中存在环，无法进行拓扑排序");
        } else {
            for (int v : order) System.out.print(v + " ");
            System.out.println(); // 输出：0 1 2 3 4 5
        }
    }
}
