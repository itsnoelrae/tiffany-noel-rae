import type { Chapter } from './chapter';

export async function load() {
	const paths = import.meta.glob('/src/content/chapters/*.md', { eager: true });
	const chapters: Chapter[] = [];

	for (const path in paths) {
		const file = paths[path] as { metadata: Omit<Chapter, 'slug'> };
		const slug = path.split('/').at(-1)?.replace('.md', '');

		const releaseDate = new Date(`${file.metadata.date}T17:00:00-05:00`);

		if (file && slug && new Date() >= releaseDate) {
			chapters.push({ ...file.metadata, slug });
		}
	}

	chapters.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

	return { chapters };
}
