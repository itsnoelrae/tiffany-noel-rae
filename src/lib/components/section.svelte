<script lang="ts">
	import Header from '#lib/prime/header.svelte';
	import type { Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';

	interface Props {
		id?: string;
		title?: string;
		children: Snippet;
		inHero?: boolean;
		sideContent?: Snippet;
		sideFirst?: boolean;
		bgImg?: string;
		bgAlt?: string;
		bgClasses?: string;
		extraClasses?: ClassValue;
	}
	const {
		id,
		title,
		children,
		inHero = false,
		sideContent,
		sideFirst = false,
		bgImg,
		bgAlt,
		bgClasses,
		extraClasses
	}: Props = $props();
</script>

<div
	{id}
	class={[
		'relative flex flex-col items-center gap-4 overflow-hidden',
		{ 'px-60 py-20': !inHero },
		extraClasses
	]}
>
	{#if bgImg}
		<img src={bgImg} alt={bgAlt} class={['absolute -z-10 object-cover', bgClasses]} />
	{/if}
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
