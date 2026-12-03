<script lang="ts">
	import BookSummary from '#lib/components/book-summary.svelte';
	import HeroSection from '#lib/components/hero-section.svelte';
	import { Flower, Prisoner, Rider, Tyrant } from '#lib/components/book.ts';
	import Section from '#lib/components/section.svelte';
	import BookCards from '#lib/components/book-cards.svelte';
</script>

<HeroSection>
	<BookSummary book={Flower} />
</HeroSection>
<Section title="Other Titles">
	<BookCards books={[Prisoner, Rider, Tyrant]} />
</Section>
