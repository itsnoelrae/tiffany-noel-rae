<script lang="ts">
	import { page } from '$app/state';
	import ButtonLink from '#lib/components/button-link.svelte';
	import { toast } from '#lib/components/toast/toast.svelte.js';
	import Header from '#lib/prime/header.svelte';
	import IconButton from '#lib/prime/icon-button.svelte';
	import Link from '#lib/prime/link.svelte';

	interface Props {
		data: any;
		backLink: string;
		backText: string;
		shareable?: Boolean;
		draft?: boolean;
	}

	let { data, backLink, backText, shareable = false, draft = false }: Props = $props();

	const contentLink = (slug?: string) => `${backLink}/${slug}`;

	const shareLink = () => {
		navigator.clipboard.writeText(page.url.href);
		toast('Copied link to clipboard');
	};
</script>

<div
	class="flex w-full flex-col items-center gap-16 bg-amber-50 px-5 py-20 sm:px-10 md:px-30 lg:px-60"
>
	<div class="flex flex-col items-center gap-1">
		<Header text={data.meta.title} variant="primary" extraClasses="sm:text-center!" />
		{#if data.meta.description}
			<Header text={data.meta.description} variant="tertiary" />
		{/if}
		<span class="italic">{data.meta.date}</span>
	</div>
	{#if draft}
		<span class="text-red-800">
			Please note that this is a draft, and will definitely change before the final version.
		</span>
	{/if}
	<article class="prose max-w-none lg:prose-lg prose-p:my-3 prose-pre:whitespace-pre-wrap">
		<data.content />
	</article>
	<div class="flex flex-col items-center gap-8">
		<div class="flex w-80 sm:w-120">
			<div class="flex-1">
				<ButtonLink
					variant="ghost"
					href={contentLink(data.prevPost?.slug)}
					icon="back-arrow"
					disabled={data.prevPost == null}
					iconLeft={true}
					text="Previous"
					extraClasses="text-xs"
				/>
			</div>
			{#if shareable}
				<div class="flex flex-1 justify-center">
					<IconButton onclick={shareLink} icon="share" size="sm" />
				</div>
			{/if}
			<div class="flex flex-1 justify-end">
				<ButtonLink
					variant="ghost"
					href={contentLink(data.nextPost?.slug)}
					icon="next-arrow"
					disabled={data.nextPost == null}
					text="Next"
					extraClasses="text-xs"
				/>
			</div>
		</div>
		<Link text={backText} href={backLink} />
	</div>
</div>
