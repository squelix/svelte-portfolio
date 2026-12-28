<script lang="ts">
	import PageNavItem from '#lib/commons/PageNavItem.svelte';

	import type { PageNavItemInterface } from '#models/page-nav-item.interface.js';

	type Props = {
		ariaLabel: string;
		items: PageNavItemInterface[];
	};

	let { ariaLabel, items }: Props = $props();
</script>

<nav class="page-nav" aria-label={ariaLabel}>
	<ul class="page-nav__list">
		{#each items as item (item.id)}
			<PageNavItem {item} />
		{/each}
	</ul>
</nav>
