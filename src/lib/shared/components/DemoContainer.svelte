<script lang="ts">
	interface Props {
		children?: import('svelte').Snippet;
	}

	let { children }: Props = $props();
</script>

<div class="mt-8 border border-black p-4 rounded-md bg-slate-100">
	{@render children?.()}
</div>
