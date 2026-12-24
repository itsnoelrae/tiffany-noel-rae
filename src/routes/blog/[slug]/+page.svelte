<script lang="ts">
	import { page } from '$app/state';
	import ButtonLink from '#lib/components/button-link.svelte';
	import { toast } from '#lib/components/toast/toast.svelte.js';
	import Header from '#lib/prime/header.svelte';
	import IconButton from '#lib/prime/icon-button.svelte';
	import Link from '#lib/prime/link.svelte';
	import ContentPage from '#lib/components/content/content-page.svelte';

	let { data } = $props();

	const blogLink = (slug?: string) => `/blog/${slug}`;

	const shareLink = () => {
		navigator.clipboard.writeText(page.url.href);
		toast('Copied link to clipboard');
	};
</script>

<ContentPage content={data} />
