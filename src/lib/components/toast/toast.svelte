<script lang="ts">
	import type { ClassValue } from 'svelte/elements';
	import { fade, fly } from 'svelte/transition';
	import Icon from '#lib/prime/icon.svelte';
	import { dismiss, getToasts, ToastVariant } from './toast.svelte.ts';

	const toasts = getToasts();

	interface ToastDetails {
		color: ClassValue;
		icon: string;
	}

	const variants: Record<ToastVariant, ToastDetails> = {
		[ToastVariant.Info]: { color: 'text-blue-500', icon: 'info' },
		[ToastVariant.Success]: { color: 'text-green-500', icon: 'check-circle' },
		[ToastVariant.Error]: { color: 'text-red-500', icon: 'close-circle' }
	};
</script>

{#each toasts as toast (toast.id)}
	<div
		in:fly={{ x: -64, duration: 300 }}
		out:fade={{ duration: 300 }}
		class="fixed top-18 left-6 z-999 flex items-center gap-2 rounded-lg bg-white px-4 py-1 shadow-lg"
	>
		<div class="flex items-center gap-1">
			<Icon name={variants[toast.variant].icon} size="sm" class={variants[toast.variant].color} />
			<span>{toast.message}</span>
		</div>
		<button onclick={() => dismiss(toast.id)} class="hover:text-primary cursor-pointer">
			<Icon name="close" size="sm" />
		</button>
	</div>
{/each}
