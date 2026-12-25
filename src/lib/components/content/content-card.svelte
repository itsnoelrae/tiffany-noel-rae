<script lang="ts">
	import Header from '#lib/prime/header.svelte';

	interface Props {
		backLink: string;
		data: any;
		useDescription?: boolean;
	}
	const { backLink, data, useDescription = false }: Props = $props();
</script>

<a href={`${backLink}/${data.slug}`}>
	<div
		class="relative flex w-64 flex-col gap-2 overflow-hidden rounded-lg border-3 bg-white p-3 shadow-md hover:cursor-pointer active:shadow-none"
	>
		{#if data.image}
			<img
				src={data.image}
				alt=""
				class={'absolute inset-0 h-auto w-full object-cover object-center'}
			/>
			<div
				class="absolute inset-0 z-10 bg-linear-to-t from-white/80 via-white/40 to-transparent"
			></div>
		{/if}
		<div class="z-10">
			<Header text={data.title} variant="tertiary" />
			<span class="self-end">{useDescription ? data.description : data.date}</span>
		</div>
	</div>
</a>
