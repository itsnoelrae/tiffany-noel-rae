<script lang="ts">
	import Section from '#lib/components/section.svelte';
	import type { Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';

	interface Props {
		bgImg: string;
		extraClasses?: ClassValue;
		needsContentBg?: boolean;
		children: Snippet;
	}
	const { bgImg, extraClasses, needsContentBg, children }: Props = $props();
</script>

<Section title="FAQ" id="qanda" {bgImg} {extraClasses} {needsContentBg}>
	<div class="flex flex-col gap-8">
		{@render children()}
	</div>
</Section>
