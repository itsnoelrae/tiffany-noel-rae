<script lang="ts">
	import ButtonLink from '#lib/components/button-link.svelte';
	import HeroSection from '#lib/components/hero-section.svelte';
	import Section from '#lib/components/section.svelte';
	import Header from '#lib/prime/header.svelte';
	import Image from '#lib/prime/image.svelte';
	import FaqSection from './faq-section.svelte';
	import RolesSection from './roles-section.svelte';
</script>

<HeroSection>
	<Header variant="primary" text="About Tiffany Noel Rae" />
	<Section inHero={true}>
		{#snippet sideContent()}
			<Image src="" alt="" />
		{/snippet}
		From her childhood love of fantasy and her lifelong passion for travel, Noel was always passionate
		about exploration and adventure. She hopes that through her writing, she can convey a childlike feeling
		of wonder even within the harsher struggles of reality.
		<div class="flex gap-4">
			<ButtonLink variant="primary" text="Get book news" href="/" />
			<ButtonLink variant="secondary" text="Contact" href="/contact" />
			<ButtonLink variant="secondary" text="Instagram" href="/" />
		</div>
	</Section>
</HeroSection>

<RolesSection />

<FaqSection />
