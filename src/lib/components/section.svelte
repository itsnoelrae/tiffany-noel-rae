<script lang="ts">
	import Header from '#lib/prime/header.svelte';
	import type { Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';

	interface Props {
		id?: string;
		title?: string;
		children: Snippet;
		needsContentBg?: boolean;
		contentBgClasses?: string;
		inHero?: boolean;
		sideContent?: Snippet;
		sideFirst?: boolean;
		bgImg?: string;
		bgClasses?: string;
		extraClasses?: ClassValue;
	}
	const {
		id,
		title,
		children,
		needsContentBg,
		contentBgClasses,
		inHero = false,
		sideContent,
		sideFirst = false,
		bgImg,
		bgClasses,
		extraClasses
	}: Props = $props();
</script>

<div {id} class={['relative overflow-hidden', { 'px-60 py-20': !inHero }, extraClasses]}>
	{#if bgImg}
		<img
			src={bgImg}
			alt=""
			class={['absolute inset-0 -z-10 h-full w-full object-cover', bgClasses]}
		/>
	{/if}
	<div
		class={[
			'flex flex-col items-center gap-4',
			{ 'rounded bg-white/85 p-4': needsContentBg },
			contentBgClasses
		]}
	>
		{#if title}
			<Header text={title} variant="secondary" />
		{/if}
		<div class={['flex gap-4']}>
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
</div>
