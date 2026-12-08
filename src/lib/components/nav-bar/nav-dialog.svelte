<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		children: Snippet;
	}
	const { children }: Props = $props();
</script>

<div
	class="absolute z-10 flex translate-y-8 flex-col gap-2 bg-primary-500 p-2 shadow-md/70 md:-translate-x-4 md:translate-y-1"
>
	{@render children()}
</div>
