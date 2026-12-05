<script lang="ts">
	import Image from '#lib/prime/image.svelte';
	import type { Size } from '#lib/utils/types.ts';

	interface Props {
		src?: string;
		alt: string;
		size?: Size;
		href?: string;
		extraClasses?: string;
	}
	const { src, alt, size = 'medium', href, extraClasses }: Props = $props();
</script>

<a {href} class={extraClasses}><Image {src} {alt} {size} /></a>
