import { error } from '@sveltejs/kit';

export async function load({ params, parent }) {
	try {
		const { contents } = await parent();
		const currentIndex = contents.findIndex((b) => b.slug === params.slug);

		const chapter = await import(`../../../newsletter/chapters/${params.slug}.md`);

		const nextPost = currentIndex > 0 ? contents[currentIndex - 1] : null;
		const prevPost = currentIndex < contents.length - 1 ? contents[currentIndex + 1] : null;

		return {
			content: chapter.default,
			meta: chapter.metadata,
			nextPost,
			prevPost
		};
	} catch {
		error(404, `Could not find ${params.slug}`);
	}
}
