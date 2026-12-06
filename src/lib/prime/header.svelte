<script lang="ts">
	import type { ClassValue } from 'svelte/elements';

	interface Props {
		text: string;
		variant: 'primary' | 'secondary' | 'tertiary';
		extraClasses?: ClassValue;
	}
	const { text, variant, extraClasses }: Props = $props();
</script>

{#if variant == 'primary'}
	<h1 class={['text-4xl', extraClasses]}>{text}</h1>
{:else if variant == 'secondary'}
	<h2 class={['text-3xl', extraClasses]}>{text}</h2>
{:else if variant == 'tertiary'}
	<h3 class={['text-xl', extraClasses]}>{text}</h3>
{/if}
