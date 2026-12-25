<script lang="ts">
	import ContentCard from '#lib/components/content/content-card.svelte';
	import Dialog from '#lib/prime/dialog.svelte';
	import Header from '#lib/prime/header.svelte';
	import Link from '#lib/prime/link.svelte';

	let { data } = $props();

	let consented = $state(false);
</script>

<svelte:head>
	<title>Newsletter Content</title>
</svelte:head>

<div class="flex flex-1 items-center justify-center">
	<Dialog title="Please keep this link private." isOpen={!consented}>
		{#snippet content()}
			<span class="text-center">
				If you'd like to share this with someone, please spread the word about the <Link
					text="newsletter"
					href="/#newsletter"
				/>
				instead! It's completely free, and it would really help spread the word about an indie author.
			</span>
		{/snippet}
		{#snippet cta()}
			<button
				onclick={() => (consented = true)}
				class="flex gap-2 text-subtle hover:cursor-pointer hover:text-black"
			>
				<span>I agree to keep this link private.</span>
				<input type="checkbox" name="privacy" placeholder="Privacy" class="hover:cursor-pointer" />
			</button>
			<input name="website" class="hidden" tabindex="-1" autocomplete="off" />
		{/snippet}
	</Dialog>
	<div class="flex flex-1 flex-col flex-wrap items-center gap-16 bg-amber-50 px-5 py-20 sm:px-20">
		<Header variant="primary" text="Newsletter Exclusives" />
		<div class="flex flex-wrap gap-4">
			{#each data.contents as content}
				<ContentCard data={content} backLink="/newsletter-content" useDescription={true} />
			{/each}
		</div>
	</div>
</div>
