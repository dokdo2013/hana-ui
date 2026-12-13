import type { Localized } from '../i18n';

const MARK = /«([^|»]*)\|([^»]*)»/g;

/**
 * One example body, two languages. Write user-facing labels as «English|한국어»:
 *   tr(`<Button>«Save|저장»</Button>`) → { en: '<Button>Save</Button>', ko: '<Button>저장</Button>' }
 * The code shown and rendered on the page never contains the marks.
 */
export function tr(code: string): Localized {
  return { en: code.replace(MARK, '$1'), ko: code.replace(MARK, '$2') };
}
