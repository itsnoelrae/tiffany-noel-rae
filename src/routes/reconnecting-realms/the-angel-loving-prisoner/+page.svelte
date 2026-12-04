<script lang="ts">
	import BookSummary from '#lib/components/book-summary.svelte';
	import HeroSection from '#lib/components/hero-section.svelte';
	import { Flower, Prisoner, Rider, Tyrant } from '#lib/components/book.ts';
	import BookCards from '#lib/components/book-cards.svelte';
</script>

<HeroSection>
	<BookSummary book={Prisoner} />
</HeroSection>

<BookCards title="Other Titles" books={[Flower, Rider, Tyrant]} />
