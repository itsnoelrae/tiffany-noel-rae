<script lang="ts">
	import ButtonLink from '#lib/components/button-link.svelte';
	import Header from '#lib/prime/header.svelte';
	import Link from '#lib/prime/link.svelte';

	let { data } = $props();

	const blogLink = (slug?: string) => `/blog/${slug}`;
</script>

<div
	class="flex w-full flex-col items-center gap-16 bg-amber-50 px-5 py-20 sm:px-10 md:px-30 lg:px-60"
>
	<div class="flex flex-col items-center gap-1">
		<Header text={data.meta.title} variant="primary" extraClasses="sm:text-center!" />
		<span class="italic">{data.meta.date}</span>
	</div>
	<article class="prose max-w-none lg:prose-lg prose-p:my-3 prose-pre:whitespace-pre-wrap">
		<data.content />
	</article>
	<div class="flex flex-col items-center gap-8">
		<div class="flex gap-40">
			<ButtonLink
				variant="ghost"
				href={blogLink(data.prevPost?.slug)}
				icon="back-arrow"
				disabled={data.prevPost == null}
				iconLeft={true}
				text="Previous"
				extraClasses="text-xs"
			/>
			<ButtonLink
				variant="ghost"
				href={blogLink(data.nextPost?.slug)}
				icon="next-arrow"
				disabled={data.nextPost == null}
				text="Next"
				extraClasses="text-xs"
			/>
		</div>
		<Link text="Go back to Blog" href="/blog" />
	</div>
</div>
