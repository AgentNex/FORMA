<script lang="ts">
	import { onMount } from 'svelte';
	import SectionHeader from './SectionHeader.svelte';

	let replayKey = $state(0);
	let layer = $state(0);
	let pointerCell = $state<number | null>(null);
	let scrollProgress = $state(0);
	let reduced = $state(false);
	let strip = $state<HTMLElement>();

	const COLS = 14;
	const ROWS = 7;
	const cells = Array.from({ length: COLS * ROWS }, (_, i) => i);
	const layers = [
		{ title: 'Ink', note: 'The ground', tone: 'ink' },
		{ title: 'Signal', note: 'The mark', tone: 'signal' },
		{ title: 'Paper', note: 'The pause', tone: 'paper' }
	];

	onMount(() => {
		reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		const media = window.matchMedia('(prefers-reduced-motion: reduce)');
		const onChange = () => (reduced = media.matches);
		media.addEventListener('change', onChange);

		const onScroll = () => {
			if (!strip) return;
			const rect = strip.getBoundingClientRect();
			const progress = 1 - (rect.top + rect.height / 2) / (window.innerHeight + rect.height / 2);
			scrollProgress = Math.min(1, Math.max(0, progress));
		};
		onScroll();
		window.addEventListener('scroll', onScroll, { passive: true });
		return () => {
			media.removeEventListener('change', onChange);
			window.removeEventListener('scroll', onScroll);
		};
	});

	function onFieldMove(event: PointerEvent) {
		const el = event.currentTarget as HTMLElement;
		const rect = el.getBoundingClientRect();
		const col = Math.floor(((event.clientX - rect.left) / rect.width) * COLS);
		const row = Math.floor(((event.clientY - rect.top) / rect.height) * ROWS);
		if (col < 0 || row < 0 || col >= COLS || row >= ROWS) return;
		pointerCell = row * COLS + col;
	}

	function near(index: number) {
		if (pointerCell === null) return 0;
		const dx = (index % COLS) - (pointerCell % COLS);
		const dy = Math.floor(index / COLS) - Math.floor(pointerCell / COLS);
		const distance = Math.sqrt(dx * dx + dy * dy);
		return distance < 2.2 ? 1 - distance / 2.2 : 0;
	}
</script>

