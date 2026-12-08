<script lang="ts">
	import type { HTMLTextareaAttributes } from 'svelte/elements';

	interface Props extends HTMLTextareaAttributes {}
	const { ...rest }: Props = $props();
</script>

<textarea {...rest} class="h-30 max-w-125 rounded border bg-white px-2 py-1"></textarea>
