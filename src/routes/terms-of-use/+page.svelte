<script lang="ts">
	import Divider from '#lib/components/divider.svelte';
	import LegalPage from '#lib/components/legal/legal-page.svelte';
	import LegalSection from '#lib/components/legal/legal-section.svelte';
	import Link from '#lib/prime/link.svelte';
	import List from '#lib/prime/list.svelte';
</script>

<svelte:head>
	<title>Terms of Use</title>
</svelte:head>

<LegalPage>
	<LegalSection title="Terms of Use" isFirst={true}>
		<div class="flex flex-col">
			<span>books.itsnoelrae.com | itsnoelrae.com</span>
			<span>Effective Date: December 7, 2026</span>
		</div>
	</LegalSection>

	<Divider />

	<LegalSection title="Welcome">
		<span>
			Welcome to books.itsnoelrae.com, itsnoelrae.com, and any related subdomains (collectively, the
			"Site"), operated by Tiffany Noel Rae. By accessing or using this site, you agree to comply
			with and be bound by these Terms of Use (the "Terms"). If you do not agree with these Terms,
			please do not use the Site.
		</span>
	</LegalSection>

	<Divider />

	<LegalSection title="1. Use of this site">
		<span>
			This Site is intended for personal, non-commercial use unless otherwise stated. You agree not
			to:
		</span>
		<List
			listItems={[
				'Copy, distribute, or reproduce content from this Site without prior written permission.',
				'Misuse contact forms or submit false or misleading information.',
				'Attempt to interfere with the operation, security, or integrity of the Site.',
				'Use the Site for any unlawful purpose or in violation of any applicable local, state, national, or international law or regulation.'
			]}
		/>
	</LegalSection>

	<Divider />

	<LegalSection title="2. Intellectual Property">
		<span>
			All content on this Site — including text, images, blog posts, book covers, downloadable
			resources, and branding — is the intellectual property of Tiffany Noel Rae unless otherwise
			stated. No content from this Site may be reused, reproduced, or republished in any form
			without prior written consent.
		</span>
	</LegalSection>

	<Divider />

	<LegalSection title="3. Purchases and Orders">
		<span>
			Items purchased directly through this Site, including signed copies of books, are subject to
			the following:
		</span>
		<List
			listItems={[
				'All sales are final unless an item arrives damaged or defective. Please review your order details carefully before completing your purchase.',
				'Once an order has been handed over to the shipping carrier, we are not responsible for transit delays caused by the carrier, weather, or customs. If your tracking shows that your package was lost in transit or never delivered, please contact us within 30 days of the expected delivery date so we can file a carrier claim and arrange a replacement or refund.',
				'If your item arrives damaged, defective, or incomplete, please contact us through the contact form on this Site within 14 days of delivery with photos of the issue so we can make it right.'
			]}
		/>
	</LegalSection>

	<Divider />

	<LegalSection title="4. External Links">
		<span>
			This Site may contain links to external websites for your convenience. We are not responsible
			for the content, accuracy, or privacy practices of any third-party websites linked to or from
			this Site. The inclusion of any external link does not imply endorsement.
		</span>
	</LegalSection>

	<Divider />

	<LegalSection title="5. Limitation of Liability">
		<span>
			The information provided on this Site is for general informational and entertainment purposes
			only. Tiffany Noel Rae makes no guarantees regarding the accuracy, completeness, or
			availability of the Site's content. To the fullest extent permitted by applicable New Jersey
			law, Tiffany Noel Rae shall not be liable for any indirect, incidental, or consequential
			damages arising from your access to or use of this Site or its content. Nothing in these Terms
			limits any non-waivable statutory rights you may have as a consumer under New Jersey law.
		</span>
	</LegalSection>

	<Divider />

	<LegalSection title="6. Disclaimer of Warranties">
		<span>
			Except for the express return and replacement commitments for damaged or defective physical
			merchandise set forth in Section 3, this Site and all digital content, text, and downloadable
			resources are provided on an "as is" and "as available" basis without warranties of any kind,
			either express or implied, including but not limited to implied warranties of merchantability,
			fitness for a particular purpose, or non-infringement, to the fullest extent permitted by
			applicable law.
		</span>
	</LegalSection>

	<Divider />

	<LegalSection title="7. Changes to These Terms">
		<span>
			We may update these Terms at any time. Any changes will be posted on this page with an updated
			effective date. Your continued use of the Site after changes are posted constitutes your
			acceptance of the revised Terms.
		</span>
	</LegalSection>

	<Divider />

	<LegalSection title="8. Governing Law">
		<span>
			These Terms are governed by the laws of the State of New Jersey, United States of America,
			without regard to its conflict of law provisions. Any disputes arising under these Terms shall
			be subject to the exclusive jurisdiction of the state and federal courts located in Hudson
			County, New Jersey. If any provision of these Terms is found to be invalid or unenforceable
			under New Jersey law, the remaining provisions shall continue in full force and effect.
		</span>
	</LegalSection>

	<Divider />

	<LegalSection title="9. Contact Us">
		<div class="flex flex-col">
			<span>Tiffany Noel Rae</span>
			<span>New Jersey, USA</span>
		</div>
		<span>
			If you have any questions about these Terms, please use the contact form on our Website at
			<Link href="/contact" text="books.itsnoelrae.com/contact" />.
		</span>
	</LegalSection>
</LegalPage>
