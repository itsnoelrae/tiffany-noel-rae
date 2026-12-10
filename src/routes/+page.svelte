<script lang="ts">
	import Headshot from '#lib/assets/author/noel_rae_headshot.jpg';
	import StarryNight from '#lib/assets/author/starry_night.jpg';
	import Image from '#lib/prime/image.svelte';
	import HeroSection from '#lib/components/hero-section.svelte';
	import Section from '#lib/components/section.svelte';
	import ButtonLink from '#lib/components/button-link.svelte';
	import auroraDrawing from '#lib/assets/prisoner/aurora_drawing.png';
	import { Flower, Prisoner } from '#lib/components/books/book.ts';
	import MailingListForm from './mailing-list-form.svelte';
	import type { PageProps } from './$types';
	import { MediaQuery } from 'svelte/reactivity';
	import ImageLink from '#lib/components/image-link.svelte';
	import Banner from '#lib/prime/banner.svelte';
	import Header from '#lib/prime/header.svelte';

	let { form }: PageProps = $props();

	const isXSmall = new MediaQuery('max-width: 400px');
</script>

<svelte:head>
	<title>Tiffany Noel Rae</title>
</svelte:head>

<Banner color="bg-green-400" textColor="text-green-900">
	<ButtonLink variant="ghost" text="Get a sneak peek!" href="#newsletter" />
</Banner>

<HeroSection
	bgImg={auroraDrawing}
	bgClasses="h-full animate-img-slide motion-reduce:animate-none"
	extraClasses="text-white"
>
	<div class="flex flex-col gap-4">
		<div class="flex flex-col items-center gap-1">
			<span class="text-2xl">INTRODUCING</span>
			<span class="text-center text-4xl sm:text-5xl">RECONNECTING REALMS</span>
			<span class="text-xl italic">A BRAND NEW SERIES</span>
		</div>
		<div class="flex flex-col items-center gap-1">
			<span class="text-xl">written by</span>
			<span class="text-3xl">TIFFANY NOEL RAE</span>
		</div>
	</div>
	<Section inHero={true}>
		{#snippet sideContent()}
			<ImageLink
				src={Prisoner.coverSrc ?? ''}
				alt={`${Prisoner.title} Book Cover`}
				size={isXSmall.current ? 'md' : 'lg'}
				href={Prisoner.href}
			/>
		{/snippet}
		<span>{Prisoner.series?.name} • Book {Prisoner.order}</span>
		<span class="text-center text-4xl sm:text-5xl">{Prisoner.title}</span>
		<span>{Prisoner.series?.hook}</span>
		<div class="flex gap-4">
			<ButtonLink variant="secondary" text="Explore the series" href="/reconnecting-realms" />
			<ButtonLink variant="primary" text="Get book news" href="#newsletter" />
		</div>
	</Section>
</HeroSection>

<MailingListForm {form} />

<Section
	title="About Tiffany Noel Rae"
	sideFirst={true}
	extraClasses="text-white"
	scrollableArt={true}
	bgImg={StarryNight}
>
	{#snippet sideContent()}
		<Image src={Headshot} alt="A woman with red shirt and purple background" />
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
