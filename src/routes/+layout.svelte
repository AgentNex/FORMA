<script lang="ts">
	import '@ui-sdk/core/web.css';
	import '../app.css';
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>FORMA · a design laboratory</title>
</svelte:head>

{@render children()}
