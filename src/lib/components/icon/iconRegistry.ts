import type { Component } from 'svelte';
import { House, Landmark, Languages, MessageCircleQuestionMark, Newspaper, Zap } from '@lucide/svelte';

/**
 * Keys: lowercase kebab-case Lucide stems. Config `icon` must use the same.
 */
export const iconComponents: Record<string, Component> = {
    'languages': Languages as unknown as Component,
	'house': House as unknown as Component,
    'zap': Zap as unknown as Component,
    'newspaper': Newspaper as unknown as Component,
    'landmark': Landmark as unknown as Component,
    'message-circle-question-mark': MessageCircleQuestionMark as unknown as Component,
};

export function resolveIconComponent(name: string): Component | undefined {
	return iconComponents[name.trim().toLowerCase()];
}
