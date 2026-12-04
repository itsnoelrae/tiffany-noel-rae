<script lang="ts">
	import Section from '#lib/components/section.svelte';
	import Header from '#lib/prime/header.svelte';
	import Input from '#lib/prime/input.svelte';
	import Textarea from '#lib/prime/textarea.svelte';
</script>

<Section title="Contact Tiffany Noel Rae">
	<Header
		variant="tertiary"
		text="Have any questions, inquiries, or messages? Use this contact form and I will get back to you soon."
	/>
	<form class="flex flex-col items-center gap-4">
		<Input type="text" placeholder="Name" />
		<Input type="email" placeholder="Email" />
		<Textarea placeholder="Message" />
	</form>
</Section>
