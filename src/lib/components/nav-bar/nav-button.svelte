<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		text: string;
		href: string;
		dialog?: Snippet;
	}
	const { text, href, dialog }: Props = $props();

	let isHovered = $state(false);
</script>

<a
	{href}
	onmouseenter={() => (isHovered = true)}
	onmouseleave={() => (isHovered = false)}
	class="px-4 py-1 hover:bg-primary-700"
>
	{text}
	{#if isHovered && dialog}
		{@render dialog()}
	{/if}
</a>
