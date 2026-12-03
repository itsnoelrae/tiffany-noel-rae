<script lang="ts">
	import { normalizeBookTitle } from '#lib/utils/utils.ts';
	import ButtonLink from './button-link.svelte';
	import ImageLink from './image-link.svelte';

	interface Props {
		books: string[];
	}
	const { books }: Props = $props();
</script>

<div class="flex gap-16">
	{#each books as book}
		{@const normalizedTitle = normalizeBookTitle(book)}
		<div class="flex flex-col items-center gap-2 border border-white p-2">
			<ImageLink
				src={`/images/${normalizedTitle}-cover.png`}
				alt={`${book} Cover`}
				href={`/reconnecting-realms/${normalizedTitle}`}
			/>
			<span>{book}</span>
			<ButtonLink variant="ghost" link="/" text="Read more" />
		</div>
	{/each}
</div>
