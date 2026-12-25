import { error } from '@sveltejs/kit';

export async function load({ params, parent }) {
	try {
		const { blogs } = await parent();
		const currentIndex = blogs.findIndex((b) => b.slug === params.slug);

		const blog = await import(`../../../content/blogs/${params.slug}.md`);

		const nextPost = currentIndex > 0 ? blogs[currentIndex - 1] : null;
		const prevPost = currentIndex < blogs.length - 1 ? blogs[currentIndex + 1] : null;

		return {
			content: blog.default,
			meta: blog.metadata,
			nextPost,
			prevPost
		};
	} catch {
		error(404, `Could not find ${params.slug}`);
	}
}
