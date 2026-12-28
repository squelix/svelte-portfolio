<script lang="ts">
	import { page } from '$app/state';
	import { getSocialGithub } from '#lib/api/profile/utils.js';
	import Snake from '#lib/commons/Snake.svelte';
	import { getRoute, RoutesEnum } from '#lib/routing.js';
	import { buildJsonLdScript, buildPersonJsonLd } from '#lib/seo/structured-data.js';
	import { LangEnum } from '#models/langs.enum.js';
	import { getI18n } from '#translations';

	import type { PageData } from './$types';

	const i18n = getI18n();

	type Props = {
		data: PageData;
	};

	let { data }: Props = $props();

	let github = $derived(getSocialGithub(data.profile));
	let personJsonLd = $derived(buildJsonLdScript(buildPersonJsonLd(data.profile, page.url.origin)));
</script>

<!-- eslint-disable svelte/no-navigation-without-resolve -->

<svelte:head>
	<title>{i18n.t('home.page.title')}</title>
	<meta name="description" content={i18n.t('home.page.description')} />
	<meta property="og:title" content={i18n.t('home.page.title')} />
	<meta property="og:description" content={i18n.t('home.page.description')} />
	<meta name="twitter:title" content={i18n.t('home.page.title')} />
	<meta name="twitter:description" content={i18n.t('home.page.description')} />
	<link rel="canonical" href="{page.url.origin}{getRoute(i18n.locale!, RoutesEnum.Home)}" />
	<link
		rel="alternate"
		hreflang="fr"
		href="{page.url.origin}{getRoute(LangEnum.fr_FR, RoutesEnum.Home)}"
	/>
	<link
		rel="alternate"
		hreflang="en"
		href="{page.url.origin}{getRoute(LangEnum.en_GB, RoutesEnum.Home)}"
	/>
	<link
		rel="alternate"
		hreflang="x-default"
		href="{page.url.origin}{getRoute(LangEnum.fr_FR, RoutesEnum.Home)}"
	/>
	<!-- eslint-disable-next-line svelte/no-at-html-tags -->
	{@html personJsonLd}
</svelte:head>

<div class="page">
	<div class="page__left">
		<h1 class="title">
			<span class="title__first">{i18n.t('home.title.first')}</span>
			<span class="title__name">{data.profile.name}</span>
			<span class="title__job">>&nbsp;{data.profile.job}</span>
		</h1>

		<!-- eslint-disable-next-line svelte/no-at-html-tags -->
		<p class="github-text">//&nbsp;{@html i18n.t('home.githubText')}</p>

		{#if github?.url}
			<p class="github-link">
				<span class="github-link__const">const</span>
				<span class="github-link__var">githubLink</span>
				=
				<span class="github-link__link">
					&quot;<a href={github?.url} target="_blank" rel="noreferrer noopener">
						{github?.url}
					</a>&quot;
				</span>
			</p>
		{/if}
	</div>

	<div class="page__right">
		<Snake />
	</div>
</div>

<style>
	.page {
		@media (width >= 1181px) {
			display: grid;
			align-items: center;
			gap: 4.6875rem;
			grid-template-columns: repeat(2, minmax(0, 1fr));
			grid-template-rows: minmax(0, 1fr);
			height: stretch;
			padding: 0 2rem;
		}
	}

	.page__right {
		display: none;
	}

	@media (width >= 1181px) {
		.page__left {
			justify-self: end;
		}

		.page__right {
			display: block;

			@media (width <= 1299px) {
				width: fit-content;
			}
		}
	}

	.title {
		display: flex;
		flex-flow: column wrap;
		padding: 0 1.6875rem;
		margin: 5rem 0;

		@media (width >= 1181px) {
			padding-right: 0;
			margin-top: 0;
			margin-bottom: 5.0625rem;
		}
	}

	.title__first {
		font-variation-settings: 'wght' 400;
		font-size: 1.125rem;
		line-height: 1.3333;
		color: var(--grey);
		margin-bottom: 0.625rem;
	}

	.title__name {
		font-variation-settings: 'wght' 400;
		font-size: 3.625rem;
		line-height: 1;
		color: var(--grey);
		text-shadow: 0 4px 4px rgb(0 0 0 / 25%);
		margin-bottom: 0.3125rem;
	}

	.title__job {
		font-variation-settings: 'wght' 400;
		font-size: 1.25rem;
		line-height: 1.3;
		color: var(--accent-2);
		margin-top: 0.3125rem;
	}

	@media (width >= 1181px) {
		.title__first {
			font-variation-settings: 'wght' 450;
			font-size: 1.125rem;
			line-height: 1.3333;
		}

		.title__name {
			line-height: 1.3065;
			font-size: 3.875rem;
		}

		.title__job {
			font-variation-settings: 'wght' 450;
			color: var(--secondary-3);
			font-size: 2rem;
			line-height: 1.3125;
		}
	}

	.github-text {
		font-variation-settings: 'wght' 450;
		padding: 0 1.6875rem;
		font-size: 0.875rem;
		line-height: 1.4;
		color: var(--secondary-1);
		margin-bottom: 1rem;

		@media (width >= 1181px) {
			padding-right: 0;
		}
	}

	.github-link {
		font-variation-settings: 'wght' 500;
		padding: 0 1.6875rem;
		font-size: 0.875rem;
		line-height: 1.4;
		color: var(--secondary-4);
		word-break: break-all;

		@media (width >= 1181px) {
			padding-right: 0;
		}
	}

	.github-link__const {
		color: var(--secondary-3);
	}

	.github-link__var {
		color: var(--gradient-2);
	}

	.github-link__link {
		color: var(--accent-3);
		text-decoration: underline;
	}
</style>
