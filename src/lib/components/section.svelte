<script lang="ts">
	import Header from '#lib/prime/header.svelte';
	import type { Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';

	interface Props {
		id?: string;
		title?: string;
		children: Snippet;
		sideContent?: Snippet;
		inHero?: boolean;
		sideFirst?: boolean;
		extraClasses?: ClassValue;
	}
	const {
		id,
		title,
		children,
		sideContent,
		inHero = false,
		sideFirst = false,
		extraClasses
	}: Props = $props();
</script>

<div {id} class={['flex flex-col items-center gap-4', { 'px-60 py-20': !inHero }, extraClasses]}>
	{#if title}
		<Header text={title} variant="secondary" />
	{/if}
	<div class="flex gap-4">
		{#if sideContent && sideFirst}
			<div class="flex min-w-40 shrink-0 items-center">
				{@render sideContent()}
			</div>
		{/if}
		<div class="flex flex-col justify-around gap-4">
			{@render children()}
		</div>
		{#if sideContent && !sideFirst}
			<div class="flex min-w-40 shrink-0 items-center">
				{@render sideContent()}
			</div>
		{/if}
	</div>
</div>
