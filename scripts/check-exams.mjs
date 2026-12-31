import assert from 'node:assert/strict'
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import process from 'node:process'
import { fileURLToPath } from 'node:url'

// 按试卷配套答案表录入，每行 40 题。独立于页面，避免整卷与章节同时改错却通过比对。
const answers = {
  2009: 'BCDBCBAD ABCDDCDC AADBDADD CACBAABA BBCADDCA',
  2010: 'DCDCBACB BDADBBDA DBADADAC BADBBCCB CCDCBDAA',
  2011: 'ABBCCDAC DABDABDA CDCCDCBA DBDDACBC ABBDDCCB',
  2012: 'BAABCCCA DADDBDDA CCCDDBCB BADABCAB BCABCADD',
  2013: 'DCDBACCD CACCAACA DCBBBDAA CACBDBBB BADBABBA',
  2014: 'CBADCDDD DBCDCAAD ACCCDBAB DAACBACD CBDCBABD',
  2015: 'ABDDDCAC CCAABDCB BDCBBDBC DBAABCCC DABBACAC',
  2016: 'DDCBCDBB BADCDACC CBBAAAAB CABDACDA CCDBBDCC',
  2017: 'BCABBDBA BBDCCADA CBADDBDC BDBDBDBB ADBADCAC',
  2018: 'BCAAACDB CDADCAAB CBADBCCD BACDDADC BCDDDCBD',
  2019: 'BBCACADC BDBCADDD BCBCADBC CBCBCBAC CABBBCDB',
  2020: 'CDACBBAB CBABADDA BACCBCBA DDBDBDBC CBCDADCD',
  2021: 'DDBCBDAC ACBDDACA DCCABABB CCDCBACC BABBDBDC',
  2022: 'BDBCDDBD DADABACA CBDACCDA CBCDADBA BCBDBCDB',
  2023: 'DCABABBB CCDCAACB ABCDDCDA CDCDBCBD DCBCDABD',
  2024: 'DAABDADA BCDBBCDD CBCBACAA DAABACCC BCDBDDCD',
  2025: 'BDDBDCCC ADADDDCB CBAABADC CBDCCACB BCCCBABA',
  2026: 'ADCBDDBD BAACABAD ACAADCCD DACCDBDD BDBBBACD',
}

const docs = fileURLToPath(new URL('../docs/', import.meta.url))
const keys = new Map(Object.entries(answers).map(([year, row]) => [year, row.replaceAll(' ', '')]))
const answerPattern = /\*\*答案：([A-D])\*\*/u
const papers = new Map()

function* markdownFiles(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name)
    if (entry.isDirectory())
      yield* markdownFiles(path)
    else if (entry.name.endsWith('.md'))
      yield path
  }
}

function checkOptions(question, key, label) {
  const [stem, solution] = question.split('::: details 查看答案')
  assert.ok(solution?.trim(), `${label} 缺少解析`)
  assert.match(stem.trim(), /^\S[\s\S]*\nA\. .+<br\/>\nB\. .+<br\/>\nC\. .+<br\/>\nD\. .+<br\/>$/u, `${label} 选项格式不完整`)
  assert.equal(solution.match(answerPattern)?.[1], key, `${label} 与参考答案不一致`)
  assert.match(solution, /\*\*解析\*\*\s+\S/u, `${label} 缺少解题过程`)
  // 章节练习可以重新断行，但题干、选项、公式和解析不能各自维护不同版本。
  const text = question.replaceAll(/<br\/>|\s/gu, '')
  if (papers.has(label))
    assert.ok(papers.get(label) === text, `${label} 章节练习与整卷不一致`)
  else
    papers.set(label, text)
}

for (const [year, row] of keys) {
  const path = join(docs, 'past-exams', `${year}.md`)
  const source = readFileSync(path, 'utf8')
  const questions = [...source.matchAll(/^\*\*(\d+)\.\*\* ([\s\S]*?)\n:::\s*$/gmu)]
  assert.equal(row.length, 40)
  assert.equal(questions.length, 47, year)
  assert.doesNotMatch(source, /!\[.*?\]\(images\/\d{4}-\d{2}\.png\)/u, `${year} 仍使用整题截图`)
  let totalPoints = 0
  for (const [index, [, number, body]] of questions.entries()) {
    const label = `${year} 年第 ${number} 题`
    assert.equal(Number(number), index + 1, label)
    if (index < 40) {
      checkOptions(body, row[index], label)
    }
    else {
      const score = body.match(/^（(\d+) 分）/u)
      assert.ok(score, `${label} 缺少分值`)
      totalPoints += Number(score[1])
      assert.match(body, /^[^!\n].+\n[\s\S]*::: details 查看答案\n\*\*答案要点\*\*\s+\S/u, label)
    }
    for (const [, image] of body.matchAll(/!\[.*?\]\((\.{0,2}\/[^)]+|images\/[^)]+)\)/gu))
      assert.ok(statSync(resolve(dirname(path), image)).isFile(), label)
  }
  assert.equal(totalPoints, 70, `${year} 年综合题分值合计错误`)
}

let exercises = 0
for (const path of markdownFiles(docs)) {
  const source = readFileSync(path, 'utf8')
  for (const [, year, number, body] of source.matchAll(/^\*\*\d+、（(20\d\d) 年第 (\d+) 题）\*\*([\s\S]*?)\n:::\s*$/gmu)) {
    assert.ok(keys.has(year) && Number(number) >= 1 && Number(number) <= 40, path)
    checkOptions(body, keys.get(year)[Number(number) - 1], `${year} 年第 ${number} 题`)
    exercises++
  }
}
assert.ok(exercises > 0, '没有识别到章节练习，请检查题目标记')
process.stdout.write(`已核对 ${keys.size} 套试卷、${exercises} 处章节练习。\n`)
