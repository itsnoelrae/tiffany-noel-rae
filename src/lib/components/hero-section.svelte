<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';

	interface Props {
		bgImg?: string;
		needsContentBg?: boolean;
		isBgImgVideo?: boolean;
		bgClasses?: string;
		children: Snippet;
		extraClasses?: ClassValue;
	}
	const {
		bgImg,
		needsContentBg = false,
		isBgImgVideo = false,
		bgClasses,
		children,
		extraClasses
	}: Props = $props();
</script>

<div
	class={[
		'relative flex min-h-160 items-center justify-center overflow-hidden px-4 py-10',
		extraClasses
	]}
>
	{#if bgImg && isBgImgVideo}
		<video
			src={bgImg}
			aria-hidden="true"
			class={['absolute -z-10 h-full w-full object-cover', bgClasses]}
			autoplay
			muted
			loop
			playsinline
		></video>
	{:else if bgImg}
		<img src={bgImg} alt="" class={['absolute -z-10 h-full w-full object-cover', bgClasses]} />
	{/if}
	<div
		class={[
			'flex max-w-225 flex-col items-center gap-4 sm:gap-12',
			{ 'rounded bg-white/85 px-4 py-6': needsContentBg }
		]}
	>
		{@render children()}
	</div>
</div>
