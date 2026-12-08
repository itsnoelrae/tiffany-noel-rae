<script lang="ts">
	import './layout.css';
	import favicon from '#lib/assets/favicon.png';
	import type { LayoutProps } from './$types';
	import NavBar from '#lib/components/nav-bar/nav-bar.svelte';
	import Footer from '#lib/components/footer/footer.svelte';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<div class="w-full text-text-default">
	<NavBar />
	{@render children()}
	<Footer />
</div>
