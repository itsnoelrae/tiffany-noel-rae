export type Size = 'sm' | 'md' | 'lg' | 'xl';
export type ButtonType = 'primary' | 'secondary' | 'ghost';

export type ImageProps = {
	src: string;
	alt: string;
	size?: Size;
};

export type FAQ = {
	question: string;
	answer: string;
};
