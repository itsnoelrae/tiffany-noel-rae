<script lang="ts">
	interface Props {
		text: string;
		link: string;
	}
	const { text, link }: Props = $props();
</script>

<a href={link}>{text}</a>
