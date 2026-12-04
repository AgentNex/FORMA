<script lang="ts">
	import ComponentLab from '#lib/components/ComponentLab.svelte';
	import DataViz from '#lib/components/DataViz.svelte';
	import Hero from '#lib/components/Hero.svelte';
	import InteractionLab from '#lib/components/InteractionLab.svelte';
	import MotionLab from '#lib/components/MotionLab.svelte';
	import SiteNav from '#lib/components/SiteNav.svelte';
	import SpatialLab from '#lib/components/SpatialLab.svelte';
	import TypeSystem from '#lib/components/TypeSystem.svelte';
</script>

<SiteNav />

<main>
	<Hero />

	<ComponentLab />

	<InteractionLab />

	<SpatialLab />

	<DataViz />

	<TypeSystem />

	<MotionLab />

	<section class="ending">
		<div class="shell ending-inner">
			<span class="eyebrow">End of issue 01</span>
			<p class="ending-line serif">
				A page is a <em class="italic accent">decision</em> held still.
			</p>
			<div class="ending-meta mono">
				<span>Six chapters</span>
				<span>SvelteKit · Svelte 5 · ui-sdk</span>
				<span>Set in system serifs</span>
			</div>
		</div>
	</section>
</main>

<footer class="colophon">
	<div class="shell colophon-inner">
		<span class="mono colophon-brand">FORMA®</span>
		<span class="mono muted">A design laboratory · 2026</span>
		<a class="mono link-underline" href="#top">Back to top ↑</a>
	</div>
</footer>

<style>
	.ending {
		border-top: 1px solid var(--rule);
		padding-block: clamp(72px, 10vw, 150px);
	}
	.ending-inner {
		display: grid;
		gap: 28px;
	}
	.ending-line {
		font-size: clamp(2.4rem, 1.4rem + 5vw, 6rem);
		line-height: 0.95;
		letter-spacing: -0.04em;
		max-width: 14ch;
	}
	.ending-meta {
		display: flex;
		flex-wrap: wrap;
		gap: 10px 28px;
		font-size: 9px;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--muted);
	}
	.colophon {
		border-top: 1px solid var(--rule);
		padding-block: 26px;
	}
	.colophon-inner {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 14px;
		flex-wrap: wrap;
		font-size: 9px;
		letter-spacing: 0.08em;
		text-transform: uppercase;
	}
	.colophon-brand {
		font-family: var(--font-display);
		font-size: 15px;
		letter-spacing: 0.02em;
	}
	.colophon a {
		text-decoration: none;
		color: var(--muted);
	}
	.colophon a:hover {
		color: var(--ink);
	}
</style>
