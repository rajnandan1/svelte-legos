export function focusAction<T extends HTMLElement>(node: T, value = true) {
	let stop: (() => void) | undefined;

	const destroy = () => {
		if (stop) stop();
	};

	const update = (value: boolean) => {
		destroy();

		if (value) {
			node.focus();
		} else {
			node.blur();
		}
	};

	update(value);

	return {
		update,
		destroy,
	};
}
