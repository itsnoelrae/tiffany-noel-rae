<script lang="ts">
	import auroraTimelapse from '#lib/assets/prisoner/aurora_timelapse.mp4';
	import { Prisoner } from '#lib/components/book.ts';
	import BookPage from '../book-page.svelte';
</script>

<BookPage book={Prisoner} bgImg={auroraTimelapse} />
