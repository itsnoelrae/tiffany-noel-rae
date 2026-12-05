<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';

	interface Props {
		bgImg?: string;
		bgAlt?: string;
		bgClasses?: string;
		children: Snippet;
		extraClasses?: ClassValue;
	}
	const { bgImg, bgAlt, bgClasses, children, extraClasses }: Props = $props();
</script>

<div
	class={['relative flex h-160 items-center justify-center overflow-hidden py-10', extraClasses]}
>
	{#if bgImg}
		<img src={bgImg} alt={bgAlt} class={['absolute -z-10 object-cover', bgClasses]} />
	{/if}
	<div class="flex w-200 flex-col items-center gap-12">
		{@render children()}
	</div>
</div>
