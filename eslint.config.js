import { defineVipEslintConfig } from '@142vip/eslint-config'

export default defineVipEslintConfig({
  ignores: [
    '**/CHANGELOG.md',
    '**/changelog.md',
    '.vuepress/dist/**',
    '.vuepress/.temp/**',
    '.vuepress/.cache/**',
    'vuepress.config.ts.*.mjs',
  ],
  rules: {},
}, {
  name: 'vip/markdown/code-blocks',
  files: ['**/*.md/**'],
  /**
   * Markdown 内嵌代码块放宽规则：
   * 文档中的示例多为教学演示（C/C++ 伪代码、算法片段、语法反例等），
   * 部分示例本身无法作为独立脚本运行，逐条按业务代码标准改写会破坏示例原意。
   * 此处仅针对虚拟代码块文件放宽，不影响 .js / .ts 源码的校验。
   */
  rules: {
    'accessor-pairs': 'off',
    'antfu/top-level-function': 'off',
    'block-scoped-var': 'off',
    'constructor-super': 'off',
    'import/no-mutable-exports': 'off',
    'new-cap': 'off',
    'no-compare-neg-zero': 'off',
    'no-cond-assign': 'off',
    'no-const-assign': 'off',
    'no-empty': 'off',
    'no-empty-pattern': 'off',
    'no-extra-bind': 'off',
    'no-extend-native': 'off',
    'no-new': 'off',
    'no-new-func': 'off',
    'no-proto': 'off',
    'no-redeclare': 'off',
    'no-restricted-globals': 'off',
    'no-restricted-properties': 'off',
    'no-self-compare': 'off',
    'no-sequences': 'off',
    'no-sparse-arrays': 'off',
    'no-unsafe-negation': 'off',
    'no-unexpected-multiline': 'off',
    'no-use-before-define': 'off',
    'no-var': 'off',
    'node/handle-callback-err': 'off',
    'node/no-exports-assign': 'off',
    'prefer-arrow-callback': 'off',
    'prefer-const': 'off',
    'prefer-promise-reject-errors': 'off',
    'prefer-rest-params': 'off',
    'prefer-spread': 'off',
    'regexp/strict': 'off',
    'style/no-mixed-operators': 'off',
    'style/template-tag-spacing': 'off',
    'symbol-description': 'off',
    'ts/no-unsafe-function-type': 'off',
    'unicorn/error-message': 'off',
    'unicorn/no-new-array': 'off',
    'unicorn/prefer-includes': 'off',
    'unicorn/prefer-node-protocol': 'off',
    'unicorn/prefer-number-properties': 'off',
    'use-isnan': 'off',
    'vars-on-top': 'off',
  },
})
