<script lang="ts">
	import Image from '#lib/commons/Image.svelte';
	import { getI18n } from '#translations';

	import type { School } from '#models/school.js';

	const i18n = getI18n();

	type Props = {
		item: School;
	};

	let { item }: Props = $props();
</script>

<!-- eslint-disable svelte/no-navigation-without-resolve -->

<header>
	<p class="timeline-date">
		{item?.startYear} - {item?.endYear}
	</p>
	{#if item.picture}
		{#if item.pictureUrl}
			<a
				class="picture"
				href={item.pictureUrl}
				target="_blank"
				rel="noreferrer noopener"
				aria-label={`${i18n.t('schools.aria.pictureLink')}${item.schoolName}`}
			>
				<Image
					src={item.picture}
					params={{ width: 100 }}
					class="picture__img"
					alt={item.schoolName.name}
				/>
			</a>
		{:else}
			<div class="picture">
				<Image
					src={item.picture}
					params={{ width: 100 }}
					class="picture__img"
					alt={item.schoolName.name}
				/>
			</div>
		{/if}
	{/if}
	<h3 class="title">{item.diploma}</h3>
	<p>{item.address.toUpperCase()}</p>
</header>

<style>
	.picture {
		margin-top: 0.5rem;
	}

	.title {
		font-variation-settings: 'wght' 450;
		margin-top: 0.5rem;
	}

	.picture :global(.picture__img) {
		background-color: var(--secondary-4);
		padding: 0.5rem;
		border-radius: 3px;
	}
</style>
