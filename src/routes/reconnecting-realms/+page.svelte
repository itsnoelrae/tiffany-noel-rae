<script lang="ts">
	import BookCard from '#lib/components/book-card.svelte';
	import BookSummary from '#lib/components/book-summary.svelte';
	import HeroSection from '#lib/components/hero-section.svelte';
	import Section from '#lib/components/section.svelte';
	import { Flower, Prisoner, Rider, Tyrant } from '#lib/utils/book.ts';
</script>

<HeroSection>
	<span class="text-4xl">RECONNECTING REALMS</span>
	<span>
		The humans we know today used to be angels who worked with creatures from the other four realms.
		However, after The Betrayal, we lost not only our powers, but our memories as well.
	</span>
	<span>Join Sarah and Fyrzen as they try and reconnect the world that once was.</span>
	<BookSummary book={Prisoner} />
</HeroSection>
<Section title="Upcoming Titles">
	<BookCard books={[Flower, Rider, Tyrant]} />
</Section>
