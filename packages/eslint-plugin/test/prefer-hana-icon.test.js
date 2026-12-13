import { tester } from './_tester.js';
import rule from '../lib/rules/prefer-hana-icon.js';

tester.run('prefer-hana-icon', rule, {
  valid: [
    '<Icon name="bell" />',
    '<img src="/photo.png" alt="" />',
    '<img src={avatarUrl} alt="" />',
    '<Button render={<svg />} />',
    { code: '<svg viewBox="0 0 10 10" />', options: [{ svg: false }] },
    { code: '<svg aria-hidden="true" />', options: [{ allowAriaHidden: true }] },
    { code: '<img src="/logo.svg" />', options: [{ img: false }] },
  ],
  invalid: [
    { code: '<svg viewBox="0 0 24 24"><path d="M0 0" /></svg>', errors: [{ messageId: 'svg' }] },
    { code: '<svg aria-hidden="true" />', errors: [{ messageId: 'svg' }] },
    { code: '<img src="/icons/bell.svg" alt="" />', errors: [{ messageId: 'img', data: { src: '/icons/bell.svg' } }] },
    { code: "<img src={'/logo.SVG?v=2'} />", errors: [{ messageId: 'img', data: { src: '/logo.SVG?v=2' } }] },
  ],
});
