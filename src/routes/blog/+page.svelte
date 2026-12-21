<script lang="ts">
	import Header from '#lib/prime/header.svelte';
	import BlogCard from './blog-card.svelte';

	let { data } = $props();
</script>

<svelte:head>
	<title>Blog</title>
</svelte:head>

<div class="flex flex-1 flex-col gap-16 bg-amber-50 p-20">
	<Header variant="primary" text="Noel's Blog" />
	<div class="flex flex-wrap gap-4">
		{#each data.blogs as blog}
			<BlogCard {blog} />
		{/each}
	</div>
</div>
