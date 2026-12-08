<script lang="ts">
	import NavButton from './nav-button.svelte';
	import NavDialog from './nav-dialog.svelte';
</script>

<div class="flex justify-around bg-primary-900 py-4 text-white">
	<span class="text-xl">Tiffany Noel Rae</span>
	<div class="flex justify-center">
		<NavButton text="Home" href="/" />
		<NavButton text="Reconnecting Realms" href="/reconnecting-realms">
			{#snippet dialog()}
				<NavDialog>
					<NavButton
						text="The Angel-Loving Prisoner"
						href="/reconnecting-realms/the-angel-loving-prisoner"
					/>
					<NavButton
						text="The Fairies' Secret Flower"
						href="/reconnecting-realms/the-fairies-secret-flower"
					/>
					<NavButton
						text="The Wailing Sky Rider"
						href="/reconnecting-realms/the-wailing-sky-rider"
					/>
					<NavButton
						text="The Fiery Dragon Tyrant"
						href="/reconnecting-realms/the-fiery-dragon-tyrant"
					/>
				</NavDialog>
			{/snippet}
		</NavButton>
		<NavButton text="About" href="/about" />
		<NavButton text="Contact" href="/contact" />
		<NavButton text="Blog" href="/blog" />
		<NavButton text="Newsletter" href="/#newsletter" />
	</div>
</div>
