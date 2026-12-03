import type { Status } from '#lib/utils/types.ts';
import { normalizeName } from '#lib/utils/utils.ts';
import { ReconnectingRealms, type Series } from './series';

export class Book {
	title: string;
	status: Status;
	order?: number;
	series?: Series;
	hook?: string;
	summary?: string;
	normalized: string;
	src?: string;
	href: string;

	constructor(
		title: string,
		status: Status,
		order?: number,
		series?: Series,
		hook?: string,
		summary?: string,
		src?: string
	) {
		this.title = title;
		this.status = status;
		this.order = order;
		this.series = series;
		this.hook = hook;
		this.summary = summary;
		this.normalized = normalizeName(title);
		this.href = `${this.series ? normalizeName(this.series.href) : ''}/${this.normalized}`;
		this.src = src;
	}
}

export const Prisoner = new Book(
	'The Angel-Loving Prisoner',
	'drafting',
	1,
	ReconnectingRealms,
	'What would you do after discovering a 3000-year-old secret?',
	'Fyrzen gets assigned to a mission to reconcile relationships between the gods and elves after three millenia. Desperate to prove herself, Fyrzen prepares for everything but running into Sarah, an angel who keeps calling herself a human.'
);
export const Flower = new Book(
	"The Fairies' Secret Flower",
	'drafting',
	2,
	ReconnectingRealms,
	'How far would you go to save a loved one?',
	"Sarah decides to go to Fyrzen's home realm to save her cat. They run into a witch who harbors a dangerous secret and sends them into the dangerous forests of Petarria, in the middle of two fighting elven kingdoms."
);
export const Rider = new Book('The Wailing Sky Rider', 'planning', 3, ReconnectingRealms);
export const Tyrant = new Book('The Fiery Dragon Tyrant', 'planning', 3, ReconnectingRealms);
