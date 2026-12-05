<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		bgImg?: string;
		children: Snippet;
		scrolling?: boolean;
	}
	const { bgImg, children, scrolling }: Props = $props();
</script>

<div
	class={[
		'flex h-160 items-center justify-center bg-black py-10 text-white',
		{ 'animate-bg-slide bg-size-[auto_100%] motion-reduce:animate-none': scrolling }
	]}
	style:background-image={bgImg ? `url(${bgImg})` : undefined}
>
	<div class="flex w-200 flex-col items-center gap-12">
		{@render children()}
	</div>
</div>
