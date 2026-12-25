import { fail } from '@sveltejs/kit';
import { RESEND_API_KEY } from '$app/env/private';
import type { Actions } from './$types';

export const actions: Actions = {
	send: async ({ request }) => {
		const data = await request.formData();
		if (data.get('website')) return { success: true }; // honeypot

		const name = String(data.get('name') ?? '')
			.replace(/[\r\n]+/g, ' ')
			.trim()
			.slice(0, 100);
		const email = String(data.get('email') ?? '')
			.trim()
			.slice(0, 200);
		const message = String(data.get('message') ?? '')
			.trim()
			.slice(0, 5000);

		console.log(name, email, message);

		if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
			return fail(400, {
				error: 'Please fill in every field with a valid input.',
				name,
				email,
				message
			});
		}

		// link check
		const linkCount = (message.match(/(https?:\/\/|www\.)/gi) ?? []).length;
		if (linkCount > 2) {
			return fail(400, {
				error: 'Please remove some links and try again.',
				name,
				email,
				message
			});
		}

		const res = await fetch('https://api.resend.com/emails', {
			method: 'POST',
			headers: {
				Authorization: `Bearer ${RESEND_API_KEY}`,
				'Content-Type': 'application/json'
			},
			body: JSON.stringify({
				from: 'Website Contact <contact@itsnoelrae.com>',
				to: 'itsnoelrae@gmail.com',
				reply_to: email,
				subject: `New message from ${name}`,
				text: `From: ${name} <${email}>\n\n${message}`
			})
		});

		if (!res.ok)
			return fail(502, {
				error: 'Could not send. Please try again.',
				name,
				email,
				message
			});
		return { success: true };
	}
};
