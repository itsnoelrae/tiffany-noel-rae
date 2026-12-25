<script lang="ts">
	import Skyline from '#lib/assets/new_york_city_skyline.jpg';
	import HeroSection from '#lib/components/hero-section.svelte';
	import Button from '#lib/prime/button.svelte';
	import Header from '#lib/prime/header.svelte';
	import Input from '#lib/prime/input.svelte';
	import Textarea from '#lib/prime/textarea.svelte';

	import { enhance } from '$app/forms';
	import type { PageProps } from './$types';

	let { form }: PageProps = $props();
</script>

<svelte:head>
	<title>Contact</title>
</svelte:head>

<HeroSection bgImg={Skyline} needsContentBg={true} extraClasses="flex-1 flex-col">
	<Header text="Contact Tiffany Noel Rae" variant="primary" />
	<Header
		variant="tertiary"
		text="Have any questions, inquiries, or messages? Use this contact form and I will get back to you soon!"
	/>
	{#if form?.success}
		<span>Thanks! I'll get back to you soon.</span>
	{:else}
		<form method="POST" action="?/send" use:enhance class="flex flex-col items-center gap-4">
			<Input type="text" name="name" placeholder="Name" required />
			<Input type="email" name="email" placeholder="Email" required />
			<Textarea name="message" placeholder="Message" required maxlength={5000} />
			<Button variant="primary" text="Send email" type="submit" />
			<input name="website" class="hidden" tabindex="-1" autocomplete="off" />
			{#if form?.error}<span class="text-red-800">{form.error}</span>{/if}
		</form>
	{/if}
</HeroSection>
