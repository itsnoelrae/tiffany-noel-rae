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
		const feedback = String(data.get('feedback') ?? '')
			.trim()
			.slice(0, 5000);
		const sectionName = String(data.get('sectionName') ?? '')
			.trim()
			.slice(0, 100);

		if (!name || !feedback || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
			return fail(400, {
				error: 'Please fill in every field with a valid email.',
				name,
				email,
				feedback
			});
		}

		// link check
		const linkCount = (feedback.match(/(https?:\/\/|www\.)/gi) ?? []).length;
		if (linkCount > 2) {
			return fail(400, {
				error: 'Please remove some links and try again.',
				name,
				email,
				feedback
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
				subject: `${sectionName} feedback from ${name}`,
				text: `From: ${name} <${email}>\n\n${feedback}`
			})
		});

		if (!res.ok)
			return fail(502, {
				error: 'Could not send. Please try again.',
				name,
				email,
				feedback
			});
		return { success: true };
	}
};
