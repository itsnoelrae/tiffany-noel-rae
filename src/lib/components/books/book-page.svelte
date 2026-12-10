<script lang="ts">
	import { Book, getBooksInSeries } from '#lib/components/books/book.ts';
	import BookCards from '#lib/components/book-cards.svelte';
	import { StatusProps } from '#lib/utils/status.ts';
	import Header from '#lib/prime/header.svelte';
	import BookHero from './book-hero.svelte';
	import type { Snippet } from 'svelte';
	import Section from '../section.svelte';
	import Banner from '#lib/prime/banner.svelte';
	import ButtonLink from '../button-link.svelte';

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
			? getBooksInSeries(book.series.name).filter(
					(bookInSeries) => bookInSeries.title != book.title
				)
			: []
	);

	const statusProps = $derived(StatusProps[book.status]);
</script>

<BookHero bgImg={heroBg} {book} />
{#if book.title == 'The Angel-Loving Prisoner'}
	<Banner color="bg-green-400" textColor="text-green-900">
		<ButtonLink variant="ghost" text="Get a sneak peek!" href="/#newsletter" />
	</Banner>
{/if}
<Banner color={statusProps.bgColor} textColor={statusProps.textColor}>
	<span>Status: {book.status} - {statusProps.text}</span>
</Banner>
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
