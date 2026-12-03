<script lang="ts">
	import BookCover from '#lib/components/book-cover.svelte';
	import HeroSection from '#lib/components/hero-section.svelte';
	import Section from '#lib/components/section.svelte';
	import SubSection from '#lib/components/sub-section.svelte';
	import Button from '#lib/prime/button.svelte';
</script>

<HeroSection>
	<SubSection>
		<span class="text-2xl">INTRODUCING</span>
		<span class="text-4xl">RECONNECTING REALMS</span>
		<span class="text-2xl italic">A BRAND NEW SERIES</span>
	</SubSection>
	<SubSection>
		<span class="text-xl">written by</span>
		<span class="text-4xl">TIFFANY NOEL RAE</span>
	</SubSection>
	<div class="flex gap-8">
		<BookCover src="/images/reconnecting-realms-cover.png" alt="Reconnecting Realms Book Cover" />
		<BookCover src="/images/reconnecting-realms-cover.png" alt="Reconnecting Realms Book Cover" />
	</div>
	<div class="flex gap-4">
		<Button variant="primary" text="Explore the series" />
		<Button variant="secondary" text="Get book news" extraClasses="w-100" />
	</div>
</HeroSection>

<Section title="Books">The Angel-Loving Prisoner</Section>
<Section title="About the Author">Tiffany Noel Rae</Section>
<Section title="Contact">Get in touch!</Section>
<Section title="Newsletter">Subscribe to our newsletter!</Section>
<Section title="FAQ">
	Frequently Asked Questions
	<span>Where do you write?</span>
	<span>What inspired you?</span>
</Section>
