<script lang="ts">
	import type { Size } from '#lib/utils/types.ts';

	interface Props {
		src?: string;
		alt: string;
		size?: Size;
	}
	const { src, alt, size = 'md' }: Props = $props();
</script>

<img
	{src}
	{alt}
	class={[
		'flex object-cover',
		{ 'h-33 w-22': size == 'sm' },
		{ 'h-60 w-40': size === 'md' },
		{ 'h-96 w-64': size === 'lg' }
	]}
/>
