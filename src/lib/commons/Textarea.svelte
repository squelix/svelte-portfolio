<script lang="ts">
	type Props = {
		label: string;
		value: string;
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		[key: string]: any;
	};

	let { label, value = $bindable(), ...rest }: Props = $props();
</script>

<label class="field-label">
	<!-- eslint-disable-next-line svelte/no-at-html-tags -->
	{@html `${label}&nbsp;:`}
	<textarea {...rest} class="field-input" bind:value></textarea>
</label>
