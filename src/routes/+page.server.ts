import { fail } from '@sveltejs/kit';
import { KIT_API_KEY, KIT_FORM_ID } from '$app/env/private';
import type { Actions } from './$types';

const headers = {
	'Content-Type': 'application/json',
	'X-Kit-Api-Key': KIT_API_KEY
};

export const actions: Actions = {
	subscribe: async ({ request }) => {
		const data = await request.formData();
		if (data.get('website')) return { success: true }; // honeypot

		const firstName = String(data.get('first_name') ?? '')
			.replace(/[\r\n]+/g, ' ')
			.trim()
			.slice(0, 100);
		const email = String(data.get('email') ?? '')
			.trim()
			.slice(0, 200);

		if (!firstName || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
			return fail(400, { error: 'Enter your first name and a valid email.', firstName, email });
		}

		const created = await fetch('https://api.kit.com/v4/subscribers', {
			method: 'POST',
			headers,
			body: JSON.stringify({ email_address: email, first_name: firstName, state: 'inactive' })
		});
		if (!created.ok)
			return fail(502, { error: 'Something went wrong. Try again.', firstName, email });

		const added = await fetch(`https://api.kit.com/v4/forms/${KIT_FORM_ID}/subscribers`, {
			method: 'POST',
			headers,
			body: JSON.stringify({ email_address: email })
		});
		if (!added.ok) console.error('Kit add to form failed:', added.status, await added.text());

		return { success: true };
	}
};
