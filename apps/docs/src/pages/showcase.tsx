import * as React from 'react';
import {
  BarChart,
  BrandIcon,
  Button,
  Card,
  Divider,
  Icon,
  Kbd,
  ListRow,
  Markdown,
  Message,
  ModelSelector,
  PromptInput,
  Reasoning,
  SegmentedControl,
  Slider,
  Stat,
  StatusDot,
  Switch,
  Tag,
  ToolCall,
  ToolSteps,
  type BrandIconName,
  type IconName,
  type ModelOption,
} from '@dokdo2013/hana-ui-react';
import './showcase.css';

export type ShowcaseMode = 'hero' | 'og';

const BRAND_MARKS: BrandIconName[] = [
  'anthropic',
  'openai',
  'apple',
  'android',
  'react',
  'github',
  'swift',
  'kotlin',
  'figma',
  'linear',
];

const UI_ICONS: IconName[] = [
  'sparkle',
  'sliders',
  'shield-check',
  'keyboard',
  'phone',
  'desktop',
  'sun',
  'code',
];

const MODEL_OPTIONS: ModelOption[] = [
  {
    value: 'claude-4',
    label: 'Claude 4',
    group: 'Anthropic',
    leading: <BrandIcon name="anthropic" variant="color" size={15} />,
    trailing: 'Streaming',
  },
  {
    value: 'gpt-5',
    label: 'GPT-5',
    group: 'OpenAI',
    leading: <BrandIcon name="openai" variant="color" size={15} />,
  },
];

const BAR_LABELS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
const BAR_VALUES = [140, 185, 160, 290, 210, 175, 124];

const ASSISTANT_REPLY =
  'Use `.hanaChromeSurface` on Apple for Liquid Glass depth, and pair `ModalBottomSheet` with `WindowInsets` on Compose.';

