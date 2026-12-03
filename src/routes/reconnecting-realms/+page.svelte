<script lang="ts">
	import BookOneLiners from '#lib/components/book-one-liners.svelte';
	import HeroSection from '#lib/components/hero-section.svelte';
	import Section from '#lib/components/section.svelte';
	import Button from '#lib/prime/button.svelte';
	import Image from '#lib/prime/image.svelte';
</script>

<HeroSection>
	<span class="text-4xl">RECONNECTING REALMS</span>
	<span>
		The humans we know today used to be angels who worked with creatures from the other four realms.
		However, after The Betrayal, we lost not only our powers, but our memories as well.
	</span>
	<span>Join Sarah and Fyrzen as they try and reconnect the world that once was.</span>
	<Section sideFirst={true} extraClasses="!py-0">
		{#snippet sideContent()}
			<Image
				src="/images/angel-loving-prisoner-cover.png"
				alt="The Angel-Loving Prisoner Book Cover"
			/>
		{/snippet}
		<div class="flex flex-col gap-1 self-start">
			<span class="text-left">The Angel-Loving Prisoner</span>
			<span class="text-left">Book 1 of the Reconnecting Realms series</span>
		</div>
		<div class="flex gap-4">
			<Button variant="primary" text="Read more" />
			<Button variant="secondary" text="Get book news" extraClasses="w-100" />
		</div>
	</Section>
</HeroSection>
<Section title="Upcoming Titles">
	<BookOneLiners books={["The Fairy's Secret Flower", 'The Wailing Siren', 'The Fiery Tyrant']} />
</Section>
