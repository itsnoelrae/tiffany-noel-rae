<script lang="ts">
	import Header from '#lib/prime/header.svelte';

	let { data } = $props();
</script>

<article class="flex flex-col gap-3 bg-white p-10">
	<Header text={data.meta.title} variant="primary" />
	<span>{data.meta.date}</span>
	<data.content />
</article>
