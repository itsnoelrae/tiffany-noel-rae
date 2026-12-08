export enum Status {
	ideating = 'Ideating',
	drafting = 'Drafting',
	revising = 'Revising',
	editing = 'Editing',
	publishing = 'Publishing',
	published = 'Published'
}

export type StatusProp = {
	bgColor: string;
	textColor: string;
	text: string;
};

export const StatusProps: Record<Status, StatusProp> = {
	Ideating: {
		bgColor: 'bg-cyan-200',
		textColor: 'text-cyan-700',
		text: 'Still brainstorming...'
	},
	Drafting: {
		bgColor: 'bg-slate-300',
		textColor: 'text-slate-700',
		text: 'The book is being written!'
	},
	Revising: {
		bgColor: 'bg-orange-300',
		textColor: 'text-orange-800',
		text: 'Big picture changes and revisions'
	},
	Editing: {
		bgColor: 'bg-rose-400',
		textColor: 'text-rose-700',
		text: 'Nitpicking line by line...'
	},
	Publishing: {
		bgColor: 'bg-yellow-300',
		textColor: 'text-yellow-600',
		text: 'Sign up for the newsletter for updates'
	},
	Published: {
		bgColor: 'bg-green-300',
		textColor: 'text-green-700',
		text: 'Available to purchase now!'
	}
};
