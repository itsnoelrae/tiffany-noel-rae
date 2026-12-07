<script lang="ts">
	import type { Snippet } from 'svelte';
	import Header from '#lib/prime/header.svelte';

	interface Props {
		title: string;
		children: Snippet;
		isFirst?: boolean;
	}
	const { title, children, isFirst = false }: Props = $props();
</script>

<div class="flex flex-col gap-4">
	<Header variant={isFirst ? 'primary' : 'tertiary'} text={title.toUpperCase()} />
	{@render children()}
</div>
