<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		children: Snippet;
	}
	const { children }: Props = $props();
</script>

<div
	class="absolute z-10 flex -translate-x-4 translate-y-1 flex-col gap-2 bg-primary-500 p-2 shadow-md/70"
>
	{@render children()}
</div>
