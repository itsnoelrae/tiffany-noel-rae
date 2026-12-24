<script lang="ts">
	import Dialog from '#lib/prime/dialog.svelte';
	import Link from '#lib/prime/link.svelte';

	let consented = $state(false);
</script>

<div class="flex flex-1 items-center justify-center">
	<Dialog title="Please keep this link private." isOpen={!consented}>
		{#snippet content()}
			<span class="text-center">
				If you'd like to share this with someone, please spread the word about the <Link
					text="newsletter"
					href="/#newsletter"
				/>
				instead! It's free, and it would really help an indie author.
			</span>
		{/snippet}
		{#snippet cta()}
			<span>I agree to keep this private.</span>
			<input
				type="checkbox"
				onclick={() => (consented = true)}
				name="privacy"
				placeholder="Privacy"
				class="hover:cursor-pointer"
			/>
			<input name="website" class="hidden" tabindex="-1" autocomplete="off" />
		{/snippet}
	</Dialog>
</div>
