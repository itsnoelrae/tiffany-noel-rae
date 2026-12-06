<script lang="ts">
	import skylineDrawing from '#lib/assets/city_skyline_drawing.png';
	import aurora from '#lib/assets/prisoner/aurora.jpg';
	import BookCards from '#lib/components/book-cards.svelte';
	import ButtonLink from '#lib/components/button-link.svelte';
	import HeroSection from '#lib/components/hero-section.svelte';
	import ImageLink from '#lib/components/image-link.svelte';
	import Section from '#lib/components/section.svelte';
	import { Flower, Prisoner, Rider, Tyrant } from '#lib/components/book.ts';
	import { ReconnectingRealms } from '#lib/components/series.ts';
	import FaqSection from '#lib/components/faq-section.svelte';
	import Header from '#lib/prime/header.svelte';
	import Image from '#lib/prime/image.svelte';
</script>

<HeroSection bgImg={aurora} extraClasses="text-white">
	<div class="flex flex-col gap-4">
		<Header variant="primary" text={ReconnectingRealms.name.toUpperCase()} />
		<span>{ReconnectingRealms.hook}</span>
		<span>
			Navigating complicated politics and high stakes to showcase a gripping journey that ties
			together nostalgic wonder and adventurous exploration.
		</span>
	</div>
	<Section sideFirst={true} inHero={true}>
		{#snippet sideContent()}
			<ImageLink
				src={Prisoner.coverSrc}
				alt="The Angel-Loving Prisoner Book Cover"
				href={Prisoner.href}
			/>
		{/snippet}
		<div class="flex flex-col gap-6">
			<div class="flex flex-col gap-1">
				<Header variant="secondary" text={Prisoner.title} />
				<span>Book {Prisoner.order} of the {Prisoner.series?.name} series</span>
			</div>
			<span>{Prisoner.hook}</span>
		</div>
		<div class="flex gap-4">
			<ButtonLink variant="primary" text="Read more" href={Prisoner.href} />
			<ButtonLink variant="secondary" text="Get book news" href="/#newsletter" />
		</div>
	</Section>
</HeroSection>
<Section title="Lore" bgImg={skylineDrawing} needsContentBg={true} extraClasses="min-h-125">
	<span>
		In the distant past, angels worked with creatures of all kinds. Living in the only realm that
		had portals to all the others, angels were the creatures of communication and transportation.
		When the angels realized how much power and control they had, they betrayed everyone else by
		skimming off of trades and seeding distrust.
	</span>
	<span>
		War erupted, causing many lives to be lost before the angels were finally caught. As punishment,
		they lost not only their powers, but their memories as well.
	</span>
	<span> 3000 years later, the angels live on Earth, calling themselves humans.</span>
</Section>
<BookCards
	title="Upcoming Titles"
	books={[Flower, Rider, Tyrant]}
	bottomColor="from-black"
	topColor="to-green-200"
/>
<FaqSection
	faqs={[
		{
			question: 'When is the first book coming out?',
			answer:
				"Good question. The goal is for presales to be up through Kickstarter before June 2026. Sign up for the newsletter to be the first to know when it's coming out for presale!"
		},
		{
			question: 'Has writing for the following books started?',
			answer:
				'Noel signed up for Novel November 2026, where she finished the first draft of the second book in the series. Books 3 and 4 have rough summaries written up.'
		},
		{
			question: 'How many books will there be in Reconnecting Realms?',
			answer:
				'Reconnecting Realms will have four books in the main series. Depending on popularity, there might be a prequel that actually talks about The Betrayal in detail.'
		}
	]}
/>
