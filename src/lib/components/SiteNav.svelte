<script lang="ts">
	import { onMount } from 'svelte';
	import { Dialog, DialogContent, DialogTitle } from '@ui-sdk/svelte/dialog';
	import CommandPalette from './CommandPalette.svelte';
	import ThemeToggle from './ThemeToggle.svelte';
	import { sections } from '../content';

	let paletteOpen = $state(false);
	let menuOpen = $state(false);
	let progress = $state(0);
	let active = $state('top');

	onMount(() => {
		const onScroll = () => {
			const max = document.documentElement.scrollHeight - window.innerHeight;
			progress = max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0;
		};
		const onKey = (event: KeyboardEvent) => {
			if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
				event.preventDefault();
				paletteOpen = !paletteOpen;
			}
		};
		onScroll();
		window.addEventListener('scroll', onScroll, { passive: true });
		window.addEventListener('keydown', onKey);

		const io = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) active = entry.target.id;
				}
			},
			{ rootMargin: '-45% 0px -50% 0px' }
		);
		for (const section of sections) {
			const el = document.getElementById(section.id);
			if (el) io.observe(el);
		}

		return () => {
			window.removeEventListener('scroll', onScroll);
			window.removeEventListener('keydown', onKey);
			io.disconnect();
		};
	});

	function go(id: string) {
		menuOpen = false;
		requestAnimationFrame(() =>
			document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
		);
	}
</script>

<header class="nav">
	<div class="nav-inner shell">
		<a class="brand" href="#top" aria-label="FORMA, back to top">
			<span class="brand-word">FORMA</span>
			<span class="brand-mark" aria-hidden="true">®</span>
		</a>

		<nav class="index" aria-label="Sections">
			{#each sections as section (section.id)}
				<a
					href={`#${section.id}`}
					class:active={active === section.id}
					aria-current={active === section.id ? 'true' : undefined}
				>
					<span class="index-num">{section.num}</span>
					<span class="index-label">{section.short}</span>
				</a>
			{/each}
		</nav>

		<div class="actions">
			<button class="cmd-trigger" onclick={() => (paletteOpen = true)} aria-label="Open command palette">
				<kbd aria-hidden="true">⌘K</kbd>
				<span class="cmd-label">Index</span>
			</button>
			<ThemeToggle />
			<button
				class="menu-trigger"
				onclick={() => (menuOpen = true)}
				aria-label="Open section menu"
			>
				<svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true">
					<path d="M3 6h14M3 10h14M3 14h14" stroke="currentColor" stroke-width="1.3" />
				</svg>
			</button>
		</div>
	</div>
	<div class="progress" style:--progress={`${progress}%`} aria-hidden="true"></div>
</header>

<CommandPalette bind:open={paletteOpen} sections={sections} />

<Dialog bind:open={menuOpen}>
	<DialogContent class="menu-sheet">
		<DialogTitle class="menu-title">Index</DialogTitle>
		<nav class="menu-list" aria-label="Sections">
			{#each sections as section (section.id)}
				<a href={`#${section.id}`} onclick={(event) => { event.preventDefault(); go(section.id); }}>
					<span class="menu-num">{section.num}</span>
					<span>{section.label}</span>
					<span class="menu-arrow" aria-hidden="true">→</span>
				</a>
			{/each}
		</nav>
	</DialogContent>
</Dialog>

<style>
	.nav {
		position: sticky;
		top: 0;
		z-index: 50;
		background: color-mix(in oklab, var(--paper) 92%, transparent);
		border-bottom: 1px solid var(--rule);
	}
	.nav-inner {
		height: var(--nav-h);
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 20px;
	}
	.brand {
		display: inline-flex;
		align-items: baseline;
		gap: 3px;
		text-decoration: none;
		line-height: 1;
	}
	.brand-word {
		font-family: var(--font-display);
		font-size: 21px;
		letter-spacing: 0.02em;
	}
	.brand-mark {
		font-family: var(--font-mono);
		font-size: 8px;
		color: var(--accent);
		translate: 0 -6px;
	}
	.index {
		display: none;
		align-items: center;
		gap: 2px;
	}
	@media (min-width: 900px) {
		.index {
			display: flex;
		}
	}
	.index a {
		display: inline-flex;
		align-items: baseline;
		gap: 6px;
		padding: 6px 9px;
		text-decoration: none;
		font-family: var(--font-mono);
		font-size: 10px;
		letter-spacing: 0.06em;
		text-transform: uppercase;
		color: var(--muted);
		border-radius: var(--radius-1);
		transition:
			color 160ms var(--ease-out),
			background 160ms var(--ease-out);
	}
	.index a:hover {
		color: var(--ink);
	}
	.index a.active {
		color: var(--ink);
		background: var(--accent-soft);
	}
	.index-num {
		color: var(--accent);
		font-size: 9px;
	}
	.actions {
		display: flex;
		align-items: center;
		gap: 8px;
	}
	.cmd-trigger {
		display: inline-flex;
		align-items: center;
		gap: 7px;
		height: 30px;
		padding-inline: 9px;
		border: 1px solid var(--rule);
		border-radius: var(--radius-round);
		color: var(--muted);
		transition:
			color 160ms var(--ease-out),
			border-color 160ms var(--ease-out);
	}
	.cmd-trigger:hover {
		color: var(--ink);
		border-color: var(--rule-strong);
	}
	.cmd-trigger kbd {
		font-family: var(--font-mono);
		font-size: 10px;
		letter-spacing: 0.04em;
	}
	.cmd-label {
		font-family: var(--font-mono);
		font-size: 10px;
		letter-spacing: 0.08em;
		text-transform: uppercase;
	}
	@media (max-width: 520px) {
		.cmd-label {
			display: none;
		}
	}
	.menu-trigger {
		display: grid;
		place-items: center;
		width: 30px;
		height: 30px;
		border: 1px solid var(--rule);
		border-radius: var(--radius-round);
		color: var(--muted);
	}
	@media (min-width: 900px) {
		.menu-trigger {
			display: none;
		}
	}
	.progress {
		height: 1px;
		width: 100%;
		background: linear-gradient(to right, var(--accent) var(--progress), transparent var(--progress));
		opacity: 0.8;
	}

	:global(.menu-sheet) {
		width: min(92vw, 420px);
		margin: auto;
		padding: 24px;
		border: 1px solid var(--rule-strong);
		border-radius: var(--radius-2);
		background: var(--surface);
		color: var(--ink);
		box-shadow: var(--shadow-pop);
	}
	:global(.menu-sheet::backdrop) {
		background: color-mix(in oklab, var(--ink) 30%, transparent);
	}
	:global(.menu-sheet .menu-title) {
		font-family: var(--font-mono);
		font-size: 10px;
		letter-spacing: 0.14em;
		text-transform: uppercase;
		color: var(--muted);
		font-weight: 400;
		margin-bottom: 14px;
	}
	.menu-list {
		display: grid;
	}
	.menu-list a {
		display: flex;
		align-items: baseline;
		gap: 12px;
		padding: 12px 2px;
		border-top: 1px solid var(--rule);
		text-decoration: none;
		font-family: var(--font-display);
		font-size: 19px;
	}
	.menu-list a:last-child {
		border-bottom: 1px solid var(--rule);
	}
	.menu-num {
		font-family: var(--font-mono);
		font-size: 9px;
		color: var(--accent);
	}
	.menu-arrow {
		margin-left: auto;
		font-size: 12px;
		color: var(--muted);
	}
</style>
