import type { Status } from './types';

const normalizeTitle = (title: string) => title.toLowerCase().replaceAll(' ', '-');

export class Book {
	title: string;
	status: Status;
	href: string;
	normalized: string;
	order?: number;
	series?: string;
	summary?: string;

	constructor(title: string, status: Status, order?: number, series?: string, summary?: string) {
		this.title = title;
		this.status = status;
		this.summary = summary;
		this.order = order;
		this.series = series;
		this.normalized = normalizeTitle(title);
		this.href = `${this.series ? '/' + normalizeTitle(this.series) : '/'}/${this.normalized}`;
	}
}

export const Prisoner = new Book(
	'The Angel-Loving Prisoner',
	'drafting',
	1,
	'Reconnecting Realms',
	'Fyrzen gets assigned to a mission to reconcile relationships between the gods and elves after 3000 years. Desperate to prove herself, things go awry when she runs into Sarah, an angel who keeps calling herself a human.'
);
export const Flower = new Book(
	"The Fairies' Secret Flower",
	'drafting',
	2,
	'Reconnecting Realms',
	"Sarah decides to go to Fyrzen's home realm to save her cat. They run into a witch who harbors a dangerous secret. While exploring the dangerous forests of Petarria, they get caught in the middle of the conflict between two elven kingdoms."
);
export const Rider = new Book('The Wailing Sky Rider', 'planning', 3, 'Reconnecting Realms');
export const Tyrant = new Book('The Fiery Dragon Tyrant', 'planning', 3, 'Reconnecting Realms');
