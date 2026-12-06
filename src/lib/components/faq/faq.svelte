<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		question: string;
		children: Snippet;
	}
	const { question, children }: Props = $props();
</script>

<div class="flex flex-col gap-2">
	<span class="text-lg font-semibold">{question}</span>
	{@render children()}
</div>
