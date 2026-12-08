<script lang="ts">
	import NavButton from './nav-button.svelte';
</script>

<div class="flex justify-around bg-primary py-4 text-white">
	<span class="text-xl">Tiffany Noel Rae</span>
	<div class="flex justify-center gap-4">
		<NavButton text="Home" href="/" />
		<NavButton text="Reconnecting Realms" href="/reconnecting-realms" />
		<NavButton text="About" href="/about" />
		<NavButton text="Contact" href="/contact" />
		<NavButton text="Blog" href="/blog" />
		<NavButton text="Newsletter" href="/#newsletter" />
	</div>
</div>
