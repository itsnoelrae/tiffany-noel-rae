<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		title: string;
		children: Snippet;
	}
	const { title, children }: Props = $props();
</script>

<div>
	<h2>{title}</h2>
	{@render children()}
</div>
