<script lang="ts">
	import { onMount } from 'svelte';

	let dark = $state(false);
	let mounted = $state(false);

	onMount(() => {
		dark = document.documentElement.dataset.theme === 'dark';
		mounted = true;
	});

	function toggle() {
		dark = !dark;
		const theme = dark ? 'dark' : 'light';
		document.documentElement.dataset.theme = theme;
		try {
			localStorage.setItem('forma-theme', theme);
		} catch {
			/* storage can be unavailable */
		}
		document
			.querySelector('meta[name="theme-color"]')
			?.setAttribute('content', dark ? '#121210' : '#f2eee4');
	}
</script>

<button
	class="theme-toggle"
	onclick={toggle}
	aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
	title={dark ? 'Light theme' : 'Dark theme'}
>
	<span class="glyph" aria-hidden="true">
		{#if mounted && dark}
			<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.4">
				<circle cx="12" cy="12" r="4.2" />
				<path d="M12 2.2v2.4M12 19.4v2.4M2.2 12h2.4M19.4 12h2.4M5.1 5.1l1.7 1.7M17.2 17.2l1.7 1.7M18.9 5.1l-1.7 1.7M6.8 17.2l-1.7 1.7" />
			</svg>
		{:else}
			<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.4">
				<path d="M20.4 14.6A8.6 8.6 0 1 1 9.4 3.6a7 7 0 0 0 11 11Z" />
			</svg>
		{/if}
	</span>
	<span class="label">{mounted && dark ? 'Light' : 'Dark'}</span>
</button>

<style>
	.theme-toggle {
		display: inline-flex;
		align-items: center;
		gap: 7px;
		height: 30px;
		padding-inline: 8px;
		border: 1px solid var(--rule);
		border-radius: var(--radius-round);
		font-family: var(--font-mono);
		font-size: 10px;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--muted);
		transition:
			color 180ms var(--ease-out),
			border-color 180ms var(--ease-out),
			background 180ms var(--ease-out);
	}
	.theme-toggle:hover {
		color: var(--ink);
		border-color: var(--rule-strong);
		background: var(--accent-soft);
	}
	.glyph {
		display: grid;
		place-items: center;
	}
	@media (max-width: 520px) {
		.label {
			display: none;
		}
	}
</style>
