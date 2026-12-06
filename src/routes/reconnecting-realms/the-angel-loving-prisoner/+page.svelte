<script lang="ts">
	import auroraTimelapse from '#lib/assets/prisoner/aurora_timelapse.mp4';
	import conceptArt from '#lib/assets/prisoner/government_buillding.png';
	import { Prisoner } from '#lib/components/book.ts';
	import BookPage from '../book-page.svelte';
</script>

<BookPage
	book={Prisoner}
	bgImg={auroraTimelapse}
	art={conceptArt}
	artAlt="an light blue icy interior with two blue pillars leading to a courtyard with a fountain with a fox sculpture in front of giant blue doors adorned with pink crystals"
/>
