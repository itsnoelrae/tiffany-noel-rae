<script lang="ts">
	import Button from '#lib/prime/button.svelte';
	import type { ButtonType } from '#lib/utils/types.ts';

	interface Props {
		text: string;
		href: string;
		variant: ButtonType;
	}
	const { text, href, variant }: Props = $props();
</script>

<a {href}>
	<Button {variant} {text} />
</a>
