import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.Queue;
import java.util.ArrayDeque;

/**
 * 图的遍历：邻接表上的广度优先搜索（BFS）与深度优先搜索（DFS）
 */
public class GraphTraverse {
    /**
     * 邻接表：adj.get(v) 存放顶点 v 的所有邻接点
     */
    static void bfs(List<List<Integer>> adj, int start, boolean[] visited) {
        Queue<Integer> q = new ArrayDeque<>();
        visited[start] = true;
        q.offer(start);
        while (!q.isEmpty()) {
            int v = q.poll();
            System.out.print(v + " ");
            for (int w : adj.get(v)) {
                if (!visited[w]) {
                    visited[w] = true; // 入队时标记，避免重复入队
                    q.offer(w);
                }
            }
        }
    }

    /**
     * 深度优先搜索：访问顶点 v 后递归访问其所有未被访问的邻接点
     */
    static void dfs(List<List<Integer>> adj, int v, boolean[] visited) {
        visited[v] = true;
        System.out.print(v + " ");
        for (int w : adj.get(v)) {
            if (!visited[w]) {
                dfs(adj, w, visited);
            }
        }
    }

    /**
     * 程序入口：用示例数据调用上述操作并输出结果
     */
    public static void main(String[] args) {
        int n = 5;
        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        int[][] edges = {{0, 1}, {0, 2}, {1, 3}, {2, 3}, {2, 4}};
        for (int[] e : edges) {
            adj.get(e[0]).add(e[1]);
            adj.get(e[1]).add(e[0]);
        }

        boolean[] visited = new boolean[n];
        System.out.print("BFS：");
        bfs(adj, 0, visited);
        System.out.println();

        Arrays.fill(visited, false);
        System.out.print("DFS：");
        dfs(adj, 0, visited);
        System.out.println();
    }
}
