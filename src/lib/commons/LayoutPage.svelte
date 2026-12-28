<script lang="ts">
	type Props = {
		children?: import('svelte').Snippet;
	};

	let { children }: Props = $props();
</script>

<section class="page-content">
	{@render children?.()}
</section>

<style>
	.page-content {
		grid-row: 2;
		grid-column: 2 / 4;

		@media (width >= 1181px) {
			overflow: auto;
			scrollbar-color: var(--secondary-1) var(--primary-2);
			padding-bottom: 48px;

			&::-webkit-scrollbar {
				width: 10px;
				height: 7px;
				background-color: var(--primary-2);
				border-left: 1px solid var(--lines);
			}

			&::-webkit-scrollbar-thumb {
				background-color: var(--secondary-1);
			}
		}
	}
</style>
