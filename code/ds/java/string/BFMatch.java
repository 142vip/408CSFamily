/**
 * 朴素模式匹配（BF）：逐轮比较，失配时主串指针回溯（下标从 1 开始）
 */
public class BFMatch {
    /**
     * 简单模式匹配（BF 算法）：主串逐位与模式串比较，失配时主串指针回溯到下一位重新开始
     */
    public static int indexBF(String text, String pattern) {
        String s = " " + text; // 前面补一个空格，让字符从下标 1 开始
        String t = " " + pattern;
        int n = text.length();
        int m = pattern.length();
        int i = 1, j = 1;
        while (i <= n && j <= m) {
            if (s.charAt(i) == t.charAt(j)) {
                i++;
                j++;
            } else {
                i = i - j + 2; // 回到本轮起点的下一个位置
                j = 1;
            }
        }
        return j > m ? i - m : 0; // 返回模式串在主串中的起始位置，0 表示失败
    }

    /**
     * 程序入口：用示例数据调用上述操作并输出结果
     */
    public static void main(String[] args) {
        System.out.println(indexBF("abababc", "ababc")); // 输出 3
    }
}
