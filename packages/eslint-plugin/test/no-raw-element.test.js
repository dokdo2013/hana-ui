import { tester } from './_tester.js';
import rule, { STRICT_ELEMENTS } from '../lib/rules/no-raw-element.js';

const err = (element, replacement) => ({ messageId: 'raw', data: { element, replacement } });

tester.run('no-raw-element', rule, {
  valid: [
    '<Button onClick={save}>저장</Button>',
    '<div className="row"><span>텍스트</span></div>',
    '<TextField value={v} onValueChange={setV} />',
    '<Foo.button />',
    // render 위치의 네이티브 요소는 컴포넌트가 감싸는 대상이다
    '<Button render={<a href="/kb" />}>KB</Button>',
    '<ListRow render={open ? <a href="/x" /> : <button />} title="x" />',
    '<input type="hidden" name="id" value="1" />',
    '<input type="file" hidden />',
    '<a href="/kb">KB</a>',
    { code: '<button>x</button>', options: [{ allow: ['button'] }] },
    { code: '<table />', options: [{ elements: { table: false } }] },
    { code: '<input type="color" />', options: [{ allowInputTypes: ['color'] }] },
    { code: '<Button render={<button />} />', options: [{ allowInRender: true }] },
  ],
  invalid: [
    { code: '<button onClick={save}>저장</button>', errors: [err('button', 'Button, IconButton')] },
    { code: '<input value={v} />', errors: [err('input', 'TextField')] },
    { code: '<input type="checkbox" />', errors: [err('input', 'Checkbox, Switch')] },
    { code: '<input type="radio" />', errors: [err('input', 'RadioGroup')] },
    { code: '<input type="range" />', errors: [err('input', 'Slider')] },
    { code: '<input type="search" />', errors: [err('input', 'SearchField')] },
    { code: "<input type={'number'} />", errors: [err('input', 'NumberField')] },
    { code: '<select><option>a</option></select>', errors: [err('select', 'Select')] },
    { code: '<textarea />', errors: [err('textarea', 'Textarea')] },
    { code: '<dialog open />', errors: [err('dialog', 'Dialog, BottomSheet')] },
    { code: '<table><tbody /></table>', errors: [err('table', 'Table')] },
    { code: '<progress value={3} max={10} />', errors: [err('progress', 'Progress')] },
    { code: '<meter value={3} />', errors: [err('meter', 'Meter')] },
    { code: '<hr />', errors: [err('hr', 'Divider')] },
    { code: '<details><summary>a</summary></details>', errors: [err('details', 'Accordion')] },
    { code: '<div><button /><button /></div>', errors: [err('button', 'Button, IconButton'), err('button', 'Button, IconButton')] },
    { code: '<Button render={<button />} />', options: [{ allowInRender: false }], errors: [err('button', 'Button, IconButton')] },
    { code: '<a href="/kb">KB</a>', options: [{ elements: STRICT_ELEMENTS }], errors: [err('a', 'Link, Button href')] },
    { code: '<label>이름</label>', options: [{ elements: STRICT_ELEMENTS }], errors: [err('label', 'Field')] },
    { code: '<img src="a.png" />', options: [{ elements: { img: 'Avatar' } }], errors: [err('img', 'Avatar')] },
  ],
});
