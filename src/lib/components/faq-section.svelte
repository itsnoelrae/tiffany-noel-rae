<script lang="ts">
	import Section from '#lib/components/section.svelte';
	import type { FAQ } from '#lib/utils/types.ts';

	interface Props {
		faqs: FAQ[];
	}
	const { faqs }: Props = $props();
</script>

<Section title="FAQ" id="qanda">
	{#each faqs as FAQ}
		<div class="flex flex-col gap-2">
			<span class="text-lg font-semibold">{FAQ.question}</span>
			<span>{FAQ.answer}</span>
		</div>
	{/each}
</Section>
