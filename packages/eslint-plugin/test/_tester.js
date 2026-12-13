import { describe, it } from 'node:test';
import { RuleTester } from 'eslint';

// RuleTester 시험을 node:test로 돌린다(vitest 없이 eslint 하나만 devDependency)
RuleTester.describe = describe;
RuleTester.it = it;
RuleTester.itOnly = it.only;

export const tester = new RuleTester({
  languageOptions: {
    ecmaVersion: 'latest',
    sourceType: 'module',
    parserOptions: { ecmaFeatures: { jsx: true } },
  },
});
