<script lang="ts">
	import AuroraTimelapse from '#lib/assets/prisoner/aurora_timelapse.mp4';
	import SnowyMountains from '#lib/assets/prisoner/snowy_mountains.jpg';
	import ConceptArt from '#lib/assets/prisoner/government_buillding.png';
	import BookPage from '#lib/components/books/book-page.svelte';
	import { Prisoner } from '#lib/components/books/book.ts';
	import Section from '#lib/components/section.svelte';
	import Paragraph from '#lib/prime/paragraph.svelte';
	import Banner from '#lib/prime/banner.svelte';
	import ButtonLink from '#lib/components/button-link.svelte';
</script>

<svelte:head>
	<title>Angel-Loving Prisoner</title>
</svelte:head>

<Banner color="bg-green-400" textColor="text-green-900">
	<ButtonLink variant="ghost" text="Get a sneak peek!" href="/#newsletter" />
</Banner>
<BookPage
	book={Prisoner}
	heroBg={AuroraTimelapse}
	conceptArt={ConceptArt}
	conceptArtAlt="a light blue icy interior with two blue pillars leading to a courtyard with a fountain of a fox sculpture in front of giant blue doors adorned with pink crystals"
>
	{#snippet blurb()}
		<Section bgImg={SnowyMountains} title="Blurb">
			<Paragraph>
				It's been three millenia since the Betrayal, when the realms stopped communicating with each
				other. Fyrzen, a young elf, is chosen to be a diplomatic apprentice. Her first mission is to
				Glacium, the realm of the gods, as part of an effort to reopen interrealm relationships. The
				gods have been facing a mysterious disease and are looking for aid for their sick elderly.
				Unfortunately, the elves will also face opposition from gods who notoriously despise other
				creatures.
			</Paragraph>
			<Paragraph>
				On Earth, after losing her software engineering job, Sarah goes on a photography trip to
				Norway. There, she accidentally activates the portal to Glacium and runs into Fyrzen.
				Angels, who apparently now call themselves humans, shouldn't remember what elves and gods
				are, much less have any magical energy to use a portal. Trying to figure out what the next
				steps are, Fyrzen is forced to bring Sarah along. This starts Sarah's and Fyrzen's adventure
				where they explore a realm they've never been to before while simultaneously trying to
				figure out what to do about sneaking an angel into Glacium.
			</Paragraph>
			<Paragraph>
				In the midst of all of this, they learn of a prisoner who has been visiting the angels for
				centuries. Sarah shocks everyone, including herself, when she knows who this prisoner is.
			</Paragraph>
		</Section>
	{/snippet}
</BookPage>
