<script lang="ts">
	import { Book, getBooksInSeries } from '#lib/components/books/book.ts';
	import BookCards from '#lib/components/book-cards.svelte';
	import { StatusProps } from '#lib/utils/status.ts';
	import Header from '#lib/prime/header.svelte';
	import BookHero from './book-hero.svelte';
	import type { Snippet } from 'svelte';
	import Section from '../section.svelte';

	interface Props {
		book: Book;
		heroBg?: string;
		conceptArt?: string;
		conceptArtAlt?: string;
		blurb?: Snippet;
	}
	const { book, heroBg = '', conceptArt, conceptArtAlt, blurb }: Props = $props();

	const otherTitles = $derived(
		book.series
			? getBooksInSeries(book.series.name).filter((bookInSeries) => bookInSeries != book)
			: []
	);

	const statusProps = $derived(StatusProps[book.status]);
</script>

<BookHero bgImg={heroBg} {book} />
<div class={`flex justify-center py-2 ${statusProps.bgColor} ${statusProps.textColor}`}>
	<span>Status: {book.status} - {statusProps.text}</span>
</div>
{#if blurb}
	{@render blurb()}
{/if}
{#if conceptArt}
	<Section
		bgImg={conceptArt}
		bgAlt={conceptArtAlt}
		extraClasses="h-120 flex items-center justify-center"
		scrollableArt={true}
	>
		<Header text="Concept Art" variant="secondary" extraClasses="text-shadow-lg/70 text-white" />
	</Section>
{/if}
<BookCards
	title="Other Titles"
	books={otherTitles}
	bottomColor={book.bottomColor}
	topColor={book.topColor}
/>
