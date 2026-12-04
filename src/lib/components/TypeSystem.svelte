<script lang="ts">
	import SectionHeader from './SectionHeader.svelte';

	const scale = [
		{ name: 'Display', token: '--step-6', use: 'Hero', sample: 'Forma' },
		{ name: 'Headline', token: '--step-5', use: 'Chapter', sample: 'A shape held still' },
		{ name: 'Title', token: '--step-4', use: 'Section', sample: 'Component laboratory' },
		{ name: 'Subtitle', token: '--step-3', use: 'Aside', sample: 'Measured, not guessed' },
		{ name: 'Lede', token: '--step-2', use: 'Intro', sample: 'Form follows feeling, then measurement.' },
		{ name: 'Body', token: '--step-0', use: 'Reading', sample: 'The quick brown fox jumps over the lazy dog.' },
		{ name: 'Caption', token: '--step--1', use: 'Notes', sample: 'Study no. 04 · circle, square, triangle' },
		{ name: 'Micro', token: '--step--2', use: 'Labels', sample: 'INK + SIGNAL / 100 × 120' }
	];

	const palette = [
		{ name: 'Paper', token: '--paper' },
		{ name: 'Paper 2', token: '--paper-2' },
		{ name: 'Surface', token: '--surface' },
		{ name: 'Ink', token: '--ink' },
		{ name: 'Ink 2', token: '--ink-2' },
		{ name: 'Muted', token: '--muted' },
		{ name: 'Signal', token: '--accent' },
		{ name: 'Cobalt', token: '--cobalt' },
		{ name: 'Moss', token: '--moss' },
		{ name: 'Gold', token: '--gold' }
	];

	const spacing = [4, 8, 12, 16, 24, 32, 48, 64, 96];

	let copied = $state('');

	async function copy(token: string) {
		try {
			await navigator.clipboard.writeText(`var(${token})`);
			copied = token;
			setTimeout(() => (copied = ''), 1400);
		} catch {
			copied = '';
		}
	}
</script>

