<script lang="ts">
	import Button from '#lib/prime/button.svelte';
	import Icon from '#lib/prime/icon.svelte';
	import Input from '#lib/prime/input.svelte';
	import Textarea from '#lib/prime/textarea.svelte';

	import { enhance } from '$app/forms';
	import type { ActionData } from './$types';

	interface Props {
		form: ActionData;
	}
	let { form }: Props = $props();

	let isOpen = $state(false);
</script>

<div class="sticky bottom-0 flex flex-col justify-center gap-4 bg-white p-2">
	<button onclick={() => (isOpen = !isOpen)} class="hover:cursor-pointer">
		<div class="flex items-center justify-center gap-2">
			<Icon name="feedback" />
			<span>Do you want to give Noel feedback?</span>
			<Icon name={isOpen ? 'arrow-down' : 'arrow-up'} />
		</div>
	</button>
	{#if isOpen}
		<form
			method="POST"
			action="?/send"
			use:enhance
			class="flex items-center justify-center gap-4 bg-white"
		>
			<div class="flex flex-col gap-4">
				<Input type="text" name="name" placeholder="Name" required />
				<Input type="email" name="email" placeholder="Email" required />
				<Button variant="primary" text="Send email" type="submit" />
			</div>
			<Textarea
				name="feedback"
				placeholder="Write your feedback here"
				required
				maxlength={5000}
				size="md"
			/>
			<input name="website" class="hidden" tabindex="-1" autocomplete="off" />
			{#if form?.error}<span class="text-red-800">{form.error}</span>{/if}
		</form>
	{/if}
</div>
