<script lang="ts">
	import { StatusProps } from '#lib/utils/status.ts';
	import type { Book } from './book';

	interface Props {
		book: Book;
	}
	const { book }: Props = $props();

	const statusProps = $derived(StatusProps[book.status]);
</script>

<div class={`flex justify-center py-2 ${statusProps.bgColor} ${statusProps.textColor}`}>
	<span>Status: {book.status} - {statusProps.text}</span>
</div>
