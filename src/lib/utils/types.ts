export type Size = 'small' | 'medium' | 'large' | 'xlarge';
export type ButtonType = 'primary' | 'secondary' | 'ghost';
export type Status = 'planning' | 'drafting' | 'revising' | 'finalizing' | 'published';

export type ImageProps = {
	src: string;
	alt: string;
	size?: Size;
};

export type FAQ = {
	question: string;
	answer: string;
};
