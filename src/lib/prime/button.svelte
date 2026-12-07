<script lang="ts">
	import type { ButtonType } from '#lib/utils/types.ts';
	import type { ClassValue, HTMLButtonAttributes } from 'svelte/elements';

	interface Props extends HTMLButtonAttributes {
		variant: ButtonType;
		text: string;
		onClick?: () => void;
		extraClasses?: ClassValue;
	}
	const { variant, text, onClick, extraClasses, ...rest }: Props = $props();
</script>

<button
	onclick={onClick}
	class={[
		'rounded hover:cursor-pointer',
		{
			'w-44 border border-white bg-purple-700 py-1.5 text-white shadow-md active:translate-y-0.5 active:shadow-none':
				variant == 'primary'
		},
		{
			'w-44 border border-purple-700 bg-white py-1.5 text-black shadow-md active:translate-y-0.5 active:shadow-none':
				variant == 'secondary'
		},
		{ underline: variant == 'ghost' },
		extraClasses
	]}
	{...rest}
>
	{text}
</button>
