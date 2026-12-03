<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		children: Snippet;
	}
	const { children }: Props = $props();
</script>

<div class="flex h-160 flex-col items-center gap-8 bg-black px-80 py-10 text-white">
	{@render children()}
</div>
