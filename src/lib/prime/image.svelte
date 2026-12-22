<script lang="ts">
	import type { Size } from '#lib/utils/types.ts';

	interface Props {
		src?: string;
		alt: string;
		size?: Size;
		horizontal?: boolean;
	}
	const { src, alt, size = 'md', horizontal = false }: Props = $props();
</script>

<img
	{src}
	{alt}
	class={[
		'flex object-cover',
		size === 'sm' && 'h-30',
		size === 'md' && 'h-60',
		size === 'lg' && 'h-96',
		horizontal ? 'aspect-3/2' : 'aspect-2/3'
	]}
/>
