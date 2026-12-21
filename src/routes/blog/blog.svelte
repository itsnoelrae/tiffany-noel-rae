<script lang="ts">
	import Header from '#lib/prime/header.svelte';

	interface Props {
		data;
	}
	let { data } = $props();
</script>

<article>
	<Header text={data.meta.title} variant="primary" />
	<span>{data.meta.date}</span>
	<data.content />
</article>
