# 408 真题核算记录

选择题按题号记录选项和判据，综合题记录关键步骤与结果。记录用于复核整卷和章节练习，不作为第三份题库发布。

[2009 至 2011](2009.md) · [2012 至 2014](2012.md) · [2015 至 2017](2015.md) · [2018 至 2020](2018.md) · [2021 至 2023](2021.md) · [2024](2024.md) · [2025](2025.md) · [2026](2026.md)

## 版本取舍

以下来源是公开存档和整理稿，不等同于命题单位发布的勘误。这里记录题目采用的条件及其对答案的影响。

- 2012 年第 17 题：按字编址与按字节编址不能混用。卷中保留两种组索引规则及各自的命中位置。[两种组号取法](https://bu.cnies.org/posts/graduate-entrance/408/real/2012-408/)
- 2015 年第 46 题：[试卷存档](https://runningearth.github.io/408专业课试卷和大纲/2015计算机考研408真题.pdf#page=8)标为 6 分，不再按总分倒推。
- 2016 年第 47 题：[题面](https://www.codebrick.tech/exam-408/q/os/2016/47.html)与[整卷](https://bu.cnies.org/posts/graduate-entrance/408/real/2016-408/)均取第 5000 个字节，与本地配套解析一致。若取第 50 个字节，不必查第二簇。
- 2020 年第 41 题：[整卷一](https://www.csgraduates.com/study_methods/408quiz/2020/)与[整卷二](https://bu.cnies.org/posts/graduate-entrance/408/real/2020-408/)都计入首尾两数之差的绝对值。原样例的首尾两数相等，漏算这一项也会得到相同的结果。
- 2021 年第 43 题：[高校存档试卷](https://www.xit.edu.cn/_upload/article/files/c1/ce/26986f79493495bbaacba9738587/0e9fd86a-0d3e-48b9-91a1-485e61cc9cc3.pdf)标为 15 分。七题依次为 15、8、15、8、7、8、9 分，合计 70 分。
- 2024 年第 36 题：[题面](https://www.codebrick.tech/exam-408/q/cn/2024/36.html)与[整卷](https://bu.cnies.org/posts/graduate-entrance/408/real/2024-408/)均给出固定的 DIFS 和 SIFS，分别是 120 μs 和 28 μs。CTS 后的等待时间不含 DIFS。
- 2024 年第 38 题：参考答案按初始拥塞窗口为 1 MSS 计算，不能当作所有 TCP 实现的统一初值。参见 [RFC 5681 第 3.1 节](https://www.rfc-editor.org/rfc/rfc5681#section-3.1)。
- 2026 年第 7 至 11 题：对照本地完整文字卷第 1、2 页和[公开整理卷](https://bu.cnies.org/posts/graduate-entrance/408/real/2026-408/)补齐。第 9 题 B 项末数 77 另见[第二份文字版](https://pgcode.cn/exams/408/years/2026/preview)。第 11 题以置换选择可以生成超过工作区容量的归并段为判据。尚未取得缺页的原始影印件。
