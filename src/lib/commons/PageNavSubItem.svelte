<script lang="ts">
	import { page } from '$app/state';
	import Folder from '#icons/folder.svg?raw';
	import Chevron from '#icons/list-chevron-2.svg?raw';
	import PageNavSubItemItem from '#lib/commons/PageNavSubItemItem.svelte';
	import { getRoute, isRouteActive } from '#lib/routing.js';
	import Icon from '#lib/SvgIcon.svelte';
	import { ENTER_KEY } from '#lib/utils/keys.js';
	import { getNavState } from '#stores/nav.js';
	import { getI18n } from '#translations';

	import type { PageNavItemInterface } from '#models/page-nav-item.interface.js';

	const i18n = getI18n();
	const { subNavItemOpened, subNavItemSelected } = getNavState();

	type Props = {
		item: PageNavItemInterface;
		index: number;
		ariaHidden: boolean;
	};

	let { item, index, ariaHidden }: Props = $props();

	const setSelectedItem = (itemId: string) => {
		if (itemId !== $subNavItemSelected) {
			subNavItemSelected.set(itemId);
		}

		if (itemId === $subNavItemOpened) {
			subNavItemOpened.set(undefined);
		} else {
			subNavItemOpened.set(itemId);
		}
	};

	const selectItem = (): void => {
		setSelectedItem(item.id);
	};

	const keydown = (event: KeyboardEvent): void => {
		if (event.code === ENTER_KEY) {
			selectItem();
			event.preventDefault();
			event.stopPropagation();
		}
	};
</script>

<!-- eslint-disable svelte/no-navigation-without-resolve -->

