<script lang="ts">
	import NavButton from './nav-button.svelte';
</script>

<div class="flex justify-around bg-primary p-2 text-white">
	Tiffany Noel Rae
	<div class="flex justify-center gap-4">
		<NavButton text="Home" href="/" />
		<NavButton text="Reconnecting Realms" href="/reconnecting-realms" />
		<NavButton text="About" href="/about" />
		<NavButton text="Contact" href="/contact" />
		<NavButton text="Blog" href="/blog" />
		<NavButton text="Newsletter" href="/#newsletter" />
	</div>
</div>
