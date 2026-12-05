<script lang="ts">
	import Image from '#lib/prime/image.svelte';
	import HeroSection from '#lib/components/hero-section.svelte';
	import MailingListForm from '#lib/components/mailing-list-form.svelte';
	import Section from '#lib/components/section.svelte';
	import ButtonLink from '#lib/components/button-link.svelte';
	import auroraDrawing from '#lib/assets/prisoner/aurora_drawing.png';
	import { Flower, Prisoner } from '#lib/components/book.ts';
</script>

<HeroSection
	bgImg={auroraDrawing}
	bgAlt="a snowy field underneath a green aurora coming out of the trees in the distance"
	bgClasses="h-full animate-img-slide motion-reduce:animate-none"
	extraClasses="text-white"
>
	<div class="flex flex-col gap-4">
		<div class="flex flex-col items-center gap-1">
			<span class="text-2xl">INTRODUCING</span>
			<span class="text-4xl">RECONNECTING REALMS</span>
			<span class="text-xl italic">A BRAND NEW SERIES</span>
		</div>
		<div class="flex flex-col items-center gap-1">
			<span class="text-xl">written by</span>
			<span class="text-4xl">TIFFANY NOEL RAE</span>
		</div>
	</div>
	<div class="flex flex-col items-center gap-4">
		<div class="flex gap-8">
			<Image src={Prisoner.src ?? ''} alt={`${Prisoner.title} Book Cover`} />
			<Image src={Flower.src ?? ''} alt={`${Flower.title} Book Cover`} />
		</div>
		<div class="flex gap-4">
			<ButtonLink variant="primary" text="Explore the series" href="/reconnecting-realms" />
			<ButtonLink variant="secondary" text="Get book news" href="#newsletter" />
		</div>
	</div>
</HeroSection>

<MailingListForm />

<Section title="About Tiffany Noel Rae" sideFirst={true}>
	{#snippet sideContent()}
		<Image src="/images/tiffany-noel-rae.png" alt="Tiffany Noel Rae" />
	{/snippet}
	<div class="flex flex-col items-center gap-4">
		<span class="text-center">
			From a young age, Noel was a true bookworm and explorer, getting her hands on any fantasy book
			she could find. True to her passion, she writes magical stories that blend adventure and self
			growth.
		</span>
		<ButtonLink text="Learn more" href="/about" variant="primary" />
	</div>
</Section>
