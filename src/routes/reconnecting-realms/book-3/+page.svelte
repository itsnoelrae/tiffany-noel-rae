<script lang="ts">
	import BookPage from '#lib/components/books/book-page.svelte';
	import { Tyrant } from '#lib/components/books/book.ts';
</script>

<svelte:head>
	<title>Book 3</title>
</svelte:head>

<BookPage book={Tyrant} />
