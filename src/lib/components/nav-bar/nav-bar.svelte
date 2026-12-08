<script lang="ts">
	import IconButton from '#lib/prime/icon-button.svelte';
	import NavButton from './nav-button.svelte';
	import NavDialog from './nav-dialog.svelte';

	let menuHidden = $state(true);
</script>

<div class="flex flex-col items-center justify-between bg-primary-900 p-4 text-white md:flex-row">
	<div class="flex w-full items-center justify-between md:w-auto">
		<span class="text-xl">Tiffany Noel Rae</span>
		<IconButton
			onclick={() => (menuHidden = !menuHidden)}
			icon="menu"
			extraClasses="md:hidden hover:text-primary-500"
		/>
	</div>
	<div
		class={[
			'flex-col justify-center md:flex md:flex-row',
			{ hidden: menuHidden },
			{ flex: !menuHidden }
		]}
	>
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
