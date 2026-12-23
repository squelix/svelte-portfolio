<script lang="ts">
	import 'sanitize.css';
	import 'sanitize.css/assets.css';
	import 'sanitize.css/forms.css';
	import 'sanitize.css/reduce-motion.css';
	import 'sanitize.css/typography.css';
	import '../styles/app.scss';

	import { page } from '$app/state';
	import Footer from '#lib/commons/Footer.svelte';
	import Header from '#lib/commons/Header.svelte';
	import { RoutesEnum, isRouteActive } from '#lib/routing.js';
	import { buildJsonLdScript, buildWebSiteJsonLd } from '#lib/seo/structured-data.js';
	import { setI18n } from '#translations';

	import type { LayoutData } from './$types';

	type Props = {
		data: LayoutData;
		children?: import('svelte').Snippet;
	};

	let { children, data }: Props = $props();

	// The client instance is a singleton (see +layout.ts), so capturing the initial value is intended.
	// svelte-ignore state_referenced_locally
	const i18n = setI18n(data.i18n);

	let websiteJsonLd = $derived(
		buildJsonLdScript(buildWebSiteJsonLd(data.profile, page.url.origin))
	);

	const TAB_KEY = 'Tab';

	const toggleOutline = (value: boolean) => {
		if (!value) {
			document.body.classList.add('focus-off');
			document.body.classList.remove('focus-on');
		} else {
			document.body.classList.remove('focus-off');
			document.body.classList.add('focus-on');
		}
	};

	const keyDownEvent = (event: KeyboardEvent) => {
		if (event.code === TAB_KEY) {
			toggleOutline(true);
		}
	};

	const mouseDownEvent = () => {
		toggleOutline(false);
	};
</script>

<svelte:head>
	<meta name="author" content="Mickaël Depardon" />
	<meta name="robots" content="index,follow" />
	<meta property="og:url" content="{page.url.origin}{page.url.pathname}" />
	<meta property="og:site_name" content={data.profile.name} />
	<meta property="og:type" content="website" />
	<meta property="og:locale" content={i18n.locale === 'fr' ? 'fr_FR' : 'en_GB'} />
	<meta property="og:locale:alternate" content={i18n.locale === 'fr' ? 'en_GB' : 'fr_FR'} />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:site" content="@squelix" />
	<meta name="twitter:creator" content="@squelix" />
	<meta property="twitter:url" content="{page.url.origin}{page.url.pathname}" />

	{#if data.profile.picture}
		<meta property="og:image" content={data.profile.picture} />
		<meta name="twitter:image" content={data.profile.picture} />
	{/if}
	<!-- eslint-disable-next-line svelte/no-at-html-tags -->
	{@html websiteJsonLd}
</svelte:head>

<svelte:window onmousedown={mouseDownEvent} onkeydown={keyDownEvent} />

<Header profile={data.profile} />

<main
	class={[
		'main',
		{
			'main--home': isRouteActive(page.url.pathname, {
				route: RoutesEnum.Home,
				lang: i18n.locale!
			})
		}
	]}
>
	{@render children?.()}
</main>

<Footer profile={data.profile} />

<style lang="scss">
	@use '$styles/lib/mixins/breakpoints' as br;

	.main {
		background-color: var(--primary-2);
		border: 1px solid var(--lines);
		box-shadow: 0 4px 4px rgb(0 0 0 / 25%);
		border-radius: 0 0 var(--border-radius) var(--border-radius);
		min-height: calc(100vh - (var(--mobile-main-padding) * 2) - var(--nav-height));
		padding-bottom: calc(3.0625rem + 3rem);

		&--home {
			background: var(--primary-2) url('/svg/bg-blur-mobile.svg') no-repeat;
			background-size: cover;
		}

		@include br.desktop {
			min-height: auto;
			height: calc(100vh - (var(--desktop-main-padding) * 2) - var(--nav-height));

			&--home {
				background: var(--primary-2) url('/svg/bg-blur-desktop.svg') no-repeat;
				background-position: 82% center;
				background-size: 780px;
			}

			&:not(.main--home) {
				display: grid;
				grid-template-columns: 311px fit-content(100%) minmax(0, 1fr);
				grid-template-rows: 40px minmax(0, 1fr);
				padding-bottom: 3rem;
			}
		}
	}
</style>
