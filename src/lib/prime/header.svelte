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
	<h1 class={['text-center text-5xl', extraClasses]}>{text}</h1>
{:else if variant == 'secondary'}
	<h2 class={['text-center text-4xl', extraClasses]}>{text}</h2>
{:else if variant == 'tertiary'}
	<h3 class={['text-center text-2xl', extraClasses]}>{text}</h3>
{/if}
