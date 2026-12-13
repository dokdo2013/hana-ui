import { tr } from '../components/l10n';
import type { PatternDoc } from './types';

const submit = tr(`function RuleForm() {
  const [v, setV] = useState({ name: '', low: 21, high: 19, email: '' });
  const [tried, setTried] = useState(false);
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(false);
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const check = (x) => ({
    name: x.name.trim() === '' ? '«Enter a name.|이름을 입력하세요.»' : null,
    range: x.low >= x.high ? '«Low must be below high.|최저가 최고보다 낮아야 합니다.»' : null,
    email: x.email !== '' && !/^[^@\\s]+@[^@\\s]+$/.test(x.email) ? '«Use an address like name@example.com.|name@example.com 형식으로 입력하세요.»' : null,
  });
  const errors = tried ? check(v) : {};
  const set = (key) => (value) => setV({ ...v, [key]: value });
  const send = (e) => {
    e.preventDefault();
    setTried(true);
    const found = check(v);
    if (found.name) return nameRef.current?.focus();
    if (found.range) return;
    if (found.email) return emailRef.current?.focus();
    setSending(true);
    setFailed(false);
    setTimeout(() => {
      setSending(false);
      if (v.name.toLowerCase().includes('fail') || v.name.includes('실패')) setFailed(true);
      else toast.success('«Rule saved|규칙 저장함»');
    }, 900);
  };
  return (
    <form noValidate onSubmit={send} style={{ width: '100%', maxWidth: 440, display: 'flex', flexDirection: 'column', gap: 'var(--space-7)' }}>
      {failed && (
        <Banner tone="danger" title="«Could not save|저장하지 못함»" action={<Button size="sm" variant="secondary" type="submit">«Retry|다시 시도»</Button>}>
          «The server did not answer. Your input is kept.|서버가 답하지 않았습니다. 입력한 값은 그대로 있습니다.»
        </Banner>
      )}
      <TextField size="md" label="«Name|이름»" required inputRef={nameRef} value={v.name} onValueChange={set('name')} error={errors.name} />
      <Fieldset legend="«Temperature|온도»" error={errors.range}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-6)' }}>
          <NumberField size="md" label="«Low|최저»" unit="°C" min={10} max={30} value={v.low} onValueChange={set('low')} />
          <NumberField size="md" label="«High|최고»" unit="°C" min={10} max={30} value={v.high} onValueChange={set('high')} />
        </div>
      </Fieldset>
      <TextField size="md" type="email" label="«Report to|보고 받을 곳»" description="«Optional|선택»" inputRef={emailRef} value={v.email} onValueChange={set('email')} error={errors.email} />
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 'var(--space-4)', marginTop: 'var(--space-5)' }}>
        <Button variant="secondary" type="button" onClick={() => { setV({ name: '', low: 21, high: 19, email: '' }); setTried(false); setFailed(false); }}>«Reset|초기화»</Button>
        <Button type="submit" loading={sending}>«Save|저장»</Button>
      </div>
    </form>
  );
}`);

