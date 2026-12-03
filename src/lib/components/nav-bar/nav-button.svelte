<script lang="ts">
	interface Props {
		text: string;
		href: string;
	}
	const { text, href }: Props = $props();
</script>

<a {href}>{text}</a>
