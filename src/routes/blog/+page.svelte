<script lang="ts">
	import ContentCard from '#lib/components/content/content-card.svelte';
	import Header from '#lib/prime/header.svelte';

	let { data } = $props();
</script>

<svelte:head>
	<title>Blog</title>
</svelte:head>

<div class="flex flex-1 flex-col flex-wrap items-center gap-16 bg-amber-50 px-5 py-20 sm:px-20">
	<Header variant="primary" text="Noel's Blog" />
	<div class="flex flex-wrap gap-4">
		{#each data.blogs as blog}
			<ContentCard slug={blog.slug} image={blog.image} title={blog.title} description={blog.date} />
		{/each}
	</div>
</div>
