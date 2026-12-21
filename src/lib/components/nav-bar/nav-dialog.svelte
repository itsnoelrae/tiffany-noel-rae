<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		children: Snippet;
	}
	const { children }: Props = $props();
</script>

<div class="absolute z-998 flex translate-y-7 flex-col gap-2 bg-primary-500 p-2 shadow-md/70">
	{@render children()}
</div>
