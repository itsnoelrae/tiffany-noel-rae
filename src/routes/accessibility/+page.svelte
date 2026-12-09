<script lang="ts">
	import LegalPage from '#lib/components/legal/legal-page.svelte';
	import LegalSection from '#lib/components/legal/legal-section.svelte';
	import Link from '#lib/prime/link.svelte';
</script>

<svelte:head>
	<title>Accessibility</title>
</svelte:head>

<LegalPage>
	<LegalSection title="Accessibility Statement" isFirst={true}>
		<div class="flex flex-col">
			<span>books.itsnoelrae.com | itsnoelrae.com</span>
			<span>Effective Date: December 7, 2026</span>
		</div>
		<span>
			Tiffany Noel Rae is committed to making books.itsnoelrae.com, itsnoelrae.com, and any related
			subdomains (collectively, the "Website") accessible and usable for as many people as possible,
			including visitors who use assistive technologies. Accessibility is an ongoing process and may
			be affected by future content updates or third-party embeds.
		</span>
		<span>
			Ongoing content is managed by Tiffany Noel Rae, who is encouraged to maintain accessible
			content when adding or updating pages, documents, and media.
		</span>
	</LegalSection>

	<LegalSection title="Our Approach">
		<span>
			We aim to make this website accessible to as many people as possible, including people who use
			assistive technologies.
		</span>
		<span>
			Some content may come from third parties or be embedded from external platforms (for example,
			videos, PDFs, maps, booking tools, newsletter forms, social feeds, or other widgets). Where
			this type of content is used, we will optimize it as far as reasonably possible and provide
			accessible alternatives where appropriate.
		</span>
	</LegalSection>

	<LegalSection title="Feedback">
		<span>
			If you experience any difficulty using this website, please use the contact form on our
			Website at <Link href="/contact" text="books.itsnoelrae.com/contact" /> or email itsnoelrae@gmail.com
			so that we can help and address issues where possible.
		</span>
	</LegalSection>
</LegalPage>
