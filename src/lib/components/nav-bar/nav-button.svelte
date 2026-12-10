<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';

	interface Props {
		text: string;
		href: string;
		dialog?: Snippet;
		extraClasses?: ClassValue;
	}
	const { text, href, dialog, extraClasses }: Props = $props();

	let isHovered = $state(false);
</script>

<a
	{href}
	onmouseenter={() => (isHovered = true)}
	onmouseleave={() => (isHovered = false)}
	class={['flex justify-center px-2 py-1 hover:bg-primary-700 lg:px-4', extraClasses]}
>
	{text}
	{#if isHovered && dialog}
		{@render dialog()}
	{/if}
</a>
