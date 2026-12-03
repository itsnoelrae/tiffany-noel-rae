<script lang="ts">
	import Image from '#lib/prime/image.svelte';
	import type { Size } from '#lib/utils/types.ts';

	interface Props {
		src: string;
		alt: string;
		size?: Size;
		href?: string;
	}
	const { src, alt, size = 'medium', href }: Props = $props();
</script>

<a {href}><Image {src} {alt} {size} /></a>
