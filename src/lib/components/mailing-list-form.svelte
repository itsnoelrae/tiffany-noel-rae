<script>
	import Button from '#lib/prime/button.svelte';
	import Section from './section.svelte';
</script>

<Section title="Sign up for the newsletter" extraClasses="bg-gray-500 text-white">
	{#snippet sideContent()}
		<span class="flex border border-white p-2 text-center text-2xl">
			Be the first to know when the book is released!
		</span>
	{/snippet}
	<span class="text-center">
		Subscribe to get the latest book updates, exclusive content, and behind-the-scenes information.
	</span>
	<form class="flex flex-col items-center gap-2">
		<input class="w-80 border px-1" type="text" placeholder="First Name" />
		<input class="w-80 border px-1" type="email" placeholder="Email" />
		<Button variant="primary" text="Sign up" />
	</form>
</Section>
