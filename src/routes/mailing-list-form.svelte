<script lang="ts">
	import footsteps from '#lib/assets/footsteps.jpg';
	import Divider from '#lib/components/divider.svelte';
	import Section from '#lib/components/section.svelte';
	import Button from '#lib/prime/button.svelte';
	import Input from '#lib/prime/input.svelte';

	import { enhance } from '$app/forms';
	import type { ActionData } from './$types';

	interface Props {
		form: ActionData;
	}
	const { form }: Props = $props();
</script>

<Section
	id="newsletter"
	title="Sign up for the newsletter"
	bgImg={footsteps}
	extraClasses="text-white"
>
	{#snippet sideContent()}
		<span
			class="flex h-full w-75 items-center rounded border border-primary-900 bg-white px-2 py-10 text-center text-2xl text-primary-900 shadow-md"
		>
			Subscribers get sent a prologue draft of the first book!
		</span>
	{/snippet}
	<span class="max-w-120 text-center">
		Subscribe to get the latest book updates, exclusive content, and behind-the-scenes information.
	</span>
	<span class="text-center"> I'll try to get in touch every month or so. </span>
	<Divider extraClasses="self-center" />
	{#if form?.success}
		<div class="flex flex-col gap-2 rounded bg-primary-500 py-2 text-center">
			<span class="text-2xl">Thanks for signing up!</span>
			<span class="text-3xl font-semibold">
				IMPORTANT: Check your email to confirm your subscription
			</span>
		</div>
	{:else}
		<form method="POST" action="?/subscribe" use:enhance class="flex flex-col items-center gap-4">
			<Input type="text" name="first_name" placeholder="First Name" />
			<Input type="email" name="email" placeholder="Email" />
			<Button variant="primary" text="Sign up" />
			<input name="website" class="hidden" tabindex="-1" autocomplete="off" />
			{#if form?.error}<span class="text-center text-red-800">{form.error}</span>{/if}
		</form>
	{/if}
</Section>
