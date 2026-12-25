import { error } from '@sveltejs/kit';

export async function load({ params, parent }) {
	try {
		const { contents } = await parent();
		const currentIndex = contents.findIndex((b) => b.slug === params.slug);

		const content = await import(`../../../content/newsletter/${params.slug}.md`);

		const prevPost = currentIndex > 0 ? contents[currentIndex - 1] : null;
		const nextPost = currentIndex < contents.length - 1 ? contents[currentIndex + 1] : null;

		return {
			content: content.default,
			meta: content.metadata,
			nextPost,
			prevPost
		};
	} catch {
		error(404, `Could not find ${params.slug}`);
	}
}
