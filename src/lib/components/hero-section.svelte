<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		children: Snippet;
	}
	const { children }: Props = $props();
</script>

<div class="flex h-160 justify-center bg-black py-10 text-white">
	<div class="flex w-175 flex-col items-center gap-12">
		{@render children()}
	</div>
</div>
