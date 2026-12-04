<script lang="ts">
	import Divider from '#lib/components/divider.svelte';
	import HeroSection from '#lib/components/hero-section.svelte';
	import Section from '#lib/components/section.svelte';
	import Button from '#lib/prime/button.svelte';
	import Header from '#lib/prime/header.svelte';
	import Image from '#lib/prime/image.svelte';

	type Role = 'Author' | 'Streamer' | 'Engineer' | 'Artist' | 'Traveller' | 'Photographer';
	interface RoleConfig {
		label: Role;
		src: string;
		buttonText: string;
		link: string;
		description: string;
	}
	const RoleWithConfig: Record<Role, RoleConfig> = {
		Author: {
			label: 'Author',
			src: '',
			buttonText: '',
			link: '',
			description:
				'From a young age, Noel was a true bookworm, getting her hands on any fantasy book she could find. True to her passion, she writes magical stories that blend adventure and self growth.'
		},
		Streamer: {
			label: 'Streamer',
			src: '',
			buttonText: '',
			link: '',
			description:
				"During the pandemic, Noel turned to streaming as a creative outlet as she couldn't continue acting. You can find her yapping as a gaming and art variety streamer on Twitch as itsnoelrae."
		},
		Engineer: {
			label: 'Engineer',
			src: '',
			buttonText: '',
			link: '',
			description:
				'With a mechanical engineering degree in hand, Noel is a robotics engineer turned full-stack developer. She made this website herself! Her goal is to make robots at home for fun.'
		},
		Artist: {
			label: 'Artist',
			src: '',
			buttonText: '',
			link: '',
			description:
				"While Noel grew up doing pencil sketches, she's moved to digital art using her digital tablet. She likes to draw chibis and backgrounds, and often streams her drawing on her Twitch channel."
		},
		Traveller: {
			label: 'Traveller',
			src: '',
			buttonText: '',
			link: '',
			description:
				"Growing up in a low-income family, Noel dreamed of exploring the world as a child. As an adult, she's travelled to so many countries, although she knows there's still so much of the world left to see."
		},
		Photographer: {
			label: 'Photographer',
			src: '',
			buttonText: '',
			link: '',
			description:
				'Noel sees photos as captured memories. After getting her first DSLR as a gift from her husband, Noel used photography as a means to remember her travels. She practices travel, wildlife, and portrait photography.'
		}
	} as const;

	let current = $state<Role>('Author');
	const changeRole = (role: Role) => {
		current = role;
	};
	const currentDescription = $derived(RoleWithConfig[current].description);
</script>

<HeroSection>
	<Header variant="primary" text="About Tiffany Noel Rae" />
</HeroSection>
<Section>
	{#snippet sideContent()}
		<Image src={RoleWithConfig[current].src} alt="" />
	{/snippet}
	<div class="flex flex-col gap-6">
		<div class="flex gap-3">
			{#each Object.values(RoleWithConfig) as roleConfig}
				<Button
					variant="ghost"
					onClick={() => changeRole(roleConfig.label)}
					extraClasses={['text-lg', { 'text-xl font-semibold': current == roleConfig.label }]}
					text={roleConfig.label}
				/>
				{#if roleConfig.label != 'Photographer'}
					<span class="text-xl">|</span>
				{/if}
			{/each}
		</div>
		<Divider />
	</div>
	<span class="text-center">{currentDescription}</span>
</Section>
<Section title="FAQ">
	Frequently Asked Questions
	<span>Where do you write?</span>
	<span>What inspired you to write Reconnecting Realms?</span>
	<span>How many books will there be in Reconnecting Realms?</span>
	<span>When is the first book coming out?</span>
</Section>
