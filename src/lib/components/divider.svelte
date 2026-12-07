<script lang="ts">
	import type { ClassValue } from 'svelte/elements';

	interface Props {
		color?: ClassValue;
		extraClasses?: ClassValue;
	}
	const { color = 'black', extraClasses }: Props = $props();
</script>

<div class={[`w-100 border border-${color}`, extraClasses]}></div>
