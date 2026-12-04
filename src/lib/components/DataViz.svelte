<script lang="ts">
	import SectionHeader from './SectionHeader.svelte';

	/* ---------- line chart ---------- */
	const series = [14, 22, 18, 31, 27, 39, 35, 48, 44, 58, 53, 66];
	const W = 640;
	const H = 240;
	const PAD = 28;
	const max = Math.max(...series) * 1.1;

	const points = $derived(
		series.map((value, index) => ({
			value,
			index,
			x: PAD + (index * (W - PAD * 2)) / (series.length - 1),
			y: H - PAD - (value / max) * (H - PAD * 2)
		}))
	);
	const line = $derived(points.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' '));
	const area = $derived(
		`${line} L${points[points.length - 1].x.toFixed(1)},${H - PAD} L${points[0].x.toFixed(1)},${H - PAD} Z`
	);
	let active = $state(series.length - 1);
	const activePoint = $derived(points[active]);

	/* ---------- bars ---------- */
	const datasets = {
		output: { label: 'Output', values: [38, 52, 44, 68, 57, 82, 71], unit: 'drawings' },
		revisions: { label: 'Revisions', values: [22, 31, 26, 41, 36, 54, 47], unit: 'edits' }
	};
	let dataset = $state<keyof typeof datasets>('output');
	let activeBar = $state(5);
	const bars = $derived(datasets[dataset]);
	const barMax = $derived(Math.max(...bars.values));

	/* ---------- radial ---------- */
	let radial = $state(72);
	const RADIUS = 54;
	const CIRC = 2 * Math.PI * RADIUS;

	/* ---------- activity ---------- */
	const WEEKS = 24;
	const DAYS = 7;
	const activity = Array.from({ length: WEEKS * DAYS }, (_, i) => {
		const a = Math.sin(i * 1.7) * 0.5 + 0.5;
		const b = Math.cos(i * 0.63) * 0.5 + 0.5;
		return Math.round((a * 0.6 + b * 0.4) * 4);
	});
	const total = activity.reduce((sum, value) => sum + value, 0);
	let activeCell = $state<number | null>(null);

	/* ---------- data grid ---------- */
	const rows = [
		{ name: 'Display', size: '4 – 11.5 rem', use: 'Hero' },
		{ name: 'Title', size: '2.2 – 3.4 rem', use: 'Sections' },
		{ name: 'Lede', size: '1.35 – 1.7 rem', use: 'Introductions' },
		{ name: 'Body', size: '0.95 – 1.05 rem', use: 'Reading' },
		{ name: 'Mono', size: '0.66 – 0.86 rem', use: 'Measurements' }
	];
	type SortKey = 'name' | 'size' | 'use';
	let sortKey = $state<SortKey>('name');
	let direction = $state(1);
	const sortedRows = $derived(
		[...rows].sort((a, b) => a[sortKey].localeCompare(b[sortKey]) * direction)
	);
	function sortBy(key: SortKey) {
		if (sortKey === key) direction = -direction;
		else {
			sortKey = key;
			direction = 1;
		}
	}

	/* ---------- timeline ---------- */
	const milestones = [
		{ year: '2019', title: 'A sketchbook', note: 'Grids, margins, a stubborn serif.' },
		{ year: '2021', title: 'A system', note: 'Tokens replace taste-by-eye.' },
		{ year: '2023', title: 'A laboratory', note: 'Interactions become specimens.' },
		{ year: '2025', title: 'A language', note: 'Every part earns its state.' },
		{ year: '2026', title: 'FORMA', note: 'One page, six chapters, no filler.' }
	];
</script>

