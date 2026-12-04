<script lang="ts">
	import BookSummary from '#lib/components/book-summary.svelte';
	import HeroSection from '#lib/components/hero-section.svelte';
	import { Book, Flower, getBooksInSeries, Prisoner, Rider, Tyrant } from '#lib/components/book.ts';
	import BookCards from '#lib/components/book-cards.svelte';
	import BookStatus from '#lib/components/book-status.svelte';

	interface Props {
		book: Book;
	}
	const { book }: Props = $props();

	const otherTitles = $derived(
		book.series
			? getBooksInSeries(book.series.name).filter((bookInSeries) => bookInSeries != book)
			: []
	);
</script>

<HeroSection>
	<BookSummary {book} />
</HeroSection>
<BookStatus {book} />
<BookCards title="Other Titles" books={otherTitles} />
