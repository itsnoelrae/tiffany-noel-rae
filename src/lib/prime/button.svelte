<script lang="ts">
	import type { ButtonType } from '#lib/utils/types.ts';
	import type { ClassValue, HTMLButtonAttributes } from 'svelte/elements';
	import Icon from './icon.svelte';

	interface Props extends HTMLButtonAttributes {
		variant: ButtonType;
		text: string;
		icon?: string;
		iconLeft?: boolean;
		disabled?: boolean;
		onClick?: () => void;
		extraClasses?: ClassValue;
	}
	const {
		variant,
		text,
		iconLeft = false,
		icon,
		disabled,
		onClick,
		extraClasses,
		...rest
	}: Props = $props();
</script>

<button
	onclick={onClick}
	class={[
		'flex justify-center gap-1 rounded',
		{ 'hover:cursor-pointer': !disabled },
		{ 'text-subtle hover:cursor-not-allowed': disabled },
		{
			'w-38 border border-white bg-purple-700 py-1.5 text-white shadow-md active:translate-y-0.5 active:shadow-none sm:w-44':
				variant == 'primary'
		},
		{
			'w-38 border border-purple-700 bg-white py-1.5 text-black shadow-md active:translate-y-0.5 active:shadow-none sm:w-44':
				variant == 'secondary'
		},
		{ underline: variant == 'ghost' },
		extraClasses
	]}
	{...rest}
>
	{#if icon && iconLeft}
		<Icon name={icon} size="sm" />
	{/if}
	{text}
	{#if icon && !iconLeft}
		<Icon name={icon} size="sm" />
	{/if}
</button>
