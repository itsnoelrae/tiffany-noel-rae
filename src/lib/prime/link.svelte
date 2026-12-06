<script lang="ts">
	import type { HTMLAnchorAttributes } from 'svelte/elements';

	interface Props extends HTMLAnchorAttributes {
		text: string;
	}
	const { text, ...rest }: Props = $props();
</script>

<a class="underline" {...rest}>{text}</a>
