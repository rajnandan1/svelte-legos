<script lang="ts">
import type { HTMLButtonAttributes } from "svelte/elements";
import type { Snippet } from "svelte";
import { PrimaryButtonClassName } from "../tailwind";

interface Props extends HTMLButtonAttributes {
	children?: Snippet;
}

let { children, class: className = "", ...rest }: Props = $props();
</script>

<button {...rest} class="{PrimaryButtonClassName} {className}">
	{@render children?.()}
</button>