const doc: PatternDoc = {
  order: 40,
  slug: 'form-validation',
  title: { en: 'Form Validation', ko: '폼 검증' },
  description: {
    en: 'How a form tells people what to fix. Check on submit, show the error under the field it belongs to, and keep everything people typed.',
    ko: '폼이 무엇을 고쳐야 하는지 알려 주는 방법입니다. 제출할 때 검사하고, 오류는 그 필드 아래에 표시하며, 입력한 값은 모두 유지합니다.',
  },
  examples: [
    {
      title: { en: 'Validate on Submit', ko: '제출할 때 검사' },
      description: {
        en: 'Press Save with the form as it is. Errors appear, focus moves to the first one, and each error clears as soon as its value is fixed. A name containing "fail" shows the server error.',
        ko: '그대로 저장을 누르면 오류가 나타나고 첫 오류 필드로 포커스가 이동하며, 값을 고치는 즉시 오류가 사라집니다. 이름에 "실패"를 입력하면 서버 오류가 표시됩니다.',
      },
      code: submit,
    },
  ],
  structure: [
    ['Banner tone="danger"', { en: 'Only for a form-level failure (server, network). At the top of the form.', ko: '폼 전체 실패(서버, 네트워크)에만. 폼 맨 위.' }],
    ['TextField, NumberField, Select (error, required)', { en: 'One control per field. The error replaces the description under the control.', ko: '필드마다 컨트롤 하나. 오류가 컨트롤 아래 설명 위치를 대신합니다.' }],
    ['Fieldset (error)', { en: 'An error about several fields together (a range, start and end).', ko: '여러 필드에 걸친 오류(범위, 시작과 끝).' }],
    ['Button type="submit" (loading)', { en: 'Always enabled. Shows loading while sending.', ko: '늘 켜 둡니다. 보내는 동안 loading.' }],
  ],
  specs: [
    [{ en: 'When to check', ko: '검사 시점' }, { en: 'First on submit. After a field has shown an error, check it again on every change so the error clears the moment it is fixed. Never show an error while someone types into an empty field for the first time.', ko: '처음은 제출할 때. 오류를 한 번 표시한 필드는 바뀔 때마다 다시 검사해 고치는 순간 오류가 사라지게 합니다. 빈 필드에 처음 입력하는 동안에는 오류를 표시하지 않습니다.' }],
    [{ en: 'Focus', ko: '포커스' }, { en: 'After a failed submit, move focus to the first field with an error. Do not scroll to a summary.', ko: '제출이 막히면 첫 오류 필드로 포커스를 옮깁니다. 요약으로 스크롤하지 않습니다.' }],
    [{ en: 'Error text', ko: '오류 텍스트' }, { en: 'Under the control, in place of the description. One short sentence that says how to fix it ("Enter a name.", "Low must be below high.").', ko: '컨트롤 아래, 설명 위치. 고칠 방법을 말하는 짧은 한 문장("이름을 입력하세요.", "최저가 최고보다 낮아야 합니다.").' }],
    [{ en: 'Required', ko: '필수' }, { en: 'Mark required fields with required. If most fields are required, mark the optional ones with "Optional" in description instead.', ko: '필수 필드는 required로 표시합니다. 대부분이 필수면 선택 사항인 필드의 description에 "선택"을 씁니다.' }],
    [{ en: 'Spacing', ko: '간격' }, { en: '`--space-7` (20px) between fields, `--space-6` (16px) between fields on one row, `--space-9` (32px) from the last field to the buttons.', ko: '필드 사이 `--space-7`(20px), 한 행의 필드 사이 `--space-6`(16px), 마지막 필드에서 버튼까지 `--space-9`(32px).' }],
    [{ en: 'Buttons', ko: '버튼' }, { en: 'Web: at the end of the form, secondary then primary, gap `--space-4`. Phone: primary Button block size lg at the bottom. Submit stays enabled; disabled only while there is nothing to save.', ko: '웹: 폼 끝에 secondary, primary 순서, 간격 `--space-4`. 휴대폰: 아래에 primary Button block, size lg. 제출 버튼은 활성화해 둡니다. 저장할 것이 없을 때만 비활성화합니다.' }],
    [{ en: 'Server failure', ko: '서버 실패' }, { en: 'Keep the values, show a Banner tone="danger" at the top with Retry. Errors the server returns for one field go to that field.', ko: '값을 유지하고 맨 위에 Banner tone="danger"와 다시 시도를 둡니다. 서버가 필드 하나에 대해 돌려준 오류는 그 필드에 둡니다.' }],
  ],
  guidelines: [
    { kind: 'do', text: { en: 'Prefer controls that cannot be wrong: NumberField with min and max, Select instead of free text.', ko: '틀릴 수 없는 컨트롤을 먼저 씁니다: min과 max가 있는 NumberField, 자유 입력 대신 Select.' } },
    { kind: 'do', text: { en: 'Keep the form open and filled after any error.', ko: '어떤 오류 뒤에도 폼을 열린 채, 값을 채운 채로 둡니다.' } },
    { kind: 'dont', text: { en: 'Disable Save to signal that something is wrong. People cannot tell what is missing.', ko: '무언가 틀렸다는 뜻으로 저장 버튼을 비활성화하지 않습니다. 무엇이 빠졌는지 알 수 없습니다.' } },
    { kind: 'dont', text: { en: 'Report field errors only in a Toast or a list at the top.', ko: '필드 오류를 Toast나 맨 위 목록으로만 알리지 않습니다.' } },
  ],
  components: ['field', 'fieldset', 'text-field', 'number-field', 'select', 'banner', 'button', 'toast'],
};

export default doc;
