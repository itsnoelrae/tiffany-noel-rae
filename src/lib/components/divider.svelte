<script lang="ts">
	import type { ClassValue } from 'svelte/elements';

	interface Props {
		color?: ClassValue;
	}
	const { color = 'black' }: Props = $props();
</script>

<div class={`w-100 border border-${color}`}></div>