<section id="data" class="section">
	<div class="shell">
		<SectionHeader
			num="04"
			title="Data,"
			accent="drawn"
			intro="Charts as typography: ink lines, hairline grids and one signal colour. Every mark is SVG or CSS, and every readout is real."
		/>

		<div class="viz-grid">
			<article class="viz viz--wide">
				<div class="viz-head">
					<div>
						<span class="demo-title">Drawings per week</span>
						<p class="viz-sub mono">12 weeks · index of output</p>
					</div>
					<div class="viz-readout">
						<span class="viz-value">{activePoint.value}</span>
						<span class="mono viz-delta">week {activePoint.index + 1}</span>
					</div>
				</div>
				<div class="line-chart">
					<svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Line chart of drawings per week, rising from 14 to 66">
						<defs>
							<linearGradient id="viz-fill" x1="0" y1="0" x2="0" y2="1">
								<stop offset="0" stop-color="var(--accent)" stop-opacity="0.16" />
								<stop offset="1" stop-color="var(--accent)" stop-opacity="0" />
							</linearGradient>
						</defs>
						{#each [0, 1, 2, 3] as g (g)}
							<line
								x1={PAD}
								x2={W - PAD}
								y1={PAD + (g * (H - PAD * 2)) / 3}
								y2={PAD + (g * (H - PAD * 2)) / 3}
								stroke="var(--rule)"
								stroke-width="1"
							/>
						{/each}
						<path d={area} fill="url(#viz-fill)" />
						<path d={line} fill="none" stroke="var(--accent)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
						<line
							x1={activePoint.x}
							x2={activePoint.x}
							y1={PAD}
							y2={H - PAD}
							stroke="var(--ink)"
							stroke-width="0.7"
							stroke-dasharray="2 3"
							opacity="0.4"
						/>
						<circle cx={activePoint.x} cy={activePoint.y} r="4" fill="var(--accent)" />
					</svg>
					<div class="point-row">
						{#each points as point (point.index)}
							<button
								class="point"
								class:active={active === point.index}
								style:left={`${(point.x / W) * 100}%`}
								style:top={`${(point.y / H) * 100}%`}
								onclick={() => (active = point.index)}
								aria-label={`Week ${point.index + 1}: ${point.value} drawings`}
							></button>
						{/each}
					</div>
				</div>
				<p class="viz-caption mono">Focus a point with Tab, or press one. The readout follows.</p>
			</article>

			<article class="viz">
				<div class="viz-head">
					<span class="demo-title">Completion</span>
					<span class="mono viz-sub">{radial}%</span>
				</div>
				<div class="radial-wrap">
					<svg viewBox="0 0 140 140" role="img" aria-label={`Completion ${radial} percent`}>
						<circle cx="70" cy="70" r={RADIUS} fill="none" stroke="var(--rule)" stroke-width="6" />
						<circle
							cx="70"
							cy="70"
							r={RADIUS}
							fill="none"
							stroke="var(--accent)"
							stroke-width="6"
							stroke-linecap="round"
							stroke-dasharray={CIRC}
							stroke-dashoffset={CIRC * (1 - radial / 100)}
							transform="rotate(-90 70 70)"
							class="radial-ring"
						/>
						<text x="70" y="66" text-anchor="middle" class="radial-num">{radial}</text>
						<text x="70" y="84" text-anchor="middle" class="radial-unit">PERCENT</text>
					</svg>
					<input
						class="radial-range"
						type="range"
						min="0"
						max="100"
						bind:value={radial}
						aria-label="Completion percentage"
					/>
				</div>
			</article>

			<article class="viz">
				<div class="viz-head">
					<span class="demo-title">Bars</span>
					<div class="bar-toggle">
						{#each Object.entries(datasets) as [key, set] (key)}
							<button
								class="bar-tab"
								class:active={dataset === key}
								onclick={() => { dataset = key as keyof typeof datasets; activeBar = 5; }}
							>{set.label}</button>
						{/each}
					</div>
				</div>
				<div class="bars" role="img" aria-label={`${bars.label} by week`}>
					{#each bars.values as value, index (index)}
						<button
							class="bar"
							class:active={activeBar === index}
							style:--h={`${(value / barMax) * 100}%`}
							onclick={() => (activeBar = index)}
							aria-label={`Week ${index + 1}: ${value} ${bars.unit}`}
						>
							<span class="bar-fill"></span>
						</button>
					{/each}
				</div>
				<p class="viz-caption mono">Week {activeBar + 1} · {bars.values[activeBar]} {bars.unit}</p>
			</article>

			<article class="viz viz--wide">
				<div class="viz-head">
					<span class="demo-title">Activity</span>
					<span class="mono viz-sub">{total} marks · 24 weeks</span>
				</div>
				<div class="heatmap" role="img" aria-label="Activity heatmap, 24 weeks by 7 days">
					{#each activity as level, index (index)}
						<button
							class="heat-cell"
							data-level={level}
							class:active={activeCell === index}
							onclick={() => (activeCell = index)}
							aria-label={`Week ${Math.floor(index / 7) + 1}, day ${(index % 7) + 1}: level ${level}`}
						></button>
					{/each}
				</div>
				<div class="heat-legend mono">
					<span>less</span>
					{#each [0, 1, 2, 3, 4] as level (level)}
						<span class="heat-swatch" data-level={level}></span>
					{/each}
					<span>more</span>
					{#if activeCell !== null}
						<span class="heat-readout">· cell {activeCell + 1}: level {activity[activeCell]}</span>
					{/if}
				</div>
			</article>

			<article class="viz">
				<div class="viz-head">
					<span class="demo-title">Type scale</span>
					<span class="mono viz-sub">sortable</span>
				</div>
				<table class="data-table">
					<thead>
						<tr>
							{#each [['name', 'Name'], ['size', 'Size'], ['use', 'Use']] as [key, label] (key)}
								<th>
									<button onclick={() => sortBy(key as SortKey)}>
										{label}
										{#if sortKey === key}<span class="sort-mark">{direction > 0 ? '↑' : '↓'}</span>{/if}
									</button>
								</th>
							{/each}
						</tr>
					</thead>
					<tbody>
						{#each sortedRows as row (row.name)}
							<tr>
								<td>{row.name}</td>
								<td class="mono">{row.size}</td>
								<td class="muted">{row.use}</td>
							</tr>
						{/each}
					</tbody>
				</table>
			</article>

			<article class="viz">
				<div class="viz-head">
					<span class="demo-title">Timeline</span>
					<span class="mono viz-sub">2019 → 2026</span>
				</div>
				<ol class="milestones">
					{#each milestones as milestone (milestone.year)}
						<li>
							<span class="milestone-year mono">{milestone.year}</span>
							<span class="milestone-dot"></span>
							<span class="milestone-body">
								<span class="milestone-title serif">{milestone.title}</span>
								<span class="milestone-note">{milestone.note}</span>
							</span>
						</li>
					{/each}
				</ol>
			</article>
		</div>
	</div>
</section>

<style>
	.viz-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: 1px;
		background: var(--rule);
		border: 1px solid var(--rule);
	}
	@media (min-width: 880px) {
		.viz-grid {
			grid-template-columns: 1fr 1fr;
		}
		.viz--wide {
			grid-column: 1 / -1;
		}
	}
	.viz {
		background: var(--paper);
		padding: clamp(16px, 2.4vw, 26px);
		display: flex;
		flex-direction: column;
		gap: 16px;
		min-width: 0;
	}
	.viz-head {
		display: flex;
		align-items: flex-start;
		justify-content: space-between;
		gap: 12px;
	}
	.viz-sub {
		font-size: 9px;
		letter-spacing: 0.06em;
		color: var(--muted);
		margin-top: 5px;
		text-transform: uppercase;
	}
	.viz-readout {
		display: flex;
		align-items: baseline;
		gap: 8px;
	}
	.viz-value {
		font-family: var(--font-display);
		font-size: 34px;
		line-height: 0.9;
		letter-spacing: -0.03em;
	}
	.viz-delta {
		font-size: 9px;
		color: var(--accent);
		text-transform: uppercase;
		letter-spacing: 0.08em;
	}
	.line-chart {
		position: relative;
	}
	.line-chart svg {
		width: 100%;
		height: auto;
		overflow: visible;
	}
	.point-row {
		position: absolute;
		inset: 0;
	}
	.point {
		position: absolute;
		width: 18px;
		height: 18px;
		translate: -50% -50%;
		border-radius: 50%;
		opacity: 0;
	}
	.point::after {
		content: '';
		position: absolute;
		inset: 6px;
		border-radius: 50%;
		background: var(--accent);
		opacity: 0.35;
		transition: opacity 140ms var(--ease-out);
	}
	.point:hover::after,
	.point:focus-visible::after,
	.point.active::after {
		opacity: 1;
	}
	.point:focus-visible {
		outline: 1px solid var(--accent);
		outline-offset: -2px;
	}
	.viz-caption {
		font-size: 9px;
		color: var(--muted);
		letter-spacing: 0.02em;
	}
	.radial-wrap {
		display: grid;
		place-items: center;
		gap: 14px;
		flex: 1;
	}
	.radial-wrap svg {
		width: min(100%, 170px);
	}
	.radial-ring {
		transition: stroke-dashoffset 300ms var(--ease-out);
	}
	.radial-num {
		font-family: var(--font-display);
		font-size: 34px;
		fill: var(--ink);
		letter-spacing: -0.03em;
	}
	.radial-unit {
		font-family: var(--font-mono);
		font-size: 6px;
		letter-spacing: 0.18em;
		fill: var(--muted);
	}
	.radial-range {
		width: 80%;
		accent-color: var(--accent);
	}
	.bar-toggle {
		display: flex;
		gap: 2px;
	}
	.bar-tab {
		height: 22px;
		padding-inline: 8px;
		border: 1px solid var(--rule);
		border-radius: var(--radius-round);
		font-family: var(--font-mono);
		font-size: 8px;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--muted);
	}
	.bar-tab.active {
		background: var(--ink);
		color: var(--paper);
		border-color: var(--ink);
	}
	.bars {
		flex: 1;
		min-height: 130px;
		display: flex;
		align-items: flex-end;
		gap: 7px;
		border-bottom: 1px solid var(--rule-strong);
		padding-top: 10px;
	}
	.bar {
		flex: 1;
		height: 100%;
		display: flex;
		align-items: flex-end;
		position: relative;
	}
	.bar-fill {
		width: 100%;
		height: var(--h);
		background: var(--paper-3);
		border: 1px solid var(--rule);
		border-bottom: 0;
		transition:
			height 500ms var(--ease-out),
			background 200ms var(--ease-out);
	}
	.bar:hover .bar-fill {
		background: var(--accent-soft);
		border-color: var(--accent);
	}
	.bar.active .bar-fill {
		background: var(--accent);
		border-color: var(--accent);
	}
	.heatmap {
		display: grid;
		grid-template-columns: repeat(24, 1fr);
		grid-auto-rows: 1fr;
		gap: 3px;
		aspect-ratio: 24 / 7;
	}
	.heat-cell {
		background: var(--paper-2);
		border: 1px solid transparent;
		transition:
			scale 120ms var(--ease-out),
			border-color 120ms var(--ease-out);
	}
	.heat-cell[data-level='1'] {
		background: color-mix(in oklab, var(--accent) 22%, var(--paper));
	}
	.heat-cell[data-level='2'] {
		background: color-mix(in oklab, var(--accent) 42%, var(--paper));
	}
	.heat-cell[data-level='3'] {
		background: color-mix(in oklab, var(--accent) 66%, var(--paper));
	}
	.heat-cell[data-level='4'] {
		background: var(--accent);
	}
	.heat-cell:hover,
	.heat-cell.active {
		border-color: var(--ink);
		scale: 1.15;
	}
	.heat-legend {
		display: flex;
		align-items: center;
		gap: 5px;
		font-size: 8px;
		text-transform: uppercase;
		letter-spacing: 0.08em;
		color: var(--muted);
	}
	.heat-swatch {
		width: 10px;
		height: 10px;
		background: var(--paper-2);
	}
	.heat-swatch[data-level='1'] {
		background: color-mix(in oklab, var(--accent) 22%, var(--paper));
	}
	.heat-swatch[data-level='2'] {
		background: color-mix(in oklab, var(--accent) 42%, var(--paper));
	}
	.heat-swatch[data-level='3'] {
		background: color-mix(in oklab, var(--accent) 66%, var(--paper));
	}
	.heat-swatch[data-level='4'] {
		background: var(--accent);
	}
	.heat-readout {
		color: var(--accent);
	}
	.data-table {
		width: 100%;
		border-collapse: collapse;
		font-size: 11px;
	}
	.data-table th {
		text-align: left;
		border-bottom: 1px solid var(--rule-strong);
		padding: 0;
	}
	.data-table th button {
		display: inline-flex;
		gap: 4px;
		padding: 7px 4px;
		font-family: var(--font-mono);
		font-size: 8px;
		letter-spacing: 0.1em;
		text-transform: uppercase;
		color: var(--muted);
	}
	.data-table th button:hover {
		color: var(--ink);
	}
	.sort-mark {
		color: var(--accent);
	}
	.data-table td {
		padding: 8px 4px;
		border-bottom: 1px solid var(--rule);
	}
	.data-table tr:last-child td {
		border-bottom: 0;
	}
	.data-table td.mono {
		font-size: 9px;
		color: var(--muted);
	}
	.milestones {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		gap: 0;
	}
	.milestones li {
		display: grid;
		grid-template-columns: 40px 12px 1fr;
		gap: 10px;
		padding-bottom: 16px;
		position: relative;
	}
	.milestones li::before {
		content: '';
		position: absolute;
		left: 55px;
		top: 8px;
		bottom: 0;
		width: 1px;
		background: var(--rule);
	}
	.milestones li:last-child::before {
		display: none;
	}
	.milestone-year {
		font-size: 9px;
		color: var(--muted);
		padding-top: 2px;
	}
	.milestone-dot {
		width: 7px;
		height: 7px;
		border-radius: 50%;
		background: var(--accent);
		margin-top: 3px;
		position: relative;
		z-index: 1;
	}
	.milestone-body {
		display: grid;
		gap: 1px;
	}
	.milestone-title {
		font-size: 15px;
		line-height: 1.2;
	}
	.milestone-note {
		font-size: 10px;
		color: var(--muted);
	}
</style>
