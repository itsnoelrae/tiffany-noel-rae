<script lang="ts">
	import type { ClassValue } from 'svelte/elements';

	import type { Size } from '#lib/utils/types.ts';
	import { IconByName } from './icon';

	interface Props {
		name: string;
		size?: Size;
		class?: ClassValue;
	}
	const { name, size = 'md', class: className }: Props = $props();

	const icon = $derived(IconByName[name]);

	const sizes: Record<Size, number> = {
		sm: 14,
		md: 24,
		lg: 36,
		xl: 42
	};
</script>

<svg width={sizes[size]} height={sizes[size]} viewBox="0 0 24 24" class={className}>
	{@html icon.body}
</svg>
