/* Hana UI React: 프론트매터 표(frontmatter="table", 지연 로드). GitHub처럼 키가 머리줄, 값이 한 줄. */
import * as React from 'react';
import { parse as parseYaml } from 'yaml';
import { parse as parseToml } from 'smol-toml';
import { CodeBlock } from './code-block';
import type { Frontmatter } from './_md-core';

function Value({ value }: { value: unknown }): React.ReactNode {
  if (value == null) return '';
  if (value instanceof Date) return Number.isNaN(value.getTime()) ? '' : value.toISOString().replace(/T00:00:00\.000Z$/, '');
  if (Array.isArray(value)) {
    if (value.every((v) => v == null || typeof v !== 'object')) {
      return (
        <table>
          <tbody>
            <tr>
              {value.map((v, i) => (
                <td key={i}>{String(v ?? '')}</td>
              ))}
            </tr>
          </tbody>
        </table>
      );
    }
    return (
      <table>
        <tbody>
          {value.map((v, i) => (
            <tr key={i}>
              <td>
                <Value value={v} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    );
  }
  if (typeof value === 'object') return <Table data={value as Record<string, unknown>} />;
  return String(value);
}

function Table({ data }: { data: Record<string, unknown> }) {
  const keys = Object.keys(data);
  return (
    <table>
      <thead>
        <tr>
          {keys.map((k) => (
            <th key={k}>{k}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        <tr>
          {keys.map((k) => (
            <td key={k}>
              <Value value={data[k]} />
            </td>
          ))}
        </tr>
      </tbody>
    </table>
  );
}

export default function FrontmatterTable({ fm }: { fm: Frontmatter }) {
  const data = React.useMemo(() => {
    try {
      const v = fm.kind === 'yaml' ? parseYaml(fm.body) : parseToml(fm.body);
      return v && typeof v === 'object' && !Array.isArray(v) ? (v as Record<string, unknown>) : null;
    } catch {
      return null;
    }
  }, [fm]);
  if (!data) return <CodeBlock className="h-md-code" language={fm.kind} code={fm.body} />;
  if (!Object.keys(data).length) return null;
  return (
    <div className="h-md-table h-md-frontmatter" tabIndex={0}>
      <Table data={data} />
    </div>
  );
}
