<script lang="ts">
	import Button from '#lib/prime/button.svelte';
	import type { ButtonType } from '#lib/utils/types.ts';

	interface Props {
		text: string;
		link: string;
		variant: ButtonType;
	}
	const { text, link, variant }: Props = $props();
</script>

<a href={link}>
	<Button {variant} {text} />
</a>
