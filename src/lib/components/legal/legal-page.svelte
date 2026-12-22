<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		children: Snippet;
	}
	const { children }: Props = $props();
</script>

<div class="flex flex-col gap-8 bg-amber-50 px-4 py-10 sm:px-20 md:px-40 lg:pr-100">
	{@render children()}
</div>
