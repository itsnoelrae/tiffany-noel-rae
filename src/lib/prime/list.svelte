<script lang="ts">
	interface Props {
		listItems: string[];
	}
	const { listItems }: Props = $props();
</script>

<ul class="list-disc pl-5">
	{#each listItems as item}
		<li>{item}</li>
	{/each}
</ul>
