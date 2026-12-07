import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	RESEND_API_KEY: {},
	KIT_API_KEY: {},
	KIT_FORM_ID: {}
});
