export enum Status {
	ideating = 'ideating',
	drafting = 'drafting',
	revising = 'revising',
	editing = 'editing',
	publishing = 'publishing',
	published = 'published'
}

type StatusProp = {
	status: Status;
	color: string;
	text: string;
};

export const StatusProps: Record<Status, StatusProp> = {
	ideating: {
		status: Status.ideating,
		color: '#A2F4FD', // cyan-200
		text: ''
	},
	drafting: {
		status: Status.drafting,
		color: '#CAD5E2', // slate-300
		text: ''
	},
	revising: {
		status: Status.revising,
		color: '#FFB86A', // orange-300
		text: ''
	},
	editing: {
		status: Status.editing,
		color: '#FF637E', // rose-400
		text: ''
	},
	publishing: {
		status: Status.publishing,
		color: '#FFDF20', // yellow-300
		text: ''
	},
	published: {
		status: Status.published,
		color: '#00C950', // green-500
		text: ''
	}
};