<li class="page-nav-sub-item">
	{#if (item.items || []).length > 0}
		<button
			type="button"
			class={[
				'btn-clean page-nav-sub-item__button',
				{ 'page-nav-sub-item__button--expanded': $subNavItemOpened === item.id }
			]}
			aria-expanded={$subNavItemOpened === item.id}
			onclick={selectItem}
			onkeydown={keydown}
			tabindex={ariaHidden ? -1 : undefined}
			aria-hidden={ariaHidden}
		>
			<span
				class={[
					'page-nav-sub-item__button__icon-chevron',
					{ 'page-nav-sub-item__button__icon-chevron--expanded': $subNavItemOpened === item.id }
				]}
			>
				<Icon data={Chevron} width="100%" />
			</span>
			<span
				class={`page-nav-sub-item__button__icon-folder page-nav-sub-item__button__icon-folder--${index}`}
			>
				<Icon data={Folder} width="100%" />
			</span>
			<span class="page-nav-sub-item__button__text">
				{#if item.labelKey && !item.label}
					{i18n.t(item.labelKey)}
				{/if}
				{#if item.label && !item.labelKey}
					{item.label}
				{/if}
			</span>
		</button>
		<ul class="page-nav-sub-item__sub-items" aria-hidden={$subNavItemOpened !== item.id}>
			{#each item.items || [] as subItem (subItem.id)}
				<PageNavSubItemItem
					item={subItem}
					ariaHidden={$subNavItemOpened !== item.id || ariaHidden}
				/>
			{/each}
		</ul>
	{:else if item.link}
		<a
			class={[
				'page-nav-sub-item__link',
				{
					'page-nav-sub-item__link--icon': !!item.icon,
					'page-nav-sub-item__link--active': isRouteActive(page.url.pathname, {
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
			{#if item.icon}
				<span class="page-nav-sub-item__link__icon">
					<Icon data={item.icon} width="100%" />
				</span>
			{/if}
			{#if item.labelKey && !item.label}
				<span class="page-nav-sub-item__link__label">
					{i18n.t(item.labelKey)}
				</span>
			{/if}
			{#if item.label && !item.labelKey}
				<span class="page-nav-sub-item__link__label">
					{item.label}
				</span>
			{/if}
		</a>
	{:else if item.href}
		<a
			class={['page-nav-sub-item__link', { 'page-nav-sub-item__link--icon': !!item.icon }]}
			href={item.href}
			aria-label={item.ariaLabel
				? item.ariaLabel.params
					? i18n.t(item.ariaLabel.key, item.ariaLabel.params)
					: i18n.t(item.ariaLabel.key)
				: undefined}
			aria-hidden={ariaHidden}
			tabindex={ariaHidden ? -1 : undefined}
		>
			{#if item.icon}
				<span class="page-nav-sub-item__link__icon">
					<Icon data={item.icon} width="100%" />
				</span>
			{/if}
			{#if item.labelKey && !item.label}
				<span class="page-nav-sub-item__link__label">
					{i18n.t(item.labelKey)}
				</span>
			{/if}
			{#if item.label && !item.labelKey}
				<span class="page-nav-sub-item__link__label">
					{item.label}
				</span>
			{/if}
		</a>
	{/if}
</li>

<style>
	.page-nav-sub-item {
		font-variation-settings: 'wght' 400;
		font-size: 1rem;
		line-height: 1.3125;
		color: var(--secondary-1);
	}

	.page-nav-sub-item__link,
	.page-nav-sub-item__button {
		margin: 0;
		display: flex;
		align-items: center;
		justify-content: flex-start;
		text-align: left;
		width: 100%;
	}

	.page-nav-sub-item__link {
		--first-column-width: 1.0137rem;

		transition: color var(--transition-duration) var(--transition-easing);

		&:hover {
			color: var(--secondary-4);
		}
	}

	.page-nav-sub-item__link--icon {
		display: grid;
		grid-template-columns: minmax(0, var(--first-column-width)) minmax(0, 1fr);
		gap: 0.5175rem;
	}

	.page-nav-sub-item__link--active {
		color: var(--secondary-4);
	}

	.page-nav-sub-item__link__label {
		display: -webkit-box;
		-webkit-box-orient: vertical;
		line-clamp: 1;
		overflow: hidden;
		padding-right: 0.625rem;
	}

	.page-nav-sub-item__link__icon {
		width: var(--first-column-width);
		height: auto;
	}

	.page-nav-sub-item__button__icon-folder {
		--color-folder-0: var(--accent-3);
		--color-folder-1: var(--accent-2);
		--color-folder-2: #3a49a4;

		display: inline-flex;
		width: 0.9025rem;
		height: 0.8125rem;
		margin-left: 0.8125rem;
	}

	.page-nav-sub-item__button__icon-folder--0 {
		color: var(--color-folder-0);
	}

	.page-nav-sub-item__button__icon-folder--1 {
		color: var(--color-folder-1);
	}

	.page-nav-sub-item__button__icon-folder--2 {
		color: var(--color-folder-2);
	}

	.page-nav-sub-item__button__text {
		margin-left: 0.5625rem;
	}

	.page-nav-sub-item__button--expanded {
		color: var(--secondary-4);
	}

	.page-nav-sub-item__button__icon-chevron {
		color: var(--secondary-1);
		display: inline-flex;
		width: 0.5rem;
		height: 0.75rem;
		transition: transform var(--transition-duration) var(--transition-easing);
	}

	.page-nav-sub-item__button__icon-chevron--expanded {
		transform: rotate(90deg);
	}

	.page-nav-sub-item__sub-items {
		overflow: hidden;
		transition:
			max-height var(--transition-duration) var(--transition-easing),
			opacity var(--transition-duration) var(--transition-easing),
			padding var(--transition-duration) var(--transition-easing),
			gap var(--transition-duration) var(--transition-easing);
		display: grid;

		&[aria-hidden='true'] {
			max-height: 0;
			opacity: 0;
			gap: 0;
			padding: 0 0 0 1.25rem;
		}

		&[aria-hidden='false'] {
			max-height: 100px;
			opacity: 1;
			padding: 0.5625rem 0 0.5625rem 1.25rem;
			gap: 0.5rem;
		}
	}
</style>
