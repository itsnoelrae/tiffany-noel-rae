<script lang="ts">
	import { page } from '$app/state';
	import ButtonLink from '#lib/components/button-link.svelte';
	import { toast } from '#lib/components/toast/toast.svelte.js';
	import Header from '#lib/prime/header.svelte';
	import IconButton from '#lib/prime/icon-button.svelte';
	import Link from '#lib/prime/link.svelte';
	import type { Content } from './content';

	interface Props {
		content: Content;
	}

	let { content } = $props();

	const blogLink = (slug?: string) => `/blog/${slug}`;

	const shareLink = () => {
		navigator.clipboard.writeText(page.url.href);
		toast('Copied link to clipboard');
	};
</script>

<div
	class="flex w-full flex-col items-center gap-16 bg-amber-50 px-5 py-20 sm:px-10 md:px-30 lg:px-60"
>
	<div class="flex flex-col items-center gap-1">
		<Header text={content.meta.title} variant="primary" extraClasses="sm:text-center!" />
		<Header text={content.meta.description} variant="tertiary" />
		<span class="italic">{content.meta.date}</span>
	</div>
	<article class="prose max-w-none lg:prose-lg prose-p:my-3 prose-pre:whitespace-pre-wrap">
		<content.content />
	</article>
	<div class="flex flex-col items-center gap-8">
		<div class="flex gap-15">
			<ButtonLink
				variant="ghost"
				href={blogLink(content.prevPost?.slug)}
				icon="back-arrow"
				disabled={content.prevPost == null}
				iconLeft={true}
				text="Previous"
				extraClasses="text-xs"
			/>
			<IconButton onclick={shareLink} icon="share" size="sm" />
			<ButtonLink
				variant="ghost"
				href={blogLink(content.nextPost?.slug)}
				icon="next-arrow"
				disabled={content.nextPost == null}
				text="Next"
				extraClasses="text-xs"
			/>
		</div>
		<Link text="Go back to Blog" href="/blog" />
	</div>
</div>
