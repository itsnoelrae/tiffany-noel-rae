<script lang="ts">
	import type { ClassValue } from 'svelte/elements';
	import type { Size } from '#lib/utils/types.ts';
	import Icon from './icon.svelte';

	interface Props {
		icon: string;
		onclick: () => void;
		size?: Size;
		extraClasses?: ClassValue;
	}
	const { icon, onclick, size = 'md', extraClasses }: Props = $props();
</script>

<button class={['hover:cursor-pointer', extraClasses]} {onclick}>
	<Icon name={icon} {size} />
</button>
