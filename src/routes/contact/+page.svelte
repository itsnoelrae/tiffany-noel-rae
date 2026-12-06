<script lang="ts">
	import Skyline from '#lib/assets/new_york_city_skyline.jpg';
	import HeroSection from '#lib/components/hero-section.svelte';
	import Header from '#lib/prime/header.svelte';
	import Input from '#lib/prime/input.svelte';
	import Textarea from '#lib/prime/textarea.svelte';
</script>

<HeroSection bgImg={Skyline}>
	<div class="flex flex-col items-center gap-12 rounded bg-white/60 p-4">
		<Header text="Contact Tiffany Noel Rae" variant="primary" />
		<Header
			variant="tertiary"
			text="Have any questions, inquiries, or messages? Use this contact form and I will get back to you soon."
		/>
		<form class="flex flex-col items-center gap-4">
			<Input type="text" placeholder="Name" />
			<Input type="email" placeholder="Email" />
			<Textarea placeholder="Message" />
		</form>
	</div>
</HeroSection>
