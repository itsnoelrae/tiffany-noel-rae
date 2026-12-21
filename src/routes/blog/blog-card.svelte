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
		class="flex w-64 flex-col gap-2 rounded-lg border-3 bg-white p-3 shadow-md hover:cursor-pointer active:shadow-none"
	>
		<Header text={blog.title} variant="tertiary" />
		<span class="self-end">{blog.date}</span>
	</div>
</a>
