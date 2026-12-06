<script lang="ts">
	import auroraTimelapse from '#lib/assets/prisoner/aurora_timelapse.mp4';
	import conceptArt from '#lib/assets/prisoner/government_buillding.png';
	import BookPage from '#lib/components/books/book-page.svelte';
	import { Prisoner } from '#lib/components/books/book.ts';
</script>

<BookPage
	book={Prisoner}
	bgImg={auroraTimelapse}
	art={conceptArt}
	artAlt="an light blue icy interior with two blue pillars leading to a courtyard with a fountain with a fox sculpture in front of giant blue doors adorned with pink crystals"
/>
