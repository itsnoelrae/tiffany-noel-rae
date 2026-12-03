<script lang="ts">
	import type { ButtonType } from '#lib/utils/types.ts';

	interface Props {
		variant: ButtonType;
		text: string;
		onClick?: () => void;
		extraClasses?: string;
	}
	const { variant, text, onClick, extraClasses }: Props = $props();
</script>

<button
	onclick={onClick}
	class={[
		'w-44 py-1.5 hover:cursor-pointer',
		{ 'border border-white bg-purple-700 text-white': variant == 'primary' },
		{ 'border border-white bg-white text-black': variant == 'secondary' },
		{ 'text-white': variant == 'ghost' },
		{ extraClasses }
	]}
>
	{text}
</button>
