<script lang="ts">
	import Header from '#lib/prime/header.svelte';
	import { getBooksInSeries, type Book } from '#lib/components/book.ts';
	import ButtonLink from '../../lib/components/button-link.svelte';
	import ImageLink from '../../lib/components/image-link.svelte';
	import Divider from '#lib/components/divider.svelte';

	interface Props {
		book: Book;
	}
	const { book }: Props = $props();

	const booksInSeries = $derived(getBooksInSeries(book.series?.name ?? ''));
	const nextBook = $derived(
		booksInSeries.find((bookInSeries) => {
			if (book.order != undefined) return bookInSeries.order == book?.order + 1;
		})
	);
</script>

<div class="flex gap-12">
	<ImageLink
		src="/images/angel-loving-prisoner-cover.png"
		alt="The Angel-Loving Prisoner Book Cover"
		href={book.href}
		size="large"
		extraClasses="shrink-0"
	/>
	<div class="flex flex-col justify-around">
		<div class="flex flex-col gap-6">
			<div class="flex flex-col gap-1 self-start">
				<span>{book.series?.name} • Book {book.order}</span>
				<Header variant="primary" text={book.title} />
				<span>{book.series?.hook}</span>
			</div>
			<Divider color="white" />
			<span>{book.hook}</span>
			<span>{book.summary}</span>
		</div>
		<div class="flex gap-4">
			<ButtonLink variant="primary" text="Explore the series" href={book.series?.href ?? ''} />
			<ButtonLink variant="secondary" text="Get book news" href="/" />
		</div>
		{#if book.series && nextBook}
			<ButtonLink variant="ghost" text={`Next: ${nextBook?.title}`} href={nextBook?.href} />
		{/if}
	</div>
</div>
