<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		children: Snippet;
	}
	const { children }: Props = $props();
</script>

<div class="flex h-160 items-center justify-center bg-black py-10 text-white">
	<div class="flex w-200 flex-col items-center gap-12">
		{@render children()}
	</div>
</div>
