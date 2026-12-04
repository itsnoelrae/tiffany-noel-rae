<script>
	import FooterLink from './footer-link.svelte';
</script>

<div class="flex flex-col gap-8 bg-gray-100 p-10">
	<div class="flex gap-20">
		<div class="flex flex-col gap-2">
			<FooterLink text="Home" href="/" />
			<FooterLink text="Reconnecting Realms" href="/reconnecting-realms" />
			<FooterLink text="About" href="/about" />
			<FooterLink text="Contact" href="/contact" />
			<FooterLink text="Blog" href="/blog" />
			<FooterLink text="Newsletter" href="/#newsletter" />
		</div>
		<div class="flex flex-col gap-2">
			<FooterLink text="Terms of Use" href="/" />
			<FooterLink text="Accessibility" href="/" />
			<FooterLink text="Privacy Policy" href="/" />
		</div>
	</div>

	Copyright @ 2026 Tiffany Noel Rae. All rights reserved.
</div>
