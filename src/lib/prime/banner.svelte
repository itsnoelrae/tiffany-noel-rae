<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		color: string;
		textColor: string;
		children: Snippet;
	}
	const { color, textColor, children }: Props = $props();
</script>

<div class={`flex justify-center p-2 ${color} ${textColor}`}>
	{@render children()}
</div>
