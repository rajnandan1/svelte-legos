# Svelte Legos (Svelte 5)

Collection of essential Svelte Composition Utilities - **Updated for Svelte 5**

> ⚠️ **This is a Svelte 5 fork** of the original [svelte-legos](https://github.com/ankurrsinghal/svelte-legos) by [@ankurrsinghal](https://github.com/ankurrsinghal). The original repository is no longer being maintained, so I have created this fork to keep the library up-to-date with Svelte 5 and its new runes-based reactivity system.

<br>

## 🚀 Features

- 🎪 [**Interactive docs & demos**](https://rajnandan1.github.io/svelte-legos)
- ⚡ **Fully tree shakeable**: Only take what you want
- 🦾 **Type Strong**: Written in [TypeScript](https://www.typescriptlang.org/), with [TS Docs](https://github.com/microsoft/tsdoc)
- 🔋 **SSR Friendly**
- 🔩 **Flexible**: Configurable event filters and targets
- ✨ **Svelte 5 Ready**: Uses runes (`$state`, `$derived`, `$effect`) and modern Svelte 5 patterns

## 🦄 Usage

```svelte
<script lang="ts">
import { counterStore } from "@rajnandan1/svelte-legos";

const { counter, inc, dec, set, reset } = counterStore();
</script>

<button onclick={() => inc()}>Increment</button>

{counter}

<button onclick={() => dec()}>Decrement</button>
```

```svelte
<script lang="ts">
import { clickOutsideAction } from "@rajnandan1/svelte-legos";

let hidden = $state(false);

function handleClickOutside() {
	hidden = !hidden;
}
</script>

<div class="modal" use:clickOutsideAction onclickoutside={handleClickOutside}></div>
```

Refer to [functions list](https://rajnandan1.github.io/svelte-legos/guides) or [documentation](https://rajnandan1.github.io/svelte-legos) for more details.

## 📦 Install

```bash
npm i @rajnandan1/svelte-legos
```

## Local setup

```bash
npm install
npm run start:dev
```

## 🌸 Thanks

This project is a fork of [svelte-legos](https://github.com/ankurrsinghal/svelte-legos) by [@ankurrsinghal](https://github.com/ankurrsinghal).

The original project was heavily inspired by:

- [vueuse/vueuse](https://github.com/vueuse/vueuse)
- [streamich/react-use](https://github.com/streamich/react-use)
- [u3u/vue-hooks](https://github.com/u3u/vue-hooks)
- [logaretm/vue-use-web](https://github.com/logaretm/vue-use-web)
- [kripod/react-hooks](https://github.com/kripod/react-hooks)

## License

[MIT](LICENSE.md)
