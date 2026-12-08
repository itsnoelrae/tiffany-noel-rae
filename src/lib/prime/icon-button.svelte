<script lang="ts">
	import type { ClassValue } from 'svelte/elements';
	import Icon from './icon.svelte';

	interface Props {
		icon: string;
		onclick: () => void;
		extraClasses: ClassValue;
	}
	const { icon, onclick, extraClasses }: Props = $props();
</script>

<button class={['', extraClasses]} {onclick}>
	<Icon name={icon} />
</button>
