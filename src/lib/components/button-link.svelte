<script lang="ts">
	import Button from '#lib/prime/button.svelte';
	import type { ButtonType } from '#lib/utils/types.ts';
	import type { ClassValue, HTMLAnchorAttributes } from 'svelte/elements';

	interface Props extends HTMLAnchorAttributes {
		text: string;
		variant: ButtonType;
		extraClasses?: ClassValue;
	}
	const { text, variant, extraClasses, ...rest }: Props = $props();
</script>

<a {...rest} class={extraClasses}>
	<Button {variant} {text} />
</a>
