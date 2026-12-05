<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		bgImg?: string;
		bgAlt?: string;
		bgClasses?: string;
		children: Snippet;
	}
	const { bgImg, bgAlt, bgClasses, children }: Props = $props();
</script>

<div class="relative flex h-160 items-center justify-center py-10 text-white">
	{#if bgImg}
		<img src={bgImg} alt={bgAlt} class={['absolute -z-10 object-cover', bgClasses]} />
	{/if}
	<div class="flex w-200 flex-col items-center gap-12">
		{@render children()}
	</div>
</div>
