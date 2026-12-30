/**
 * @import {FlatXoConfig} from 'xo'
 */

/** @type {FlatXoConfig} */
const xoConfig = [
  {
    name: 'default',
    prettier: 'compat',
    rules: {
      'jsdoc/require-asterisk-prefix': 'off',
      'prefer-arrow-callback': 'off',
      'require-unicode-regexp': 'off',
      'unicorn/single-line-block-comment-style': 'off'
    },
    space: true
  },
  {
    files: ['sandbox-templates/mdx-evaluate-node/index.js'],
    rules: {'new-cap': 'off'}
  },
  {
    files: ['**/package.json'],
    rules: {
      'package-json/require-engines': 'off',
      'package-json/sort-properties': 'off'
    }
  }
]

export default xoConfig
