<script lang="ts">
	import ButtonLink from '#lib/components/button-link.svelte';
	import FaqSection from '#lib/components/faq-section.svelte';
	import HeroSection from '#lib/components/hero-section.svelte';
	import Section from '#lib/components/section.svelte';
	import Header from '#lib/prime/header.svelte';
	import Image from '#lib/prime/image.svelte';
	import RolesSection from './roles-section.svelte';
</script>

<HeroSection>
	<Section inHero={true}>
		{#snippet sideContent()}
			<Image src="" alt="" size="large" />
		{/snippet}
		<Header text="Meet Tiffany Noel Rae" variant="primary" />
		<Header text="Author of Reconnecting Realms" variant="secondary" />
		From my childhood love of fantasy and lifelong passion for travel, I was always passionate about exploration
		and adventure. I hope that through my writing, I can convey a feeling of childlike wonder even within
		the harsher struggles of reality.
		<div class="flex gap-4">
			<ButtonLink variant="secondary" text="Explore series" href="/reconnecting-realms" />
			<ButtonLink variant="primary" text="Get book news" href="/" />
		</div>
	</Section>
</HeroSection>

<RolesSection />

<FaqSection
	faqs={[
		{
			question: 'What inspired you to write Reconnecting Realms?',
			answer:
				'I visited Norway to see the aurora in March 2025. While in Tromso, I visited a troll and folklore museum, where I saw a map showing different kinds of worlds. I sat at a bench looking at it, wishing there was a story about these other worlds. Then I made the goal of making it myself.'
		},
		{
			question: 'Will you be writing more books other than Reconnecting Realms?',
			answer:
				"The Angel-Loving Prisoner will be the first book I publish, but it's actually the third book I've thought about writing. The first story I started was actually about parallel universes. I also started a memoir years ago about my experience as an Korean immigrant that I'd love to finish one day."
		},
		{
			question: 'Is writing your full time job?',
			answer:
				"Right now, maybe, as I'm currently unemployed and focused on writing. I've worked professionally as a robotics engineer and full stack developer. I also stream on Twitch three times a week."
		},
		{
			question: 'What else do you do in your free time?',
			answer:
				"I have too many hobbies to count that it's actually horrible. I want to create travel vlogs, continue streaming on Twitch, make robots at home, and watch a lot of Second Try and Hermitcraft content."
		}
	]}
/>
