<script lang="ts">
	import Section from '#lib/components/section.svelte';

	interface FAQ {
		question: string;
		answer: string;
	}
	const FAQs: FAQ[] = [
		{
			question: 'When is the first book coming out?',
			answer:
				"Good question. My goal is for pre-sales to be up through Kickstarter before June 2026! I'll be working hard until then to make this happen!"
		},
		{
			question: 'Have you thought about the following books yet?',
			answer:
				'Yes, yes I have! I signed up for Novel November 2026, when I finished the first draft of the second book in the series. I also have a rough idea on what will happen in books 3 and 4.'
		},
		{
			question: 'What inspired you to write Reconnecting Realms?',
			answer:
				'I visited Norway to see the aurora in March 2025. While in Tromso, I visited a troll and folklore museum, where I saw a map showing different kinds of worlds. I sat at a bench looking at it, wishing there was a story about these other worlds. Then I made the goal of making it myself.'
		},
		{
			question: 'How many books will there be in Reconnecting Realms?',
			answer:
				'Reconnecting Realms will have four books in the main series. I am also thinking of adding a prequel that actually talks about The Betrayal in detail.'
		}
	];
</script>

<Section title="FAQ">
	{#each FAQs as FAQ}
		<div class="flex flex-col gap-2">
			<span class="font-semibold">{FAQ.question}</span>
			<span>{FAQ.answer}</span>
		</div>
	{/each}
</Section>
