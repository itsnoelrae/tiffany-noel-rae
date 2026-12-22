<script lang="ts">
	import Header from '#lib/prime/header.svelte';
	import Icon from '#lib/prime/icon.svelte';
	import Link from '#lib/prime/link.svelte';

	let { data } = $props();
</script>

<div class="flex w-full flex-col items-center gap-16 bg-amber-50 py-20 sm:px-10 md:px-30 lg:px-60">
	<div class="flex flex-col items-center gap-1">
		<Header text={data.meta.title} variant="primary" />
		<span class="italic">{data.meta.date}</span>
	</div>
	<article class="prose max-w-none lg:prose-lg prose-p:my-3">
		<data.content />
	</article>
	<div class="flex gap-10">
		<Icon name="back-arrow" />
		<Link text="Go back to Blog" href="/blog" />
		<Icon name="next-arrow" />
	</div>
</div>
