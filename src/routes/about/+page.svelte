<script lang="ts">
	import Beach from '#lib/assets/author/beach.jpg';
	import Eclipse from '#lib/assets/author/eclipse.jpg';
	import Nyc from '#lib/assets/author/new_york_city.jpg';
	import Headshot from '#lib/assets/author/noel_rae_headshot.jpg';
	import StarrySky from '#lib/assets/author/starry_sky.jpg';
	import AuthorPeace from '#lib/assets/author/noel_rae_peace_sign.jpg';
	import SnowyTrees from '#lib/assets/snow_trees.jpg';
	import ButtonLink from '#lib/components/button-link.svelte';
	import Divider from '#lib/components/divider.svelte';
	import FaqSection from '#lib/components/faq/faq-section.svelte';
	import HeroSection from '#lib/components/hero-section.svelte';
	import Section from '#lib/components/section.svelte';
	import Header from '#lib/prime/header.svelte';
	import Image from '#lib/prime/image.svelte';
	import RolesSection from './roles-section.svelte';
	import Faq from '#lib/components/faq/faq.svelte';
	import Link from '#lib/prime/link.svelte';
	import Paragraph from '#lib/prime/paragraph.svelte';
</script>

<svelte:head>
	<title>About Noel</title>
</svelte:head>

<HeroSection bgImg={StarrySky} extraClasses="text-white">
	<Section inHero={true}>
		{#snippet sideContent()}
			<Image src={Headshot} alt="A woman with red shirt and purple background" size="lg" />
		{/snippet}
		<Header text="Meet Tiffany Noel Rae" variant="primary" />
		<Header text="Author of Reconnecting Realms" variant="secondary" />
		<Divider color="white" />
		<span>
			From my childhood love of fantasy and lifelong dreams of travel, I was always passionate about
			exploration and adventure. I hope that through my writing, I can convey a feeling of childlike
			wonder even within the harsher struggles of reality.
		</span>
		<span class="text-md text-gray-300">
			When I'm not writing, you can find me streaming on Twitch or playing games.
		</span>
		<div class="flex gap-4">
			<ButtonLink variant="secondary" text="Explore series" href="/reconnecting-realms" />
			<ButtonLink variant="primary" text="Get book news" href="/#newsletter" />
		</div>
		<ButtonLink variant="ghost" text="Read my Q&A" href="#qanda" />
	</Section>
</HeroSection>

<Section
	title="Who Am I?"
	sideFirst={true}
	bgImg={Nyc}
	bgClasses="object-center"
	needsContentBg={true}
>
	{#snippet sideContent()}
		<Image src={AuthorPeace} alt="Noel with a red shirt posing with a peace sign." />
	{/snippet}
	<Header variant="tertiary" text="Hello! I'm Noel" />
	<Paragraph>
		I'm a 1.5-generation Korean-American born in Seoul, South Korea and raised in New York City,
		USA. Now I'm living in New Jersey, yet closer to Times Square than I ever lived before. (Please,
		get me out.)
	</Paragraph>
	<Paragraph>
		I'm happily married to my college sweetheart. I have a dream of raising my own chickens one day.
		My husband wants to own a capybara and pig, so it seems like a farm is in our future.
	</Paragraph>
</Section>

<Section title="The Role of Reading in My Life" bgImg={Eclipse} extraClasses="text-white">
	<Header variant="tertiary" text="Books were my friends" />
	<Paragraph>
		As an awkward little girl who barely spoke, I didn't know how to make friends. And so, I turned
		to books. In books, I could escape and explore without dealing with any confusing friendships
		and personal repercussions. My teachers knew that I read significantly more books than I wrote
		reports for. Why summarize the last book you read when you can start another one?
	</Paragraph>
	<Paragraph>
		As an adult, I suspected I had autism for years. After a long internal battle, I finally got the
		confirmation right before turning 30. When the psychologist told me, I thought "of course" and
		shrugged. I felt nothing. Then the psychologist asked me how I was feeling. I surprised myself
		when I started bawling, wishing I could hug younger me.
	</Paragraph>
</Section>

<Section title="The Child All the Librarians Knew" bgImg={Beach}>
	<Header variant="tertiary" text="My safe space" />
	<Paragraph>
		I have fond memories of going to the library multiple times a week during middle school. One of
		the first times I was there, a librarian tried to stop me from borrowing seven books, warning me
		I only had three weeks to return them. I boldly claimed I would return them in one week. And I
		did.
	</Paragraph>
	<Paragraph>
		For the next few years, the librarians came to know my face well. I read all of the fantasy
		series I could get my hands on: Harry Potter, Hunger Games, Percy Jackson, Uglies, The Ranger's
		Apprentice, etc.
	</Paragraph>
	<Paragraph>Now, I'm writing my own!</Paragraph>
</Section>

<RolesSection />

<FaqSection bgImg={SnowyTrees} needsContentBg={true}>
	<Faq question="What inspired you to write Reconnecting Realms?">
		<span>
			I visited Norway to see the aurora in March 2025. While in Tromso, I visited a troll and
			folklore museum, where I saw a map showing different kinds of worlds. I sat at a bench looking
			at it, wishing there was a story about these other worlds. Then I made the goal of making it
			myself.
		</span>
	</Faq>
	<Faq question="Will you be writing more books other than Reconnecting Realms?">
		<span>
			<Link
				href="/reconnecting-realms/the-angel-loving-prisoner"
				text="The Angel-Loving Prisoner"
			/>
			will be the first book I publish, but it's actually the third book I've thought about writing. The
			first story I started was about a parallel universe. I also started a memoir years ago about my
			experience as an Korean immigrant that I'd love to finish one day.
		</span>
	</Faq>
	<Faq question="Is writing your full time job?">
		<span>
			Right now, maybe, as I'm currently unemployed and focused on writing. I've worked
			professionally as a robotics engineer and full stack developer. I also stream on Twitch three
			times a week.
		</span>
	</Faq>
	<Faq question="What else do you do in your free time?">
		<span>
			When I'm not content creating or writing, I'm playing games like Deep Rock Galactic,
			Minecraft, and League. When I make money again, I want to continue traveling! I grew up on
			Korean dramas and now watch a lot of Second Try, Smosh, and Hermitcraft content.
		</span>
	</Faq>
</FaqSection>
