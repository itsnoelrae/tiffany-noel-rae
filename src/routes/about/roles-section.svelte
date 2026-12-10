<script lang="ts">
	import lake from '#lib/assets/author/lake_with_mountains.jpg';
	import Chibi from '#lib/assets/author/noel_rae_chibi.png';
	import Author from '#lib/assets/author/noel_rae_lake.jpg';
	import Streamer from '#lib/assets/author/noel_rae_sitting.jpg';
	import Engineer from '#lib/assets/author/noel_train_track.jpg';
	import Photographer from '#lib/assets/author/noel_rae_photographer.jpg';
	import Travel from '#lib/assets/author/noel_rae_travel.jpg';
	import Button from '#lib/prime/button.svelte';
	import Divider from '#lib/components/divider.svelte';
	import Section from '#lib/components/section.svelte';
	import Image from '#lib/prime/image.svelte';
	import ButtonLink from '#lib/components/button-link.svelte';
	import { MediaQuery } from 'svelte/reactivity';

	type Role = 'Author' | 'Streamer' | 'Engineer' | 'Artist' | 'Traveller' | 'Photographer';
	interface RoleConfig {
		label: Role;
		src: string;
		alt: string;
		buttonText: string;
		buttonLink: string;
		newTab?: boolean;
		description: string;
	}
	const RoleWithConfig: Record<Role, RoleConfig> = {
		Author: {
			label: 'Author',
			src: Author,
			alt: 'Noel looking out on a lake sitting on a raised platform',
			buttonText: 'Explore the series',
			buttonLink: '/reconnecting-realms',
			description:
				'From a young age, I was a true bookworm, getting my hands on any fantasy book I could find. True to myself, I write magical stories that blend adventure and self growth.'
		},
		Streamer: {
			label: 'Streamer',
			src: Streamer,
			alt: 'Noel posing with a piece of art, pretending to receive a cup of tea',
			buttonText: 'Twitch',
			buttonLink: 'https://twitch.tv/itsnoelrae',
			newTab: true,
			description:
				"During the pandemic, I turned to streaming as a creative outlet when I couldn't continue acting. You can find me yapping as a gaming and art variety streamer on Twitch as itsnoelrae."
		},
		Engineer: {
			label: 'Engineer',
			src: Engineer,
			alt: 'Noel posing while standing on train tracks',
			buttonText: 'Coming Soon',
			buttonLink: '',
			description:
				'With a mechanical engineering degree in hand, I am a robotics engineer turned full-stack developer. I made this website myself! My goal is to make robots at home for fun.'
		},
		Artist: {
			label: 'Artist',
			src: Chibi,
			alt: 'a chibi drawing with purple eyes, purple hair, and a light blue hoodie',
			buttonText: 'Twitch',
			buttonLink: 'https://twitch.tv/itsnoelrae',
			newTab: true,
			description:
				"While I grew up doing pencil sketches, I've moved to digital art using my digital tablet. I like to draw chibis and backgrounds on my Twitch channel. All art on this website is done by me!"
		},
		Traveller: {
			label: 'Traveller',
			src: Travel,
			alt: "A full body picture of Noel's back as she looks out to the water from a cliff",
			buttonText: 'Travelneers YouTube',
			buttonLink: 'https://www.youtube.com/@travelneers4537',
			newTab: true,
			description:
				"Growing up in a low-income family, I dreamed of visiting other places as a child. As an adult, I've travelled to so many countries, although I know there's still so much of the world left to see."
		},
		Photographer: {
			label: 'Photographer',
			src: Photographer,
			alt: 'Noel holding a camera pointing to the left',
			buttonText: 'Photography Insta',
			buttonLink: 'https://instagram.com/noelraephotography',
			description:
				'I see photos as captured memories. After getting my DSLR from my husband, I bring it on all my travels. I also love wildlife and portrait photography. All photography on this website is from yours truly.'
		}
	} as const;

	let current = $state<Role>('Author');
	const changeRole = (role: Role) => {
		current = role;
	};
	const currentRole = $derived(RoleWithConfig[current]);

	const isSmall = new MediaQuery('max-width: 639px');
</script>

<Section sideFirst={true} bgImg={lake}>
	{#snippet sideContent()}
		<Image src={currentRole.src} alt={currentRole.alt} />
	{/snippet}
	<div class="flex flex-col items-center gap-2 sm:gap-6">
		<div class="flex flex-wrap gap-3 sm:flex-row">
			{#each Object.values(RoleWithConfig) as roleConfig}
				<Button
					variant="ghost"
					onClick={() => changeRole(roleConfig.label)}
					extraClasses={['text-lg', { 'text-xl font-semibold': current == roleConfig.label }]}
					text={roleConfig.label}
				/>
				{#if roleConfig.label != 'Photographer' && !isSmall.current}
					<span class="text-xl">|</span>
				{/if}
			{/each}
		</div>
		<Divider />
	</div>
	<span class="rounded bg-white/80 text-center lg:bg-transparent">{currentRole.description}</span>
	<ButtonLink
		variant="secondary"
		text={currentRole.buttonText}
		href={currentRole.buttonLink}
		target={currentRole.newTab ? '_blank' : ''}
		extraClasses="self-center"
	/>
</Section>
