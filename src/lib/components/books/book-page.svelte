<script lang="ts">
	import HeroSection from '#lib/components/hero-section.svelte';
	import { Book, getBooksInSeries } from '#lib/components/books/book.ts';
	import BookCards from '#lib/components/book-cards.svelte';
	import { StatusProps } from '#lib/utils/status.ts';
	import Header from '#lib/prime/header.svelte';
	import BookSummary from './book-summary.svelte';

	interface Props {
		book: Book;
		bgImg?: string;
		art?: string;
		artAlt?: string;
	}
	const { book, bgImg, art, artAlt }: Props = $props();

	const otherTitles = $derived(
		book.series
			? getBooksInSeries(book.series.name).filter((bookInSeries) => bookInSeries != book)
			: []
	);

	const statusProps = $derived(StatusProps[book.status]);
</script>

<HeroSection {bgImg} isBgImgVideo={true} needsContentBg={true}>
	<BookSummary {book} />
</HeroSection>
<div class={`flex justify-center py-2 ${statusProps.bgColor} ${statusProps.textColor}`}>
	<span>Status: {book.status} - {statusProps.text}</span>
</div>
{#if art}
	<div class="relative flex h-120 items-center justify-center text-white">
		<img src={art} alt={artAlt} class="fixed inset-0 -z-20 h-full w-full object-cover" />
		<Header text="Concept Art" variant="secondary" extraClasses="text-shadow-lg/70" />
	</div>
{/if}
<BookCards
	title="Other Titles"
	books={otherTitles}
	bottomColor={book.bottomColor}
	topColor={book.topColor}
/>
