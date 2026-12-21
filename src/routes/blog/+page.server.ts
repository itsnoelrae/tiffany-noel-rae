type Blog = {
	title: string;
	date: string;
	description: string;
	published: boolean;
	slug: string;
};

export async function load() {
	const paths = import.meta.glob('/src/posts/*.md', { eager: true });
	const blogs: Blog[] = [];

	for (const path in paths) {
		const file = paths[path] as { metadata: Omit<Blog, 'slug'> };
		const slug = path.split('/').at(-1)?.replace('.md', '');

		if (file && slug && file.metadata.published) {
			blogs.push({ ...file.metadata, slug });
		}
	}

	blogs.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

	return { blogs };
}
