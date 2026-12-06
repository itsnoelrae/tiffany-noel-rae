<script lang="ts">
	import HeroSection from '#lib/components/hero-section.svelte';
	import { Book, getBooksInSeries } from '#lib/components/book.ts';
	import BookCards from '#lib/components/book-cards.svelte';
	import { StatusProps } from '#lib/utils/status.ts';
	import BookSummary from './book-summary.svelte';

	interface Props {
		book: Book;
		bgImg?: string;
	}
	const { book, bgImg }: Props = $props();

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
<BookCards
	title="Other Titles"
	books={otherTitles}
	bottomColor={book.bottomColor}
	topColor={book.topColor}
/>