function HeroShowcase() {
  const [period, setPeriod] = React.useState('month');
  const [model, setModel] = React.useState<string | null>('claude-4');
  const [prompt, setPrompt] = React.useState('');

  return (
    <div className="showcase-frame" data-mode="hero">
      <header className="showcase-topbar">
        <div className="showcase-brand">
          <img src="./hana-mark-color-transparent.svg" alt="" width={26} height={26} />
          <span className="showcase-brand-name">Hana UI</span>
          <Tag tone="accent" size="sm">v0.5.0</Tag>
        </div>
        <div className="showcase-platforms">
          <Tag variant="outline" size="sm">React 19 + Base UI</Tag>
          <Tag variant="outline" size="sm">Jetpack Compose</Tag>
          <Tag variant="outline" size="sm">SwiftUI · Liquid Glass</Tag>
        </div>
      </header>

      <div className="showcase-bento">
        {/* Column 1: Dashboard & Data */}
        <div className="showcase-col">
          <SegmentedControl
            block
            size="sm"
            aria-label="Spending period"
            value={period}
            onValueChange={setPeriod}
            items={[
              { value: 'week', label: 'Week' },
              { value: 'month', label: 'Month' },
              { value: 'year', label: 'Year' },
            ]}
          />

          <Card size="sm">
            <div className="showcase-stat-card">
              <Stat
                size="md"
                label="Spent this month"
                value="$1,284"
                note="12% less than last month"
              />
              <BarChart
                aria-label="Weekly spending"
                labels={BAR_LABELS}
                values={BAR_VALUES}
                highlight={3}
                color="var(--color-accent)"
                height={96}
                tooltip={false}
              />
            </div>
          </Card>

          <Card size="sm" padding="none" title="Recent Activity" className="showcase-activity-card">
            <div className="showcase-activity-list">
              <ListRow
                density="compact"
                title="Grocery store"
                subtitle="Today · Card ••4821"
                trailing={<span className="showcase-amount-neg">-$42.10</span>}
              />
              <Divider inset />
              <ListRow
                density="compact"
                title="Salary"
                subtitle="Yesterday · Direct deposit"
                trailing={<span className="showcase-amount-pos">+$3,200</span>}
              />
              <Divider inset />
              <ListRow
                density="compact"
                title="Cloud Sync"
                subtitle="DTCG token drift check"
                trailing={
                  <span className="showcase-sync-trailing">
                    <StatusDot state="done" size={8} />
                    <Tag tone="success" size="sm">Synced</Tag>
                  </span>
                }
              />
            </div>
          </Card>
        </div>

        {/* Column 2: AI & Chat Primitives */}
        <Card padding="none" className="showcase-chat-card">
          <div className="showcase-chat-head">
            <div className="showcase-chat-model">
              <ModelSelector
                models={MODEL_OPTIONS}
                value={model}
                onValueChange={(v) => setModel(v)}
                searchable={false}
                variant="ghost"
                aria-label="Select model"
              />
              <Tag tone="accent" size="sm" dot>Streaming</Tag>
            </div>
            <Kbd size="sm">⌘K</Kbd>
          </div>

          <div className="showcase-chat-thread">
            <Message.Root role="user">
              <Message.Content>
                Compare iOS Liquid Glass and Compose sheet tokens.
              </Message.Content>
            </Message.Root>

            <Message.Root role="assistant">
              <div className="showcase-chat-answer">
                <Reasoning duration={2400}>
                  Checking Apple Liquid Glass chrome modifiers against Android Material 3 sheet insets.
                </Reasoning>
                <ToolSteps status="done" duration={840} defaultOpen>
                  <ToolCall name="read_tokens" target="HanaGlass.swift" status="done" />
                  <ToolCall name="check_parity" target="platform-matrix.json" status="done" />
                </ToolSteps>
                <Message.Content>
                  <Markdown size="sm">{ASSISTANT_REPLY}</Markdown>
                </Message.Content>
              </div>
            </Message.Root>
          </div>

          <div className="showcase-chat-input">
            <PromptInput.Root value={prompt} onValueChange={setPrompt} onSubmit={() => setPrompt('')}>
              <PromptInput.Textarea placeholder="Ask Hana anything..." minRows={1} maxRows={2} />
              <PromptInput.Toolbar>
                <PromptInput.ToolbarStart>
                  <PromptInput.AttachButton />
                </PromptInput.ToolbarStart>
                <PromptInput.ToolbarEnd>
                  <PromptInput.Submit />
                </PromptInput.ToolbarEnd>
              </PromptInput.Toolbar>
            </PromptInput.Root>
          </div>
        </Card>

        {/* Column 3: Interactive Controls & Icons */}
        <div className="showcase-col">
          <Card size="sm" title="Actions & Status">
            <div className="showcase-actions-stack">
              <div className="showcase-btn-row">
                <Button variant="primary" size="sm">Primary</Button>
                <Button variant="secondary" size="sm">Secondary</Button>
                <Button variant="ghost" size="sm">Ghost</Button>
                <Button variant="danger" size="sm">Danger</Button>
              </div>
              <div className="showcase-tag-row">
                <Tag tone="neutral" size="sm">neutral</Tag>
                <Tag tone="accent" size="sm">accent</Tag>
                <Tag tone="success" size="sm">success</Tag>
                <Tag tone="warning" size="sm">warning</Tag>
                <Tag tone="danger" size="sm">danger</Tag>
                <span className="showcase-status-inline">
                  <StatusDot state="done" size={8} pulse />
                  Live
                </span>
              </div>
            </div>
          </Card>

          <Card size="sm" title="Native Preferences">
            <div className="showcase-prefs-stack">
              <Switch
                size="sm"
                defaultChecked
                label="Liquid Glass Adaptive"
                description="iOS 26 / macOS 26"
              />
              <Switch
                size="sm"
                defaultChecked
                label="WCAG AA Auto-Contrast"
                description=">= 4.5:1"
              />
              <Slider
                defaultValue={72}
                label="Corner Radius Scale"
                showValue
                formatValue={(v) => `${v}%`}
              />
            </div>
          </Card>

          <Card size="sm" title="804 Built-in Icons" className="showcase-icons-card">
            <div className="showcase-icons-stack">
              <div className="showcase-icon-row">
                {BRAND_MARKS.map((name) => (
                  <BrandIcon key={name} name={name} variant="color" size={18} aria-label={name} />
                ))}
              </div>
              <div className="showcase-icon-row">
                {UI_ICONS.map((name) => (
                  <span key={name} className="showcase-ui-icon" title={name}>
                    <Icon name={name} size={17} />
                  </span>
                ))}
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

function OgShowcase() {
  return (
    <div className="showcase-frame" data-mode="og">
      <div className="showcase-og-grid">
        <div className="showcase-og-left">
          <div className="showcase-og-mark-row">
            <img src="./hana-mark-color-transparent.svg" alt="" width={56} height={56} />
            <Tag tone="accent" size="md">v0.5.0</Tag>
          </div>
          <h1 className="showcase-og-title">Hana UI</h1>
          <p className="showcase-og-sub">
            One design language. Native on every platform.
          </p>
          <div className="showcase-platforms">
            <Tag variant="outline" size="md">React 19 + Base UI</Tag>
            <Tag variant="outline" size="md">Jetpack Compose</Tag>
            <Tag variant="outline" size="md">SwiftUI · Liquid Glass</Tag>
          </div>
          <div className="showcase-og-stats">
            99 Components · 804 Icons · AI Chat · DTCG Tokens
          </div>
        </div>

        <div className="showcase-og-right">
          <Card size="md" className="showcase-og-card-top">
            <div className="showcase-stat-card">
              <Stat
                size="md"
                label="Spent this month"
                value="$1,284"
                note="12% less than last month"
              />
              <BarChart
                aria-label="Weekly spending"
                labels={BAR_LABELS}
                values={BAR_VALUES}
                highlight={3}
                color="var(--color-accent)"
                height={88}
                tooltip={false}
              />
            </div>
          </Card>

          <Card size="md" className="showcase-og-card-bottom">
            <div className="showcase-chat-answer">
              <Message.Root role="user">
                <Message.Content>
                  Compare iOS Liquid Glass and Compose sheet tokens.
                </Message.Content>
              </Message.Root>
              <Message.Root role="assistant">
                <div className="showcase-chat-answer">
                  <ToolSteps status="done" duration={840}>
                    <ToolCall name="read_tokens" target="HanaGlass.swift" status="done" />
                  </ToolSteps>
                  <Message.Content>
                    <Markdown size="sm">{ASSISTANT_REPLY}</Markdown>
                  </Message.Content>
                </div>
              </Message.Root>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

export function ShowcasePage({ mode }: { mode: ShowcaseMode }) {
  return (
    <main className="showcase-stage">
      {mode === 'og' ? <OgShowcase /> : <HeroShowcase />}
    </main>
  );
}
