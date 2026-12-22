<script lang="ts">
	import Header from '#lib/prime/header.svelte';
	import type { Blog } from './blog';

	interface Props {
		blog: Blog;
	}
	const { blog }: Props = $props();
</script>

<a href={`/blog/${blog.slug}`}>
	<div
		class="relative flex w-64 flex-col gap-2 overflow-hidden rounded-lg border-3 bg-white p-2 shadow-md hover:cursor-pointer active:shadow-none"
	>
		{#if blog.image}
			<img
				src={blog.image}
				alt={blog.imageAlt}
				class={'absolute inset-0 h-auto w-full object-cover object-center'}
			/>
			<div
				class="absolute inset-0 z-10 bg-linear-to-t from-white/80 via-white/40 to-transparent"
			></div>
		{/if}
		<div class="z-10 rounded p-1">
			<Header text={blog.title} variant="tertiary" />
			<span class="self-end">{blog.date}</span>
		</div>
	</div>
</a>
