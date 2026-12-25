<script lang="ts">
	import ContentPage from '#lib/components/content/content-page.svelte';

	let { data } = $props();
</script>

<ContentPage {data} backLink="/blog" backText="Go back to Blog" shareable={true} />
