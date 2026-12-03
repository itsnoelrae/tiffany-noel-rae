<script lang="ts">
	import type { Book } from '#lib/utils/book.ts';
	import ButtonLink from './button-link.svelte';
	import ImageLink from './image-link.svelte';
	import Section from './section.svelte';

	interface Props {
		book: Book;
	}
	const { book }: Props = $props();
</script>

<Section sideFirst={true} extraClasses="!py-0 !px-10">
	{#snippet sideContent()}
		<ImageLink
			src="/images/angel-loving-prisoner-cover.png"
			alt="The Angel-Loving Prisoner Book Cover"
			href={book.href}
		/>
	{/snippet}
	<div class="flex flex-col gap-6">
		<div class="flex flex-col gap-1 self-start">
			<span class="text-left">{book.title}</span>
			<span class="text-left">Book {book.order} of the {book.series} series</span>
		</div>
		<span>{book.summary}</span>
		<div class="flex gap-4">
			<ButtonLink variant="primary" text="Read more" href={book.href} />
			<ButtonLink variant="secondary" text="Get book news" href="/" />
		</div>
	</div>
</Section>
