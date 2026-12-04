<script lang="ts">
	import type { HTMLInputAttributes } from 'svelte/elements';

	interface Props extends HTMLInputAttributes {}
	const { ...rest }: Props = $props();
</script>

<input {...rest} class="w-80 rounded border px-2 py-1" />
