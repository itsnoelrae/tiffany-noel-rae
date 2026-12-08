<script lang="ts">
	import BookPage from '#lib/components/books/book-page.svelte';
	import { Flower } from '#lib/components/books/book.ts';
</script>

<svelte:head>
	<title>Book 2</title>
</svelte:head>

<BookPage book={Flower} />