<section id="system" class="section">
	<div class="shell">
		<SectionHeader
			num="05"
			title="Type &"
			accent="system"
			intro="The grammar behind the page: a serif for voice, a sans for reading, a mono for measurement, and a palette of paper, ink and signal."
		/>

		<div class="system-grid">
			<article class="sys sys--specimen">
				<div class="specimen-head">
					<span class="demo-title">Specimen</span>
					<span class="mono sys-note">Iowan Old Style · 400</span>
				</div>
				<div class="specimen">
					<span class="specimen-glyph serif">Aa</span>
					<div class="specimen-meta mono">
						<span>ABCDEFGHIJKLMNOPQRSTUVWXYZ</span>
						<span>abcdefghijklmnopqrstuvwxyz</span>
						<span>0123456789 &amp; @ © ® §</span>
					</div>
				</div>
				<p class="sys-caption">
					The display face carries the page's voice: headlines, pull quotes, and the big
					numbers. It is a text serif, so it holds at small sizes too.
				</p>
			</article>

			<article class="sys">
				<div class="specimen-head">
					<span class="demo-title">Scale</span>
					<span class="mono sys-note">clamp() · 8 steps</span>
				</div>
				<ul class="scale-list">
					{#each scale as step (step.name)}
						<li>
							<span class="scale-meta mono">{step.name}</span>
							<span class="scale-sample" style:font-size={`var(${step.token})`}>{step.sample}</span>
							<span class="scale-token mono">{step.token}</span>
							<span class="scale-use mono">{step.use}</span>
						</li>
					{/each}
				</ul>
			</article>

			<article class="sys">
				<div class="specimen-head">
					<span class="demo-title">Palette</span>
					<span class="mono sys-note">click to copy</span>
				</div>
				<div class="swatches">
					{#each palette as colour (colour.token)}
						<button
							class="swatch"
							onclick={() => copy(colour.token)}
							aria-label={`Copy ${colour.name} token`}
						>
							<span class="swatch-chip" style:background={`var(${colour.token})`}></span>
							<span class="swatch-name">{colour.name}</span>
							<span class="swatch-token mono">{copied === colour.token ? 'copied ✓' : colour.token}</span>
						</button>
					{/each}
				</div>
			</article>

			<article class="sys">
				<div class="specimen-head">
					<span class="demo-title">Spacing</span>
					<span class="mono sys-note">4 → 96</span>
				</div>
				<ul class="spacing-list">
					{#each spacing as value (value)}
						<li>
							<span class="spacing-bar" style:width={`${value}px`}></span>
							<span class="spacing-value mono">{value}</span>
						</li>
					{/each}
				</ul>
			</article>

			<article class="sys">
				<div class="specimen-head">
					<span class="demo-title">Surfaces &amp; shadow</span>
					<span class="mono sys-note">three depths</span>
				</div>
				<div class="surfaces">
					<div class="surface surface--flat"><span class="mono">paper</span></div>
					<div class="surface surface--raised"><span class="mono">surface · shadow 2</span></div>
					<div class="surface surface--pop"><span class="mono">surface · pop</span></div>
				</div>
				<div class="rule-samples">
					<span class="rule-sample"></span>
					<span class="rule-sample rule-sample--strong"></span>
				</div>
			</article>

			<article class="sys">
				<div class="specimen-head">
					<span class="demo-title">States</span>
					<span class="mono sys-note">interaction grammar</span>
				</div>
				<div class="states">
					<button class="state-btn">Default</button>
					<button class="state-btn state-btn--hover">Hover</button>
					<button class="state-btn state-btn--active">Active</button>
					<button class="state-btn state-btn--focus">Focus</button>
					<button class="state-btn" disabled>Disabled</button>
				</div>
				<p class="sys-caption">
					Every control has a resting, hover, pressed, focused and disabled state. Focus is
					always the signal colour, never removed.
				</p>
			</article>

			<article class="sys sys--wide">
				<div class="specimen-head">
					<span class="demo-title">Composition</span>
					<span class="mono sys-note">an editorial grid</span>
				</div>
				<div class="composition">
					<div class="comp-masthead">
						<span class="comp-kicker mono">FORMA / A FIELD MANUAL</span>
						<span class="comp-issue mono">ISSUE 01 · 2026</span>
					</div>
					<h3 class="comp-headline serif">The page as a <em class="italic">measured</em> object</h3>
					<div class="comp-columns">
						<p>
							<span class="dropcap serif">A</span> layout is a set of decisions about where things
							begin and end: a measure, a margin, a column, a rule. The grid is not a cage; it is
							the floor you stand on while you reach.
						</p>
						<p>
							This page uses one twelve-column measure at large sizes, collapsing to a single
							column with generous margins on phones. Hairlines separate chapters; space does the
							rest. Type alternates between a serif for voice and a mono for evidence.
						</p>
					</div>
					<div class="comp-caption mono">
						<span>FIG. A</span>
						<span>One measure · two voices · three weights of rule</span>
					</div>
				</div>
			</article>
		</div>
	</div>
</section>

<style>
	.system-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: 1px;
		background: var(--rule);
		border: 1px solid var(--rule);
	}
	@media (min-width: 880px) {
		.system-grid {
			grid-template-columns: 1fr 1fr;
		}
		.sys--wide {
			grid-column: 1 / -1;
		}
	}
	.sys {
		background: var(--paper);
		padding: clamp(16px, 2.4vw, 26px);
		display: flex;
		flex-direction: column;
		gap: 16px;
		min-width: 0;
	}
	.specimen-head {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: 10px;
	}
	.sys-note {
		font-size: 8px;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--muted);
	}
	.sys-caption {
		font-size: 11px;
		line-height: 1.6;
		color: var(--muted);
		max-width: 52ch;
	}
	.specimen {
		display: flex;
		align-items: flex-end;
		gap: 20px;
		flex-wrap: wrap;
		padding-block: 6px;
	}
	.specimen-glyph {
		font-size: clamp(72px, 12vw, 132px);
		line-height: 0.76;
		letter-spacing: -0.05em;
	}
	.specimen-meta {
		display: grid;
		gap: 3px;
		font-size: 8px;
		letter-spacing: 0.06em;
		color: var(--muted);
		overflow-wrap: anywhere;
	}
	.scale-list {
		list-style: none;
		margin: 0;
		padding: 0;
	}
	.scale-list li {
		display: grid;
		grid-template-columns: 62px minmax(0, 1fr) 72px 58px;
		align-items: baseline;
		gap: 8px;
		padding: 7px 0;
		border-bottom: 1px solid var(--rule);
	}
	.scale-list li:last-child {
		border-bottom: 0;
	}
	.scale-meta {
		font-size: 8px;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--muted);
	}
	.scale-sample {
		font-family: var(--font-display);
		line-height: 1;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}
	.scale-token,
	.scale-use {
		font-size: 8px;
		color: var(--muted);
	}
	.scale-use {
		text-align: right;
		text-transform: uppercase;
		letter-spacing: 0.06em;
	}
	.swatches {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(104px, 1fr));
		gap: 8px;
	}
	.swatch {
		display: grid;
		gap: 5px;
		text-align: left;
		border: 1px solid var(--rule);
		padding: 5px;
		transition: border-color 150ms var(--ease-out);
	}
	.swatch:hover {
		border-color: var(--ink);
	}
	.swatch-chip {
		display: block;
		height: 34px;
		border: 1px solid var(--rule);
	}
	.swatch-name {
		font-size: 10px;
	}
	.swatch-token {
		font-size: 8px;
		color: var(--muted);
	}
	.spacing-list {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		gap: 7px;
	}
	.spacing-list li {
		display: flex;
		align-items: center;
		gap: 10px;
	}
	.spacing-bar {
		height: 8px;
		background: var(--ink);
	}
	.spacing-value {
		font-size: 8px;
		color: var(--muted);
	}
	.surfaces {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(110px, 1fr));
		gap: 10px;
	}
	.surface {
		height: 74px;
		display: grid;
		place-items: center;
		border: 1px solid var(--rule);
		font-size: 8px;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--muted);
	}
	.surface--flat {
		background: var(--paper);
	}
	.surface--raised {
		background: var(--surface);
		box-shadow: var(--shadow-2);
	}
	.surface--pop {
		background: var(--surface);
		box-shadow: var(--shadow-pop);
	}
	.rule-samples {
		display: grid;
		gap: 8px;
	}
	.rule-sample {
		height: 1px;
		background: var(--rule);
	}
	.rule-sample--strong {
		background: var(--rule-strong);
	}
	.states {
		display: flex;
		flex-wrap: wrap;
		gap: 8px;
	}
	.state-btn {
		height: 32px;
		padding-inline: 13px;
		border: 1px solid var(--rule-strong);
		border-radius: var(--radius-1);
		font-size: 12px;
	}
	.state-btn--hover {
		background: var(--ink);
		color: var(--paper);
		border-color: var(--ink);
	}
	.state-btn--active {
		background: var(--ink);
		color: var(--paper);
		border-color: var(--ink);
		translate: 0 1px;
		box-shadow: inset 0 2px 4px rgb(0 0 0 / 0.3);
	}
	.state-btn--focus {
		outline: 2px solid var(--accent);
		outline-offset: 3px;
	}
	.state-btn:disabled {
		opacity: 0.35;
	}
	.composition {
		border: 1px solid var(--rule);
		padding: clamp(16px, 3vw, 34px);
		background: var(--surface);
	}
	.comp-masthead {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		padding-bottom: 10px;
		border-bottom: 2px solid var(--ink);
	}
	.comp-kicker,
	.comp-issue {
		font-size: 8px;
		letter-spacing: 0.14em;
	}
	.comp-issue {
		color: var(--muted);
	}
	.comp-headline {
		font-size: clamp(1.9rem, 1.2rem + 2.6vw, 3.6rem);
		line-height: 0.98;
		letter-spacing: -0.03em;
		margin-block: clamp(16px, 2.5vw, 26px);
		max-width: 16ch;
	}
	.comp-headline em {
		color: var(--accent);
	}
	.comp-columns {
		display: grid;
		grid-template-columns: 1fr;
		gap: 18px;
		font-size: 11px;
		line-height: 1.7;
		color: var(--ink-2);
	}
	@media (min-width: 700px) {
		.comp-columns {
			grid-template-columns: 1fr 1fr;
			gap: 28px;
		}
	}
	.dropcap {
		float: left;
		font-size: 42px;
		line-height: 0.8;
		padding-right: 6px;
		padding-top: 3px;
		color: var(--accent);
	}
	.comp-caption {
		display: flex;
		justify-content: space-between;
		gap: 14px;
		margin-top: 24px;
		padding-top: 10px;
		border-top: 1px solid var(--rule);
		font-size: 8px;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--muted);
	}
</style>
