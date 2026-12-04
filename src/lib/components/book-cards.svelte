<script lang="ts">
	import type { Book } from '#lib/components/book.ts';
	import ButtonLink from './button-link.svelte';
	import ImageLink from './image-link.svelte';
	import Section from './section.svelte';

	interface Props {
		title: string;
		books: Book[];
	}
	const { title, books }: Props = $props();
</script>

<Section {title}>
	<div class="flex gap-16">
		{#each books as book}
			<div class="flex flex-col items-center gap-2 border border-white p-2">
				<ImageLink
					src={`/images/${book.normalized}-cover.png`}
					alt={`${book.title} Cover`}
					href={`/reconnecting-realms/${book.normalized}`}
				/>
				<span>{book.title}</span>
				<span>Book {book.order}</span>
				<ButtonLink
					variant="ghost"
					href={`/reconnecting-realms/${book.normalized}`}
					text="Read more"
				/>
			</div>
		{/each}
	</div>
</Section>
