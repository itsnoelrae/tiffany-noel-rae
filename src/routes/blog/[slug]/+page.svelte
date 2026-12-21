<script lang="ts">
	import Header from '#lib/prime/header.svelte';

	let { data } = $props();
</script>

<div class="flex w-full flex-col items-center gap-4 bg-amber-50 py-10 sm:px-10 md:px-30 lg:px-60">
	<div class="flex flex-col items-center gap-1">
		<Header text={data.meta.title} variant="primary" />
		<span class="italic">{data.meta.date}</span>
	</div>
	<article class="prose max-w-none lg:prose-lg prose-p:my-3">
		<data.content />
	</article>
</div>
