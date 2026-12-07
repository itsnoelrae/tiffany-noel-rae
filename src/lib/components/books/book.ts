import PrisonerCover from '#lib/assets/prisoner/prisoner_cover.png';
import ComingSoon from '#lib/assets/coming_soon.png';
import { Status } from '#lib/utils/status.ts';
import { normalizeName } from '#lib/utils/utils.ts';
import { ReconnectingRealms, type Series } from './series';

export class Book {
	title: string;
	status: Status;
	coverSrc: string;

	// for aesthetics
	topColor: string;
	bottomColor: string;

	order?: number;
	series?: Series;
	hook?: string;
	summary?: string;
	normalized: string;
	alt?: string;
	href: string;

	constructor(
		title: string,
		status: Status,
		coverSrc: string,
		topColor: string, // from color i.e. from-color-value
		bottomColor: string, // to color i.e. to-color-value
		order?: number,
		series?: Series,
		hook?: string,
		summary?: string
	) {
		this.title = title;
		this.status = status;
		this.coverSrc = coverSrc;
		this.topColor = topColor;
		this.bottomColor = bottomColor;
		this.order = order;
		this.series = series;
		this.hook = hook;
		this.summary = summary;
		this.normalized = normalizeName(title);
		this.href = `${this.series ? normalizeName(this.series.href) : ''}/${this.normalized}`;
	}
}

export const Prisoner = new Book(
	'The Angel-Loving Prisoner',
	Status.revising,
	PrisonerCover,
	'to-fuchsia-300',
	'from-indigo-900',
	1,
	ReconnectingRealms,
	'What would you do after discovering a 3000-year-old secret?',
	'Fyrzen gets assigned to a mission to reconcile relationships between the gods and elves after three millenia. Desperate to prove herself, Fyrzen prepares for everything but running into Sarah, an angel who keeps calling herself a human.'
);
export const Flower = new Book(
	"The Fairies' Secret Flower",
	Status.drafting,
	ComingSoon,
	'to-lime-400',
	'from-green-800',
	2,
	ReconnectingRealms,
	'How far would you go to save a loved one?',
	"Sarah's cat is diagnosed with a terminal illness. Her only hope to save him is to go to Fyrzen's home realm. Running into a witch harboring a dangerous secret sends them into the dangerous forests of Petarria, in the middle of two fighting elven kingdoms."
);
export const Rider = new Book(
	'The Wailing Sky Rider',
	Status.ideating,
	ComingSoon,
	'to-cyan-300',
	'from-teal-900',
	3,
	ReconnectingRealms,
	'Ideating...'
);
export const Tyrant = new Book(
	'The Fiery Dragon Tyrant',
	Status.ideating,
	ComingSoon,
	'to-orange-400',
	'from-red-900',
	4,
	ReconnectingRealms,
	'Ideating...'
);

const books = [Prisoner, Flower, Rider, Tyrant];
export const getBooksInSeries = (seriesName: string) =>
	books.filter((book) => book.series?.name == seriesName);
