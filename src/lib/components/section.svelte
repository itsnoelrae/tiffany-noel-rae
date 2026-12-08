<script lang="ts">
	import Header from '#lib/prime/header.svelte';
	import type { Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';
	import { MediaQuery } from 'svelte/reactivity';

	interface Props {
		id?: string;
		title?: string;
		children: Snippet;
		inHero?: boolean;

		// props for the content itself
		needsContentBg?: boolean;
		contentClasses?: string;

		// is there content (i.e. an img) that shows up on the side?
		sideContent?: Snippet;
		sideFirst?: boolean;

		// background for the section
		bgImg?: string;
		bgAlt?: string;
		scrollableArt?: boolean;
		bgClasses?: string;

		extraClasses?: ClassValue;
	}
	const {
		id,
		title,
		children,
		inHero = false,
		needsContentBg,
		contentClasses,
		sideContent,
		sideFirst = false,
		bgImg,
		bgAlt,
		scrollableArt = false,
		bgClasses,
		extraClasses
	}: Props = $props();

	const isSmall = new MediaQuery('max-width: 639px');

	const finalizeSideFirst = $derived(sideFirst || isSmall.current);
</script>

<div
	{id}
	class={[
		'relative overflow-hidden',
		{ 'px-4 py-20 sm:px-10 md:px-30 lg:px-60': !inHero },
		extraClasses
	]}
>
	{#if bgImg}
		<img
			src={bgImg}
			alt={bgAlt}
			class={[
				'inset-0 h-full w-full object-cover',
				{ 'absolute -z-10': !scrollableArt },
				{ 'fixed -z-20': scrollableArt },
				bgClasses
			]}
		/>
	{/if}
	<div
		class={[
			'flex flex-col items-center gap-4',
			{ 'rounded bg-white/85 p-4': needsContentBg },
			contentClasses
		]}
	>
		{#if title}
			<Header text={title} variant="secondary" />
		{/if}
		<div class={['flex flex-col items-center gap-4 sm:flex-row']}>
			{#if sideContent && finalizeSideFirst}
				<div class="flex min-w-40 shrink-0 items-center">
					{@render sideContent()}
				</div>
			{/if}
			<div class="flex flex-col justify-around gap-4">
				{@render children()}
			</div>
			{#if sideContent && !finalizeSideFirst}
				<div class="flex min-w-40 shrink-0 items-center">
					{@render sideContent()}
				</div>
			{/if}
		</div>
	</div>
</div>
