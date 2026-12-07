<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		children: Snippet;
	}
	const { children }: Props = $props();
</script>

<div class="flex flex-col gap-8 py-20 pr-100 pl-60">
	{@render children()}
</div>
