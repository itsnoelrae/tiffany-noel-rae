<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';

	interface Props extends HTMLAttributes<HTMLSpanElement> {
		children: Snippet;
	}
	const { children, ...rest }: Props = $props();
</script>

<span {...rest}>&emsp;{@render children()}</span>
