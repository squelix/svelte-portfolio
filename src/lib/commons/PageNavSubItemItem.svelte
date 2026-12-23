<script lang="ts">
	import { page } from '$app/state';
	import Markdown from '#icons/markdown.svg?raw';
	import { getRoute, isRouteActive } from '#lib/routing.js';
	import Icon from '#lib/SvgIcon.svelte';
	import { getI18n } from '#translations';

	import type { PageNavItemInterface } from '#models/page-nav-item.interface.js';

	const i18n = getI18n();

	type Props = {
		item: PageNavItemInterface;
		ariaHidden: boolean;
	};

	let { item, ariaHidden }: Props = $props();
</script>

<!-- eslint-disable svelte/no-navigation-without-resolve -->

<li class="page-nav-sub-item-item">
	{#if item.link}
		<a
			class={[
				'page-nav-sub-item-item__link',
				{
					'page-nav-sub-item-item__link--active': isRouteActive(page.url.pathname, {
						route: item.link,
						lang: i18n.locale!
					})
				}
			]}
			href={getRoute(i18n.locale!, item.link)}
			aria-label={item.ariaLabel
				? item.ariaLabel.params
					? i18n.t(item.ariaLabel.key, item.ariaLabel.params)
					: i18n.t(item.ariaLabel.key)
				: undefined}
			aria-hidden={ariaHidden}
			tabindex={ariaHidden ? -1 : undefined}
		>
			<span class="page-nav-sub-item-item__link__icon">
				<Icon data={Markdown} width="100%" />
			</span>
			{#if item.labelKey && !item.label}
				{i18n.t(item.labelKey)}
			{/if}
			{#if item.label && !item.labelKey}
				{item.label}
			{/if}
		</a>
	{:else if item.href}
		<a
			class="page-nav-sub-item-item__link"
			href={item.href}
			aria-label={item.ariaLabel?.key
				? item.ariaLabel.params
					? i18n.t(item.ariaLabel.key, item.ariaLabel.params)
					: i18n.t(item.ariaLabel.key)
				: undefined}
			aria-hidden={ariaHidden}
			tabindex={ariaHidden ? -1 : undefined}
		>
			<span class="page-nav-sub-item-item__link__icon">
				<Icon data={Markdown} width="100%" />
			</span>
			{#if item.labelKey && !item.label}
				{i18n.t(item.labelKey)}
			{/if}
			{#if item.label && !item.labelKey}
				{item.label}
			{/if}
		</a>
	{:else}
		<p>
			{#if item.labelKey && !item.label}
				{i18n.t(item.labelKey)}
			{/if}
			{#if item.label && !item.labelKey}
				{item.label}
			{/if}
		</p>
	{/if}
</li>

<style lang="scss">
	@use '$styles/lib/mixins/link' as link;
	@use '$styles/lib/mixins/font' as font;

	.page-nav-sub-item-item {
		@include font.fontWeight(400);

		& {
			font-size: 1rem;
			line-height: 1.3125;
		}

		&__link {
			@include link.link(var(--accent-1), 0, var(--secondary-4));

			&--active {
				@include link.linkSelected(var(--accent-1), 0, var(--secondary-4));

				& {
					color: var(--secondary-4);
				}
			}

			&__icon {
				display: inline-flex;
				width: 1.0137rem;
				height: 0.9125rem;
				color: #81a1c1;
			}
		}
	}
</style>
