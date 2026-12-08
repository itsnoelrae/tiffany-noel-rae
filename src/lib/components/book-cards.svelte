<script lang="ts">
	import type { Book } from '#lib/components/books/book.ts';
	import type { ClassValue } from 'svelte/elements';
	import ButtonLink from './button-link.svelte';
	import ImageLink from './image-link.svelte';
	import Section from './section.svelte';

	interface Props {
		title: string;
		books: Book[];
		bottomColor: ClassValue; // from-color-value
		topColor: ClassValue; // to-color-value
	}
	const { title, books, bottomColor, topColor }: Props = $props();
</script>

<Section {title} extraClasses={`bg-linear-to-t ${bottomColor} ${topColor}`}>
	<div class="flex flex-col gap-4 md:flex-row md:gap-0 lg:gap-16">
		{#each books as book}
			<div
				class="flex w-64 flex-col items-center gap-2 rounded border-3 border-white p-4 text-white"
			>
				<ImageLink
					src={book.coverSrc}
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
