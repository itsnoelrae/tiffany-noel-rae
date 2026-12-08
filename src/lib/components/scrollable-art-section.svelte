<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		src: string;
		alt?: string;
		children: Snippet;
	}
	const { src, alt, children }: Props = $props();
</script>

<div class="relative flex h-120 items-center justify-center text-white">
	<img {src} {alt} class="fixed inset-0 -z-20 h-full w-full object-cover" />
	{@render children()}
</div>
