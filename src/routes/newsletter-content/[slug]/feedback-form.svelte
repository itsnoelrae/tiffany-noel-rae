<script lang="ts">
	import Button from '#lib/prime/button.svelte';
	import Icon from '#lib/prime/icon.svelte';
	import Input from '#lib/prime/input.svelte';
	import Textarea from '#lib/prime/textarea.svelte';

	import { enhance } from '$app/forms';
	import type { ActionData } from './$types';

	interface Props {
		form: ActionData;
		sectionName: string;
	}
	let { form, sectionName }: Props = $props();

	let isOpen = $state(false);
</script>

<div class="sticky bottom-0 flex flex-col items-center justify-center gap-4 bg-white p-2">
	<button onclick={() => (isOpen = !isOpen)} class="hover:cursor-pointer">
		<div class="flex items-center justify-center gap-2">
			<Icon name="feedback" />
			<span class="underline">Comments, concerns, feedback?</span>
			<Icon name={isOpen ? 'arrow-down' : 'arrow-up'} />
		</div>
	</button>
	{#if isOpen}
		{#if form?.success}
			<span>Feedback sent!</span>
		{:else}
			<span class="w-80 text-center text-red-800 sm:w-160">
				<span class="hidden sm:inline">
					A note from the author: While I welcome and will read all feedback,
				</span>
				I might not use all suggestions!
			</span>
			<form
				method="POST"
				action="?/send"
				use:enhance
				class="flex flex-col items-center justify-center gap-4 bg-white lg:flex-row"
			>
				<div class="flex flex-col gap-4">
					<Input type="hidden" name="sectionName" value={sectionName} />
					<Input type="text" name="name" placeholder="Name" required />
					<Input type="email" name="email" placeholder="Email" required />
					<Button
						variant="primary"
						text="Send email"
						type="submit"
						extraClasses="hidden! lg:flex!"
					/>
					{#if form?.error}<span class="text-red-800">{form.error}</span>{/if}
				</div>
				<Textarea
					name="feedback"
					placeholder="Discussion ideas: What did you like about it? Favorite/least favorite characters? How did this section make you feel? Are you interested in what happens next?"
					required
					maxlength={5000}
					size="md"
				/>
				<Button variant="primary" text="Send email" type="submit" extraClasses="lg:hidden" />
				<input name="website" class="hidden" tabindex="-1" autocomplete="off" />
			</form>
		{/if}
	{/if}
</div>