<section id="motion" class="section">
	<div class="shell">
		<SectionHeader
			num="06"
			title="Motion"
			accent="gallery"
			intro="Movement as punctuation, never decoration. Everything here is CSS or a few lines of TypeScript, and every piece respects prefers-reduced-motion."
		/>

		<div class="motion-grid">
			<article class="motion motion--wide">
				<div class="motion-head">
					<span class="demo-title">Entrance</span>
					<button class="motion-btn" onclick={() => (replayKey += 1)}>Replay ↻</button>
				</div>
				{#key replayKey}
					<div class="entrance-row" aria-label="Staggered entrance demonstration">
						{#each ['form', 'measure', 'margin', 'rule', 'signal', 'pause'] as word, index (word)}
							<span class="entrance-tile" style:--d={`${index * 90}ms`}>{word}</span>
						{/each}
					</div>
				{/key}
				<p class="motion-caption mono">A 90ms stagger on a single easing curve.</p>
			</article>

			<article class="motion">
				<div class="motion-head"><span class="demo-title">Hover</span><span class="mono motion-note">four behaviours</span></div>
				<div class="hover-grid">
					<a href="#motion" class="hover-card hover-card--lift"><span class="mono">01</span><span class="serif">Lift</span></a>
					<a href="#motion" class="hover-card hover-card--fill"><span class="mono">02</span><span class="serif">Fill</span></a>
					<a href="#motion" class="hover-card hover-card--rule"><span class="mono">03</span><span class="serif">Rule</span></a>
					<a href="#motion" class="hover-card hover-card--shift"><span class="mono">04</span><span class="serif">Shift</span></a>
				</div>
			</article>

			<article class="motion">
				<div class="motion-head"><span class="demo-title">Layers</span><span class="mono motion-note">{layer + 1} / 3</span></div>
				<div class="layer-stack">
					{#each layers as item, index (item.title)}
						<div
							class="layer-card tone-{item.tone}"
							class:front={index === layer}
							class:behind={index === (layer + 1) % 3}
							class:far={index === (layer + 2) % 3}
						>
							<span class="mono layer-card-index">0{index + 1}</span>
							<span class="serif layer-card-title">{item.title}</span>
							<span class="mono layer-card-note">{item.note}</span>
						</div>
					{/each}
				</div>
				<div class="layer-controls">
					<button class="motion-btn" onclick={() => (layer = (layer + 2) % 3)}>←</button>
					<button class="motion-btn" onclick={() => (layer = (layer + 1) % 3)}>→</button>
				</div>
			</article>

			<article class="motion">
				<div class="motion-head"><span class="demo-title">Interactive field</span><span class="mono motion-note">move the pointer</span></div>
				<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
				<div
					class="dot-field"
					onpointermove={onFieldMove}
					onpointerleave={() => (pointerCell = null)}
					role="img"
					aria-label="A field of dots that brightens near the pointer"
					style:--cols={COLS}
					style:--rows={ROWS}
				>
					{#each cells as cell (cell)}
						<span class="dot" style:opacity={0.14 + near(cell) * 0.86}></span>
					{/each}
				</div>
				<p class="motion-caption mono">Distance-weighted opacity, no animation library.</p>
			</article>

			<article class="motion">
				<div class="motion-head"><span class="demo-title">Loading</span><span class="mono motion-note">three rhythms</span></div>
				<div class="loaders">
					<div class="loader loader--spin"><span></span></div>
					<div class="loader loader--bars"><span></span><span></span><span></span><span></span></div>
					<div class="loader loader--pulse"><span></span></div>
				</div>
				<p class="motion-caption mono">Spin · stagger · breathe.</p>
			</article>

			<article class="motion motion--wide" bind:this={strip}>
				<div class="motion-head">
					<span class="demo-title">Scroll &amp; marquee</span>
					<span class="mono motion-note">progress {Math.round(scrollProgress * 100)}%</span>
				</div>
				<div class="marquee" aria-hidden="true">
					<div class="marquee-track">
						<span>form follows feeling · </span><span>measure follows form · </span>
						<span>form follows feeling · </span><span>measure follows form · </span>
					</div>
				</div>
				<div class="parallax" style:--p={scrollProgress}>
					<span class="parallax-layer parallax-layer--back serif">space</span>
					<span class="parallax-layer parallax-layer--mid mono">[ margin ]</span>
					<span class="parallax-layer parallax-layer--front serif">rhythm</span>
					<span class="parallax-rule"></span>
				</div>
				<div class="motion-foot">
					<span class="mono motion-note">reduced motion: {reduced ? 'respected' : 'not requested'}</span>
					<span class="mono motion-note">all motion is CSS or native APIs</span>
				</div>
			</article>
		</div>
	</div>
</section>

<style>
	.motion-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: 1px;
		background: var(--rule);
		border: 1px solid var(--rule);
	}
	@media (min-width: 880px) {
		.motion-grid {
			grid-template-columns: 1fr 1fr;
		}
		.motion--wide {
			grid-column: 1 / -1;
		}
	}
	.motion {
		background: var(--paper);
		padding: clamp(16px, 2.4vw, 26px);
		display: flex;
		flex-direction: column;
		gap: 16px;
		min-width: 0;
		overflow: hidden;
	}
	.motion-head {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: 10px;
	}
	.motion-note {
		font-size: 8px;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--muted);
	}
	.motion-btn {
		height: 24px;
		padding-inline: 9px;
		border: 1px solid var(--rule-strong);
		border-radius: var(--radius-1);
		font-family: var(--font-mono);
		font-size: 9px;
		letter-spacing: 0.06em;
		text-transform: uppercase;
		color: var(--ink-2);
		transition: all 140ms var(--ease-out);
	}
	.motion-btn:hover {
		background: var(--ink);
		color: var(--paper);
		border-color: var(--ink);
	}
	.motion-caption {
		font-size: 9px;
		color: var(--muted);
		letter-spacing: 0.03em;
	}
	.entrance-row {
		display: flex;
		flex-wrap: wrap;
		gap: 8px;
	}
	.entrance-tile {
		display: grid;
		place-items: center;
		min-width: 92px;
		flex: 1;
		height: 64px;
		border: 1px solid var(--rule-strong);
		font-family: var(--font-display);
		font-size: 18px;
		animation: tile-in 800ms var(--ease-out) both;
		animation-delay: var(--d);
	}
	@keyframes tile-in {
		from {
			opacity: 0;
			translate: 0 18px;
			scale: 0.96;
		}
		to {
			opacity: 1;
			translate: 0 0;
			scale: 1;
		}
	}
	.hover-grid {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 8px;
	}
	.hover-card {
		position: relative;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		height: 92px;
		padding: 10px;
		border: 1px solid var(--rule);
		text-decoration: none;
		overflow: hidden;
		transition:
			transform 320ms var(--ease-out),
			background 320ms var(--ease-out),
			color 320ms var(--ease-out),
			border-color 320ms var(--ease-out);
	}
	.hover-card .mono {
		font-size: 8px;
		color: var(--muted);
	}
	.hover-card .serif {
		font-size: 22px;
		line-height: 1;
	}
	.hover-card--lift:hover {
		transform: translateY(-5px);
		box-shadow: var(--shadow-2);
		border-color: var(--rule-strong);
	}
	.hover-card--fill:hover {
		background: var(--ink);
		color: var(--paper);
		border-color: var(--ink);
	}
	.hover-card--fill:hover .mono {
		color: var(--paper);
	}
	.hover-card--rule::after {
		content: '';
		position: absolute;
		left: 10px;
		right: 10px;
		bottom: 10px;
		height: 1px;
		background: var(--accent);
		scale: 0 1;
		transform-origin: left;
		transition: scale 380ms var(--ease-out);
	}
	.hover-card--rule:hover::after {
		scale: 1 1;
	}
	.hover-card--shift .serif {
		transition: translate 320ms var(--ease-out);
	}
	.hover-card--shift:hover .serif {
		translate: 8px 0;
		color: var(--accent);
	}
	.layer-stack {
		position: relative;
		height: 150px;
		perspective: 800px;
	}
	.layer-card {
		position: absolute;
		inset: 0;
		margin: auto;
		width: 78%;
		height: 120px;
		padding: 14px;
		display: flex;
		flex-direction: column;
		gap: 4px;
		border: 1px solid var(--rule-strong);
		transition:
			transform 520ms var(--ease-out),
			opacity 520ms var(--ease-out),
			background 320ms var(--ease-out);
	}
	.layer-card.tone-ink {
		background: var(--ink);
		color: var(--paper);
	}
	.layer-card.tone-signal {
		background: var(--accent);
		color: var(--on-accent);
	}
	.layer-card.tone-paper {
		background: var(--surface);
		color: var(--ink);
	}
	.layer-card.front {
		z-index: 3;
		transform: translate(0, 0) rotate(0deg);
		opacity: 1;
	}
	.layer-card.behind {
		z-index: 2;
		transform: translate(14px, -10px) rotate(2.5deg);
		opacity: 0.65;
	}
	.layer-card.far {
		z-index: 1;
		transform: translate(28px, -20px) rotate(5deg);
		opacity: 0.3;
	}
	.layer-card-index {
		font-size: 8px;
		opacity: 0.6;
	}
	.layer-card-title {
		font-size: 30px;
		line-height: 1;
		margin-top: auto;
	}
	.layer-card-note {
		font-size: 8px;
		letter-spacing: 0.1em;
		text-transform: uppercase;
		opacity: 0.6;
	}
	.layer-controls {
		display: flex;
		gap: 6px;
	}
	.dot-field {
		display: grid;
		grid-template-columns: repeat(var(--cols), 1fr);
		gap: 6px;
		padding: 10px;
		border: 1px solid var(--rule);
		cursor: crosshair;
	}
	.dot {
		aspect-ratio: 1;
		background: var(--accent);
		border-radius: 50%;
		transition: opacity 120ms linear;
	}
	.loaders {
		display: flex;
		align-items: center;
		justify-content: space-around;
		gap: 16px;
		min-height: 96px;
	}
	.loader {
		display: flex;
		align-items: center;
		gap: 4px;
	}
	.loader--spin span {
		width: 26px;
		height: 26px;
		border: 1.5px solid var(--rule-strong);
		border-top-color: var(--accent);
		border-radius: 50%;
		animation: spin 900ms linear infinite;
	}
	@keyframes spin {
		to {
			rotate: 360deg;
		}
	}
	.loader--bars span {
		width: 4px;
		height: 22px;
		background: var(--ink);
		animation: bars 900ms var(--ease-in-out) infinite;
	}
	.loader--bars span:nth-child(2) {
		animation-delay: 120ms;
	}
	.loader--bars span:nth-child(3) {
		animation-delay: 240ms;
	}
	.loader--bars span:nth-child(4) {
		animation-delay: 360ms;
	}
	@keyframes bars {
		0%,
		100% {
			scale: 1 0.4;
			opacity: 0.45;
		}
		50% {
			scale: 1 1;
			opacity: 1;
		}
	}
	.loader--pulse span {
		width: 22px;
		height: 22px;
		border-radius: 50%;
		background: var(--accent);
		animation: pulse 1.4s var(--ease-in-out) infinite;
	}
	@keyframes pulse {
		0%,
		100% {
			scale: 0.7;
			opacity: 0.4;
		}
		50% {
			scale: 1;
			opacity: 1;
		}
	}
	.marquee {
		overflow: hidden;
		border-block: 1px solid var(--rule);
		padding-block: 10px;
	}
	.marquee-track {
		display: flex;
		gap: 0;
		white-space: nowrap;
		width: max-content;
		font-family: var(--font-display);
		font-size: 22px;
		font-style: italic;
		animation: marquee 18s linear infinite;
	}
	@keyframes marquee {
		to {
			translate: -50% 0;
		}
	}
	.parallax {
		position: relative;
		height: 150px;
		overflow: hidden;
		border: 1px solid var(--rule);
		background: var(--surface);
	}
	.parallax-layer {
		position: absolute;
		left: 50%;
		white-space: nowrap;
	}
	.parallax-layer--back {
		top: 26%;
		font-size: clamp(48px, 8vw, 90px);
		color: var(--rule-strong);
		translate: calc(-50% + (var(--p) - 0.5) * -60px) 0;
	}
	.parallax-layer--mid {
		top: 52%;
		font-size: 12px;
		letter-spacing: 0.3em;
		color: var(--accent);
		translate: calc(-50% + (var(--p) - 0.5) * 120px) 0;
	}
	.parallax-layer--front {
		top: 58%;
		font-size: clamp(30px, 5vw, 56px);
		color: var(--ink);
		translate: calc(-50% + (var(--p) - 0.5) * 220px) 0;
	}
	.parallax-rule {
		position: absolute;
		left: 0;
		right: 0;
		top: 50%;
		height: 1px;
		background: var(--accent);
		scale: calc(0.2 + var(--p) * 0.8) 1;
		transform-origin: left;
	}
	.motion-foot {
		display: flex;
		justify-content: space-between;
		gap: 12px;
		flex-wrap: wrap;
	}
	@media (prefers-reduced-motion: reduce) {
		.entrance-tile,
		.hover-card,
		.layer-card,
		.marquee-track,
		.loader span {
			animation: none !important;
			transition: none !important;
		}
	}
</style>
