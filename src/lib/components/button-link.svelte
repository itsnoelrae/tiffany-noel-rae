<script lang="ts">
	import Button from '#lib/prime/button.svelte';
	import type { ButtonType } from '#lib/utils/types.ts';
	import type { HTMLAnchorAttributes } from 'svelte/elements';

	interface Props extends HTMLAnchorAttributes {
		text: string;
		href: string;
		variant: ButtonType;
	}
	const { text, href, variant, ...rest }: Props = $props();
</script>

<a {href} {...rest}>
	<Button {variant} {text} />
</a>
