/**
 * KMP 算法：模式串下标从 1 开始，失配时主串指针不回溯
 */
public class KMP {
    /**
     * 求 next 数组：next[j] 表示第 j 个字符失配时，下一次与主串比较的位置
     */
    public static int[] buildNext(String pattern) {
        int m = pattern.length();
        String t = " " + pattern; // 下标 1 开始存储
        int[] next = new int[m + 1];
        next[1] = 0;
        int j = 1, k = 0; // k 为当前最长相等前后缀长度
        while (j < m) {
            if (k == 0 || t.charAt(j) == t.charAt(k)) {
                j++;
                k++;
                next[j] = k;
            } else {
                k = next[k]; // 前缀后缀不能延长，回退继续尝试
            }
        }
        return next;
    }

    /**
     * KMP 模式匹配：利用 next 数组，失配时只回退模式串指针，主串指针不回溯
     */
    public static int indexKMP(String text, String pattern, int[] next) {
        String s = " " + text;
        String t = " " + pattern;
        int n = text.length();
        int m = pattern.length();
        int i = 1, j = 1;
        while (i <= n && j <= m) {
            if (j == 0 || s.charAt(i) == t.charAt(j)) {
                i++;
                j++;
            } else {
                j = next[j]; // 只回退模式串指针，主串指针不回溯
            }
        }
        return j > m ? i - m : 0;
    }

    /**
     * 程序入口：用示例数据调用上述操作并输出结果
     */
    public static void main(String[] args) {
        String pattern = "abaabc";
        int[] next = buildNext(pattern);
        for (int j = 1; j <= pattern.length(); j++) {
            System.out.print(next[j] + " "); // 0 1 1 2 2 3
        }
        System.out.println();
        System.out.println(indexKMP("ababaabaabc", pattern, next)); // 输出 6
    }
}
