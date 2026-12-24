import type { Blog } from './blog';

export async function load() {
	const paths = import.meta.glob('/src/content/blogs/*.md', { eager: true });
	const blogs: Blog[] = [];

	for (const path in paths) {
		const file = paths[path] as { metadata: Omit<Blog, 'slug'> };
		const slug = path.split('/').at(-1)?.replace('.md', '');

		const releaseDate = new Date(`${file.metadata.date}T17:00:00-05:00`);

		if (file && slug && new Date() >= releaseDate) {
			blogs.push({ ...file.metadata, slug });
		}
	}

	blogs.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

	return { blogs };
}
