<script lang="ts">
	import Header from '#lib/prime/header.svelte';
	import type { Snippet } from 'svelte';

	interface Props {
		title?: string;
		children: Snippet;
		sideContent?: Snippet;
		sideFirst?: boolean;
		extraClasses?: string;
	}
	const { title, children, sideContent, sideFirst = false, extraClasses }: Props = $props();
</script>

<div class={['flex flex-col items-center gap-4 px-60 py-20', extraClasses]}>
	{#if title}
		<Header text={title} variant="secondary" />
	{/if}
	<div class="flex gap-4">
		{#if sideContent && sideFirst}
			<div class="flex w-40 shrink-0 items-center">
				{@render sideContent()}
			</div>
		{/if}
		<div class="flex flex-col justify-around gap-4">
			{@render children()}
		</div>
		{#if sideContent && !sideFirst}
			<div class="flex w-40 shrink-0 items-center">
				{@render sideContent()}
			</div>
		{/if}
	</div>
</div>
