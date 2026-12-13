import type { ComponentNativeEntry } from '../types';
import { ACTIONS_FORMS_NATIVE } from './actions-forms';
import { LAYOUT_NAV_DATA_NATIVE } from './layout-nav-data';
import { FEEDBACK_OVERLAYS_MEDIA_NATIVE } from './feedback-overlays-media';
import { CHAT_CHARTS_NATIVE } from './chat-charts';
import { MOBILE_MACOS_NATIVE } from './mobile-macos';

export const NATIVE_COMPONENT_DOCS: Record<string, ComponentNativeEntry> = {
  ...ACTIONS_FORMS_NATIVE,
  ...LAYOUT_NAV_DATA_NATIVE,
  ...FEEDBACK_OVERLAYS_MEDIA_NATIVE,
  ...CHAT_CHARTS_NATIVE,
  ...MOBILE_MACOS_NATIVE,
};
