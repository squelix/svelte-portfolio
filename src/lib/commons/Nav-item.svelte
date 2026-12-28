<script lang="ts">
	import { page } from '$app/state';
	import { isBaseRouteActive } from '#lib/routing.js';
	import { ENTER_KEY } from '#lib/utils/keys.js';
	import { getI18n } from '#translations';

	const i18n = getI18n();

	type Props = {
		label: string;
		link: string;
		route: string | undefined;
		last: boolean;
		beforeLast: boolean;
		closeMenu: () => void;
	};

	let { label, link, route, last, beforeLast, closeMenu }: Props = $props();

	const keydown = ({ code }: KeyboardEvent): void => {
		if (code === ENTER_KEY) {
			closeMenu();
		}
	};
</script>

<!-- eslint-disable svelte/no-navigation-without-resolve -->

<li class={['item', { 'item--last': last, 'item--before-last': beforeLast }]}>
	<a
		class={[
			'item__link underline-link',
			{
				'underline-link--selected': isBaseRouteActive(page.url.pathname, {
					lang: i18n.locale!,
					route: link
				})
			}
		]}
		href={`/${i18n.locale}${route ?? ''}`}
		onclick={closeMenu}
		onkeydown={keydown}
	>
		{label}
	</a>
</li>

<style>
	.item__link {
		display: block;
		padding: 1.0625rem;
		border-bottom: 1px solid var(--lines);
		color: var(--secondary-4);
		transition: color var(--transition-duration) var(--transition-easing);

		&:focus {
			outline-offset: -10px;
		}
	}

	@media (width >= 1181px) {
		.item__link {
			border-bottom: none;
			border-left: 1px solid var(--lines);
			padding: calc(1.0625rem - 2px) 1.9375rem;
		}

		.item--before-last .item__link {
			border-right: 1px solid var(--lines);
		}

		.item--last {
			margin-left: auto;

			.item__link {
				padding: calc(1.0625rem - 2px) 1.375rem;
			}
		}
	}
</style>
