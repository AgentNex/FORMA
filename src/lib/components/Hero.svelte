<script lang="ts">
	import { onMount } from 'svelte';

	const words = ['interfaces', 'objects', 'systems', 'gestures', 'spaces'];
	let wordIndex = $state(0);
	let mx = $state(0);
	let my = $state(0);

	onMount(() => {
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		const id = setInterval(() => (wordIndex = (wordIndex + 1) % words.length), 2600);
		return () => clearInterval(id);
	});

	function track(event: PointerEvent) {
		const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
		mx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
		my = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
	}

	function reset() {
		mx = 0;
		my = 0;
	}
</script>

<section
	id="top"
	class="hero"
	aria-label="FORMA introduction"
	onpointermove={track}
	onpointerleave={reset}
	style:--mx={mx}
	style:--my={my}
>
	<div class="hero-top shell">
		<span class="eyebrow">Design laboratory · Issue 01</span>
		<span class="eyebrow hero-top-right">Svelte 5 × ui-sdk</span>
	</div>

	<div class="hero-main shell">
		<h1 class="word" aria-label="FORMA">
			{#each [...'FORMA'] as letter, index (index)}
				<span class="letter" style:--i={index} aria-hidden="true">{letter}</span>
			{/each}
			<span class="word-mark" aria-hidden="true">®</span>
		</h1>

		<div class="hero-sub">
			<div class="hero-copy">
				<p class="lede">
					A laboratory for <em class="italic accent">form</em> — where type, interaction and
					motion are studied as materials.
				</p>
				<p class="rotator mono" aria-hidden="true">
					<span class="rotator-key">now studying</span>
					<span class="rotator-word">{words[wordIndex]}</span>
				</p>
			</div>

			<figure class="study" aria-label="Form study number four: a geometric composition">
				<svg viewBox="0 0 260 300" role="img" aria-hidden="true">
					<defs>
						<pattern id="hero-grid" width="20" height="20" patternUnits="userSpaceOnUse">
							<path d="M20 0H0V20" fill="none" stroke="currentColor" stroke-width="0.5" opacity="0.18" />
						</pattern>
						<clipPath id="hero-clip">
							<rect x="24" y="24" width="212" height="252" />
						</clipPath>
					</defs>
					<rect x="24" y="24" width="212" height="252" fill="url(#hero-grid)" />
					<g clip-path="url(#hero-clip)">
						<circle class="study-orbit" cx="130" cy="150" r="86" fill="none" stroke="var(--ink)" stroke-width="0.9" />
						<circle cx="130" cy="150" r="54" fill="none" stroke="var(--accent)" stroke-width="1.4" />
						<rect class="study-square" x="82" y="102" width="96" height="96" fill="none" stroke="var(--ink)" stroke-width="0.9" transform="rotate(12 130 150)" />
						<path d="M130 54 196 206 64 206Z" fill="none" stroke="var(--ink)" stroke-width="0.9" opacity="0.55" />
						<path d="M130 96v108M76 150h108" stroke="var(--accent)" stroke-width="0.7" stroke-dasharray="2 4" />
						<circle cx="130" cy="150" r="2.4" fill="var(--accent)" />
						<circle class="study-dot" cx="130" cy="64" r="3" fill="var(--ink)" />
					</g>
					<g class="study-notes" fill="var(--muted)" font-family="var(--font-mono)" font-size="7" letter-spacing="0.08em">
						<text x="24" y="16">FIG. 01</text>
						<text x="236" y="16" text-anchor="end">FORM / 4</text>
						<text x="24" y="292">100 × 120</text>
						<text x="236" y="292" text-anchor="end">INK + SIGNAL</text>
					</g>
				</svg>
				<figcaption class="mono">Study no. 04 · circle, square, triangle</figcaption>
			</figure>
		</div>
	</div>

	<div class="hero-foot shell">
		<a class="scroll-cue" href="#lab">
			<span class="mono">Scroll to inspect</span>
			<svg viewBox="0 0 12 26" width="10" height="22" aria-hidden="true">
				<path d="M6 1v22M1 18l5 5 5-5" fill="none" stroke="currentColor" stroke-width="1" />
			</svg>
		</a>
		<span class="mono foot-note">Six chapters · one continuous page</span>
		<span class="mono foot-note">Set in Iowan Old Style &amp; Helvetica</span>
	</div>
</section>

<style>
	.hero {
		position: relative;
		min-height: calc(100svh - var(--nav-h));
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		padding-block: 18px clamp(20px, 4vw, 48px);
		overflow: hidden;
	}
	.hero-top {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		padding-bottom: 14px;
		border-bottom: 1px solid var(--rule);
	}
	.hero-main {
		flex: 1;
		display: flex;
		flex-direction: column;
		justify-content: center;
		padding-block: clamp(28px, 5vw, 64px);
	}
	.word {
		display: flex;
		align-items: baseline;
		font-family: var(--font-display);
		font-weight: 400;
		font-size: var(--step-6);
		line-height: 0.82;
		letter-spacing: -0.055em;
		margin-left: -0.06em;
		user-select: none;
	}
	.letter {
		display: inline-block;
		translate: 0 0;
		transform: translate(
			calc(var(--mx) * var(--i) * 1.6px),
			calc(var(--my) * var(--i) * 1.2px)
		);
		transition: transform 700ms var(--ease-out);
		animation: letter-rise 1100ms var(--ease-out) both;
		animation-delay: calc(var(--i) * 90ms + 120ms);
	}
	.letter:nth-child(2) {
		font-style: italic;
	}
	.letter:nth-child(5) {
		color: var(--accent);
	}
	.word-mark {
		font-family: var(--font-mono);
		font-size: clamp(9px, 1vw, 13px);
		letter-spacing: 0;
		translate: 0.4em -2.9em;
		color: var(--muted);
	}
	@keyframes letter-rise {
		from {
			opacity: 0;
			transform: translateY(0.35em);
			clip-path: inset(0 0 100% 0);
		}
		to {
			opacity: 1;
			transform: translateY(0);
			clip-path: inset(-10% 0 -10% 0);
		}
	}
	.hero-sub {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: clamp(28px, 5vw, 64px);
		margin-top: clamp(24px, 4vw, 52px);
		align-items: end;
	}
	@media (min-width: 860px) {
		.hero-sub {
			grid-template-columns: minmax(0, 1.4fr) minmax(220px, 0.6fr);
		}
	}
	.hero-copy {
		display: grid;
		gap: 24px;
		max-width: 40ch;
	}
	.lede {
		font-size: clamp(1.2rem, 1rem + 0.9vw, 1.9rem);
	}
	.rotator {
		display: flex;
		align-items: baseline;
		gap: 12px;
		font-size: 11px;
		color: var(--muted);
		letter-spacing: 0.04em;
	}
	.rotator-key {
		text-transform: uppercase;
		letter-spacing: 0.12em;
		font-size: 9px;
		opacity: 0.7;
	}
	.rotator-word {
		color: var(--accent);
		display: inline-block;
		animation: word-in 500ms var(--ease-out);
	}
	@keyframes word-in {
		from {
			opacity: 0;
			transform: translateY(6px);
		}
		to {
			opacity: 1;
			transform: translateY(0);
		}
	}
	.study {
		margin: 0;
		max-width: 280px;
		justify-self: end;
		width: 100%;
	}
	.study svg {
		width: 100%;
		height: auto;
		color: var(--ink);
		transform: translate(calc(var(--mx) * 7px), calc(var(--my) * 7px));
		transition: transform 900ms var(--ease-out);
	}
	.study figcaption {
		margin-top: 10px;
		font-size: 9px;
		letter-spacing: 0.06em;
		color: var(--muted);
		text-transform: uppercase;
		text-align: right;
	}
	.study-orbit {
		transform-origin: 130px 150px;
		animation: orbit 26s linear infinite;
		stroke-dasharray: 540;
	}
	.study-square {
		transform-origin: 130px 150px;
		animation: counter 40s linear infinite;
	}
	.study-dot {
		transform-origin: 130px 150px;
		animation: orbit 14s linear infinite reverse;
	}
	@keyframes orbit {
		to {
			transform: rotate(360deg);
		}
	}
	@keyframes counter {
		to {
			transform: rotate(-360deg);
		}
	}
	.hero-foot {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 16px;
		padding-top: 16px;
		border-top: 1px solid var(--rule);
	}
	.scroll-cue {
		display: inline-flex;
		align-items: center;
		gap: 9px;
		text-decoration: none;
		color: var(--muted);
		transition: color 180ms var(--ease-out);
	}
	.scroll-cue:hover {
		color: var(--accent);
	}
	.scroll-cue .mono {
		font-size: 9px;
		letter-spacing: 0.1em;
		text-transform: uppercase;
	}
	.scroll-cue svg {
		animation: nudge 2.6s var(--ease-in-out) infinite;
	}
	@keyframes nudge {
		0%,
		100% {
			transform: translateY(0);
		}
		50% {
			transform: translateY(4px);
		}
	}
	.foot-note {
		font-size: 9px;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--muted);
	}
	@media (max-width: 700px) {
		.foot-note {
			display: none;
		}
		.study {
			justify-self: start;
			max-width: 220px;
		}
		.word-mark {
			display: none;
		}
	}
</style>
