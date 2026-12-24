<script lang="ts">
	import ContentPage from '#lib/components/content/content-page.svelte';

	let { data } = $props();
</script>

<ContentPage backLink="/newsletter-content" {data} backText="Go back to Newsletter Content" />
