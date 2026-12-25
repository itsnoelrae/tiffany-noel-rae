<script lang="ts">
	import ContentPage from '#lib/components/content/content-page.svelte';
	import type { PageProps } from './$types';
	import FeedbackForm from './feedback-form.svelte';

	let { data, form }: PageProps = $props();
</script>

<ContentPage
	backLink="/newsletter-content"
	{data}
	backText="Go back to Newsletter Content"
	draft={true}
/>
<FeedbackForm {form} sectionName={`${data.meta.title} - ${data.meta.description}`} />
