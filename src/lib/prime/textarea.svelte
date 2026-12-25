<script lang="ts">
	import type { Size } from '#lib/utils/types.ts';
	import type { HTMLTextareaAttributes } from 'svelte/elements';

	interface Props extends HTMLTextareaAttributes {
		size?: Size;
	}
	const { size = 'sm', ...rest }: Props = $props();
</script>

<textarea
	{...rest}
	class={[
		'rounded border bg-white px-2 py-1',
		{ 'h-30 w-80': size == 'sm' },
		{ 'h-40 w-80 sm:w-120': size == 'md' }
	]}></textarea>
