import type { Content } from '#lib/components/content/content.ts';

export async function load() {
	const paths = import.meta.glob('/src/content/newsletter/*.md', { eager: true });
	const contents: Content[] = [];

	for (const path in paths) {
		const file = paths[path] as { metadata: Omit<Content, 'slug'> };
		const slug = path.split('/').at(-1)?.replace('.md', '');

		const releaseDate = new Date(`${file.metadata.date}T17:00:00-05:00`);

		if (file && slug && new Date() >= releaseDate) {
			contents.push({ ...file.metadata, slug });
		}
	}

	contents.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

	return { contents };
}
