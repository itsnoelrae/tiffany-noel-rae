<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		children: Snippet;
	}
	const { children }: Props = $props();
</script>

<div class="not-prose flex flex-wrap justify-center gap-2">
	{@render children()}
</div>
