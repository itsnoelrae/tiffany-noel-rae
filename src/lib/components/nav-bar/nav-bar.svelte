<script lang="ts">
	import { Flower, Prisoner, Tyrant, Rider } from '#lib/components/books/book.ts';
	import IconButton from '#lib/prime/icon-button.svelte';
	import NavButton from './nav-button.svelte';
	import NavDialog from './nav-dialog.svelte';

	let menuHidden = $state(true);
</script>

<div class="flex flex-col items-center justify-between bg-primary-900 p-4 text-white md:flex-row">
	<div class="flex w-full items-center justify-between md:w-auto">
		<NavButton extraClasses="text-xl hover:bg-transparent!" text="Tiffany Noel Rae" href="/" />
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
					<NavButton text={Prisoner.title} href={Prisoner.href} />
					<NavButton text={Flower.title} href={Flower.href} />
					<NavButton text={Rider.title} href={Rider.href} />
					<NavButton text={Tyrant.title} href={Tyrant.href} />
				</NavDialog>
			{/snippet}
		</NavButton>
		<NavButton text="About" href="/about" />
		<NavButton text="Contact" href="/contact" />
		<NavButton text="Blog" href="/blog" />
		<NavButton text="Newsletter" href="/#newsletter" />
	</div>
</div>
