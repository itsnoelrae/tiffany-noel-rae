<script lang="ts">
	import Icon from '#lib/prime/icon.svelte';

	interface Props {
		href: string;
		icon: string;
		disabled?: boolean;
	}
	const { href, icon, disabled = false }: Props = $props();
</script>

{#if disabled}
	<Icon name={icon} class="text-gray-300 hover:cursor-not-allowed" />
{:else}
	<a {href}>
		<Icon name={icon} />
	</a>
{/if}
