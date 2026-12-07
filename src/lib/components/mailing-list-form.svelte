<script>
	import footsteps from '#lib/assets/footsteps.jpg';
	import Button from '#lib/prime/button.svelte';
	import Input from '#lib/prime/input.svelte';
	import Divider from './divider.svelte';
	import Section from './section.svelte';
</script>

<Section
	id="newsletter"
	title="Sign up for the newsletter"
	bgImg={footsteps}
	extraClasses="text-white"
>
	{#snippet sideContent()}
		<span
			class="flex h-full w-40 items-center rounded border border-white p-2 text-center text-2xl"
		>
			Subscribers get sent a prologue draft of The Angel-Loving Prisoner!
		</span>
	{/snippet}
	<span class="w-120 text-center">
		Subscribe to get the latest book updates, exclusive content, and behind-the-scenes information.
	</span>
	<span class="text-center"> I'll try to get in touch every month or so. </span>
	<Divider extraClasses="self-center" />
	<form class="flex flex-col items-center gap-4">
		<Input type="text" placeholder="First Name" />
		<Input type="email" placeholder="Email" />
		<Button variant="primary" text="Sign up" />
	</form>
</Section>
