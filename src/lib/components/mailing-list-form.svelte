<script>
	import footsteps from '#lib/assets/prisoner/footsteps.jpg';
	import Button from '#lib/prime/button.svelte';
	import Input from '#lib/prime/input.svelte';
	import Section from './section.svelte';
</script>

<Section
	id="newsletter"
	title="Sign up for the newsletter"
	bgImg={footsteps}
	bgAlt="footsteps in the snow"
	bgClasses="inset-0"
	extraClasses="text-white"
>
	{#snippet sideContent()}
		<span
			class="flex h-full w-40 items-center rounded border border-white p-2 text-center text-2xl"
		>
			Be the first to know when the book is released!
		</span>
	{/snippet}
	<span class="w-120 text-center">
		Subscribe to get the latest book updates, exclusive content, and behind-the-scenes information.
	</span>
	<form class="flex flex-col items-center gap-4">
		<Input type="text" placeholder="First Name" />
		<Input type="email" placeholder="Email" />
		<Button variant="primary" text="Sign up" />
	</form>
</Section>
