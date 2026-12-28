<script lang="ts">
	import PageNavFilterItem from '#lib/commons/PageNavFilterItem.svelte';

	import type { PageNavFilterItemInterface } from '#models/page-nav-filter-item.interface.js';

	type Props = {
		ariaLabel: string;
		items: PageNavFilterItemInterface[];
		selectedItems: string[];
		updateSelectedFilter: (filterId: string) => void;
	};

	let { ariaLabel, items, selectedItems, updateSelectedFilter }: Props = $props();
</script>

<nav class="page-nav page-nav-filter" aria-label={ariaLabel}>
	<ul class="page-nav__list page-nav-filter__list">
		{#each items as item (item.id)}
			<PageNavFilterItem {updateSelectedFilter} {item} {selectedItems} />
		{/each}
	</ul>
</nav>

<style>
	.page-nav-filter {
		height: 100%;
		overflow: hidden;
	}

	.page-nav-filter__list {
		height: 100%;
		overflow: hidden;
	}
</style>
