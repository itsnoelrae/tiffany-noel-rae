<script lang="ts">
	interface Props {
		text: string;
		variant: 'primary' | 'secondary' | 'tertiary';
	}
	const { text, variant }: Props = $props();
</script>

{#if variant == 'primary'}
	<h1 class="text-6xl">{text}</h1>
{:else if variant == 'secondary'}
	<h2 class="text-5xl">{text}</h2>
{:else if variant == 'tertiary'}
	<h3 class="text-4xl">{text}</h3>
{/if}
