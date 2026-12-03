<script lang="ts">
	import BookSummary from '#lib/components/book-summary.svelte';
	import HeroSection from '#lib/components/hero-section.svelte';
	import { Prisoner } from '#lib/components/book.ts';
</script>

<HeroSection>
	<BookSummary book={Prisoner} />
</HeroSection>
