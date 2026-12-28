<script lang="ts">
	import Icon from '#lib/SvgIcon.svelte';

	import type { TechnoColor } from '#models/techno.js';

	type Props = {
		icon: string;
		color: TechnoColor | undefined;
	};

	let { icon, color }: Props = $props();
</script>

<span
	class={[
		'techno-icon',
		{
			'techno-icon--red': color === 'red',
			'techno-icon--blue': color === 'blue',
			'techno-icon--orange': color === 'orange',
			'techno-icon--pink': color === 'pink',
			'techno-icon--green': color === 'green',
			'techno-icon--dark-green': color === 'dark_green'
		}
	]}
>
	<Icon data={icon} />
</span>

<style>
	.techno-icon {
		--red: var(--accent-3);
		--blue: var(--secondary-3);
		--orange: var(--accent-1);
		--pink: var(--accent-4);
		--green: var(--accent-2);
		--dark-green: var(--secondary-2);

		padding: 0.2362rem;
		color: var(--primary-3);
		background-color: #a0bde1;
		border-radius: 2px;
		position: absolute;
		top: 17px;
		right: 17px;
	}

	.techno-icon--red {
		background-color: var(--red);
	}

	.techno-icon--blue {
		background-color: var(--blue);
	}

	.techno-icon--orange {
		background-color: var(--orange);
	}

	.techno-icon--pink {
		background-color: var(--pink);
	}

	.techno-icon--green {
		background-color: var(--green);
	}

	.techno-icon--dark-green {
		background-color: var(--dark-green);
	}
</style>
