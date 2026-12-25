<script lang="ts">
	import type { Snippet } from 'svelte';
	import Header from './header.svelte';

	interface Props {
		isOpen: boolean;
		title: string;
		content?: Snippet;
		cta?: Snippet;
	}
	const { isOpen, title, content, cta }: Props = $props();
</script>

<div
	class={[
		'absolute z-999 flex max-w-200 flex-col items-center gap-8 rounded-xl border bg-white p-10 shadow-md',
		{ hidden: !isOpen }
	]}
>
	<Header variant="secondary" text={title} />
	{#if content}
		{@render content()}
	{/if}
	{#if cta}
		<div class="flex gap-2">
			{@render cta()}
		</div>
	{/if}
</div>
