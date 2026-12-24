<script lang="ts">
	import './layout.css';
	import favicon from '#lib/assets/favicon.png';
	import type { LayoutProps } from './$types';
	import NavBar from '#lib/components/nav-bar/nav-bar.svelte';
	import Footer from '#lib/components/footer/footer.svelte';
	import Toast from '#lib/components/toast/toast.svelte';
	import { dev } from '$app/env';
	import { inject } from '@vercel/analytics';

	inject({ mode: dev ? 'development' : 'production' });

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<div class="flex min-h-screen w-full flex-col text-text-default">
	<NavBar />
	<div class="relative flex flex-1 flex-col">
		{@render children()}
	</div>
	<Footer />
</div>

<Toast />
