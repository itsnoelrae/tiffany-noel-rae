<script lang="ts">
	import Header from '#lib/prime/header.svelte';
	import { getBooksInSeries, type Book } from '#lib/components/books/book.ts';
	import Divider from '#lib/components/divider.svelte';
	import ImageLink from '../image-link.svelte';
	import ButtonLink from '../button-link.svelte';
	import HeroSection from '../hero-section.svelte';
	import Section from '../section.svelte';

	interface Props {
		bgImg: string;
		book: Book;
	}
	const { bgImg, book }: Props = $props();

	const booksInSeries = $derived(getBooksInSeries(book.series?.name ?? ''));
	const nextBook = $derived(
		booksInSeries.find((bookInSeries) => {
			if (book.order != undefined) return bookInSeries.order == book?.order + 1;
		})
	);
</script>

<HeroSection {bgImg} isBgImgVideo={true} needsContentBg={true}>
	<Section inHero={true}>
		{#snippet sideContent()}
			<ImageLink
				src={book.coverSrc}
				alt="The Angel-Loving Prisoner Book Cover"
				href={book.href}
				size="lg"
				extraClasses="shrink-0"
			/>
		{/snippet}
		<div class="flex flex-col justify-around gap-2">
			<div class="flex flex-col gap-4">
				<div class="flex flex-col gap-1 sm:self-start">
					<span>{book.series?.name} • Book {book.order}</span>
					<Header variant="primary" text={book.title} />
					<span>{book.series?.hook}</span>
				</div>
				<Divider color="black" />
				<span>{book.hook}</span>
				<span class="text-base">{book.summary}</span>
			</div>
			<div class="flex gap-1 md:gap-4">
				<ButtonLink variant="primary" text="Explore the series" href={book.series?.href ?? ''} />
				<ButtonLink variant="secondary" text="Get book news" href="/" />
			</div>
			{#if book.series && nextBook}
				<ButtonLink variant="ghost" text={`Next: ${nextBook?.title}`} href={nextBook?.href} />
			{/if}
		</div>
	</Section>
</HeroSection>
