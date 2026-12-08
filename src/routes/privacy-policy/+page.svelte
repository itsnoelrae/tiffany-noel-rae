<script lang="ts">
	import Divider from '#lib/components/divider.svelte';
	import LegalPage from '#lib/components/legal/legal-page.svelte';
	import LegalSection from '#lib/components/legal/legal-section.svelte';
	import Link from '#lib/prime/link.svelte';
	import List from '#lib/prime/list.svelte';
</script>

<svelte:head>
	<title>Privacy Policy</title>
</svelte:head>

<LegalPage>
	<LegalSection title="Privacy Policy" isFirst={true}>
		<div class="flex flex-col">
			<span>books.itsnoelrae.com | itsnoelrae.com</span>
			<span>Effective Date: December 7, 2026</span>
		</div>
	</LegalSection>

	<Divider />

	<LegalSection title="Introduction">
		<span>
			Tiffany Noel Rae ("I", "me", "my", "we," "us," or "our") is committed to respecting your
			privacy. This privacy policy explains how we collect, use, and protect your personally
			identifiable information ("Personal Data") when you visit or interact with
			books.itsnoelrae.com, itsnoelrae.com, or any related subdomains (collectively, the "Website").
		</span>
		<span> We will only collect and use your Personal Data where: </span>
		<List
			listItems={[
				'we have lawful grounds to do so, including to comply with our legal obligations.',
				'we are performing a contract with you for our services.',
				'we have a legitimate interest in using your Personal Data and your interests and fundamental rights do not override those interests.'
			]}
		/>
		<span>
			This policy is effective as of December 7, 2026. We review our privacy practices on an ongoing
			basis and may update this policy from time to time. Please check this page periodically to
			ensure you are familiar with its current content.
		</span>
	</LegalSection>

	<Divider />

	<LegalSection title="1. Personal Data We Collect">
		<span>A. Information You Provide to Us</span>
		<span>
			We only collect Personal Data when you choose to interact with us in the following ways:
		</span>
		<span class="pl-5">
			Signing up for our newsletter or mailing list:
			<List listItems={['Email address', 'First name']} />
		</span>
		<span class="pl-5">
			Purchasing a book directly from us:
			<List
				listItems={[
					'Name',
					'Email address',
					'Shipping and billing address (for physical orders)',
					'Any information you voluntarily provide in a message or notes field',
					'Payment method choice (payment details are held securely by our payment processor and are never stored by us)'
				]}
			/>
		</span>
		<span class="pl-5">
			Completing our contact or media inquiries form:
			<List
				listItems={[
					'Name',
					'Email address',
					'Any information you voluntarily provide in the message field'
				]}
			/>
		</span>
		<span>B. Information Collected Automatically</span>
		<span>
			We automatically collect certain technical information when you visit the Website, such as
			your browser type, operating system, and internet service provider domain. This information is
			not linked to any Personal Data and is used solely to help us understand how our Website is
			being used.
		</span>
		<span>We may also collect data automatically through cookies.</span>
	</LegalSection>

	<Divider />

	<LegalSection title="2. How We Use Your Personal Data">
		<span>We will only use your Personal Data when the law allows us to. We use it to:</span>
		<List
			listItems={[
				'Process and manage your purchases and use of our Website.',
				'Respond to your questions, comments, and requests.',
				'Send you newsletter communications and updates about new releases, events, and offers, where you have opted in to receive them.',
				'Improve our Website and services through analysis of usage information.'
			]}
		/>
	</LegalSection>

	<Divider />

	<LegalSection title="3. Sharing Your Personal Data">
		<span>
			We take your privacy seriously and do not sell your Personal Data. We will not share your
			Personal Data with third parties except as follows:
		</span>
		<List
			listItems={[
				'With service providers who assist us in operating the Website and fulfilling orders (such as our payment processor and email platform), solely as necessary to provide those services.',
				'As required by law or to protect our legal rights.'
			]}
		/>
		<span>
			All third parties with whom we share Personal Data are required to maintain appropriate data
			privacy safeguards.
		</span>
	</LegalSection>

	<Divider />

	<LegalSection title="4. Your Privacy Rights">
		<span>
			Depending on your location, you may have certain rights regarding your Personal Data. These
			may include the right to:
		</span>
		<List
			listItems={[
				'Access the Personal Data we hold about you.',
				'Request correction of inaccurate Personal Data.',
				'Request deletion of your Personal Data.',
				'Object to or request restriction of the processing of your Personal Data.',
				'Withdraw any consent you have previously given.',
				'Express concerns about how your Personal Data is used.'
			]}
		/>
		<span>
			For residents of the European Union, these rights are provided under the EU General Data
			Protection Regulation (GDPR) (EU) 2016/679. Tiffany Noel Rae acts as the "data controller" for
			the purposes of the GDPR.
		</span>
		<span>
			For residents of California, you may have additional rights under the California Consumer
			Privacy Act (CCPA), including the right to know what Personal Data we collect, the right to
			request deletion, and the right to opt out of the sale of your Personal Data. We do not sell
			your Personal Data.
		</span>
		<span>
			For residents of other US states with applicable data privacy laws, we are committed to
			honoring your rights as required by law.
		</span>
		<span>
			To exercise any of these rights, please contact us using the <Link
				href="/contact"
				text="contact form"
			/> on our Website.
		</span>
	</LegalSection>

	<Divider />

	<LegalSection title="5. Keeping Your Personal Data Secure">
		<span>
			We implement appropriate technical and organizational measures to protect your Personal Data
			against unauthorized access, accidental loss, destruction, or damage. Our payment processing
			is handled entirely by our payment processor, and we do not store payment card details on our
			systems.
		</span>
	</LegalSection>

	<Divider />

	<LegalSection title="6. How Long We Retain Your Personal Data">
		<span>
			We retain your Personal Data only for as long as necessary to fulfill the purposes for which
			it was collected, or as required by law. We review the data we hold at regular intervals and
			permanently delete or anonymize any data that is no longer necessary.
		</span>
	</LegalSection>

	<Divider />

	<LegalSection title="7. Children">
		<span>
			This Website and our services are intended for adults. We do not knowingly collect Personal
			Data from children under the age of 13. If you are under 13, please do not provide us with any
			Personal Data. If we become aware that we have inadvertently collected Personal Data from a
			child under 13, we will delete it promptly.
		</span>
	</LegalSection>

	<Divider />

	<LegalSection title="8. Change of Purpose">
		<span>
			We will only use your Personal Data for the purposes for which it was collected. If we need to
			use it for a different purpose, we will notify you and explain the legal basis for doing so.
		</span>
	</LegalSection>

	<Divider />

	<LegalSection title="9. Contact Us">
		<div class="flex flex-col">
			<span>Tiffany Noel Rae</span>
			<span>New Jersey, USA</span>
		</div>
		<span>
			To contact us with any questions or concerns regarding this privacy policy or your Personal
			Data, please use the contact form on our Website at
			<Link href="/contact" text="books.itsnoelrae.com/contact" />.
		</span>
	</LegalSection>
</LegalPage>
