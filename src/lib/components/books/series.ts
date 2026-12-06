import { normalizeName } from '#lib/utils/utils.ts';

export class Series {
	name: string;
	hook: string;
	href: string;

	constructor(name: string, hook: string) {
		this.name = name;
		this.hook = hook;
		this.href = `/${normalizeName(this.name)}`;
	}
}

export const ReconnectingRealms = new Series(
	'Reconnecting Realms',
	"Remembering humanity's lost history."
);
