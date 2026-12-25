<script lang="ts">
	import Button from '#lib/prime/button.svelte';
	import type { ButtonType } from '#lib/utils/types.ts';
	import type { ClassValue, HTMLAnchorAttributes } from 'svelte/elements';

	interface Props extends HTMLAnchorAttributes {
		text: string;
		variant: ButtonType;
		icon?: string;
		iconLeft?: boolean;
		disabled?: boolean;
		extraClasses?: ClassValue;
	}
	const {
		text,
		variant,
		icon,
		iconLeft = false,
		disabled = false,
		extraClasses,
		...rest
	}: Props = $props();
</script>

{#if disabled}
	<Button {variant} {text} {icon} {disabled} {iconLeft} {extraClasses} />
{:else}
	<a {...rest} class={extraClasses}>
		<Button {variant} {text} {icon} {iconLeft} />
	</a>
{/if}
