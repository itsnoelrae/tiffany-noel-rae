<script lang="ts">
	import Divider from '#lib/components/divider.svelte';
	import LegalSection from '#lib/components/legal-section.svelte';
	import Header from '#lib/prime/header.svelte';
	import List from '#lib/prime/list.svelte';
</script>

<div class="flex flex-col gap-8 px-60 py-10">
	<LegalSection title="Terms of Use" isFirst={true}>
		<span>itsnoelrae.com</span>
		<span>Effective Date: December 7, 2026</span>
	</LegalSection>

	<Divider />

	<LegalSection title="Welcome">
		<span>
			Welcome to itsnoelrae.com (the "Site"), operated by Noel Rae. By accessing or using this site,
			you agree to comply with and be bound by these Terms of Use (the "Terms"). If you do not agree
			with these Terms, please do not use the Site.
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
				'All sales are final unless the item arrives damaged or defective.',
				'We are not responsible for delays or losses caused by shipping carriers once an order has been dispatched.',
				'If you experience an issue with your order, please contact us using the contact form on this Site and we will do our best to make it right.'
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
			The information provided on this Site is for general informational purposes only. Tiffany Noel
			Rae makes no guarantees about the accuracy or completeness of the content and disclaims all
			liability for any actions taken based on information provided on this Site, to the fullest
			extent permitted by applicable law.
		</span>
	</LegalSection>

	<Divider />

	<LegalSection title="6. Disclaimer of Warranties">
		<span>
			This Site is provided on an "as is" and "as available" basis without warranties of any kind,
			either express or implied, including but not limited to implied warranties of merchantability,
			fitness for a particular purpose, or non-infringement.
		</span>
	</LegalSection>

	<Divider />

	<LegalSection title="7. Changes of These Terms">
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
			be subject to the exclusive jurisdiction of the courts located in Hudson County, New Jersey.
		</span>
	</LegalSection>

	<Divider />

	<LegalSection title="9. Contact Us">
		<span> Tiffany Noel Rae</span>
		<span>New Jersey, USA</span>
		<span>
			If you have any questions about these Terms, please use the contact form on our Website at
			books.itsnoelrae.com/contact.
		</span>
	</LegalSection>
</div>
