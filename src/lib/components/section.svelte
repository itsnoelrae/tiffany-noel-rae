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

<div class={['flex flex-col items-center gap-4 px-40 py-10', extraClasses]}>
	{#if title}
		<Header text={title} variant="secondary" />
	{/if}
	<div class="flex items-center gap-4">
		{#if sideContent && sideFirst}
			<div class="w-40 shrink-0">
				{@render sideContent()}
			</div>
		{/if}
		<div class="flex flex-col items-center gap-4">
			{@render children()}
		</div>
		{#if sideContent && !sideFirst}
			<div class="w-40 shrink-0">
				{@render sideContent()}
			</div>
		{/if}
	</div>
</div>
