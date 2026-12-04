<script lang="ts">
	import { Menu, MenuContent, MenuItem, MenuTrigger } from '@ui-sdk/svelte/menu';
	import { Resizable, ResizableHandle, ResizablePanel } from '@ui-sdk/svelte/resizable';
	import SectionHeader from './SectionHeader.svelte';

	const COLS = 8;
	const ROWS = 6;

	let layers = $state([
		{ id: 'grid', name: 'Construction grid', kind: 'guide' },
		{ id: 'circle', name: 'Primary circle', kind: 'shape' },
		{ id: 'square', name: 'Rotated square', kind: 'shape' },
		{ id: 'triangle', name: 'Triangle outline', kind: 'shape' },
		{ id: 'notes', name: 'Dimension notes', kind: 'text' },
		{ id: 'signal', name: 'Signal crosshair', kind: 'guide' }
	]);

	let dragIndex = $state<number | null>(null);
	let overIndex = $state<number | null>(null);
	let announcement = $state('');

	let gridEl = $state<HTMLDivElement>();
	let benchEl = $state<HTMLDivElement>();
	let selected = $state<Set<number>>(new Set());
	let baseSelection = new Set<number>();
	let lassoStart = $state<{ x: number; y: number } | null>(null);
	let lassoRect = $state<{ x: number; y: number; w: number; h: number } | null>(null);

	let floatPos = $state({ x: 32, y: 230 });
	let floatDrag = $state<{ px: number; py: number; x: number; y: number } | null>(null);

	function reorder(from: number, to: number) {
		if (from === to) return;
		const next = [...layers];
		const [moved] = next.splice(from, 1);
		next.splice(to, 0, moved);
		layers = next;
		announcement = `${moved.name} moved to position ${to + 1} of ${next.length}`;
	}

	function onDragStart(event: DragEvent, index: number) {
		dragIndex = index;
		event.dataTransfer?.setData('text/plain', String(index));
		if (event.dataTransfer) event.dataTransfer.effectAllowed = 'move';
	}
	function onDragOver(event: DragEvent, index: number) {
		event.preventDefault();
		overIndex = index;
	}
	function onDrop(event: DragEvent, index: number) {
		event.preventDefault();
		if (dragIndex !== null) reorder(dragIndex, index);
		dragIndex = null;
		overIndex = null;
	}
	function onDragEnd() {
		dragIndex = null;
		overIndex = null;
	}
	function nudge(index: number, direction: -1 | 1) {
		const to = index + direction;
		if (to < 0 || to >= layers.length) return;
		reorder(index, to);
	}

	function clamp(value: number, min: number, max: number) {
		return Math.min(Math.max(value, min), Math.max(min, max));
	}

	function point(event: PointerEvent) {
		const rect = gridEl!.getBoundingClientRect();
		return { x: event.clientX - rect.left, y: event.clientY - rect.top };
	}

	function paint(base: Set<number>, rect: { x: number; y: number; w: number; h: number }) {
		if (!gridEl) return;
		const g = gridEl.getBoundingClientRect();
		const box = {
			left: g.left + rect.x,
			top: g.top + rect.y,
			right: g.left + rect.x + rect.w,
			bottom: g.top + rect.y + rect.h
		};
		const next = new Set(base);
		for (const child of Array.from(gridEl.children)) {
			if (!(child instanceof HTMLElement) || child.dataset.cell === undefined) continue;
			const r = child.getBoundingClientRect();
			if (r.left < box.right && r.right > box.left && r.top < box.bottom && r.bottom > box.top) {
				next.add(Number(child.dataset.cell));
			}
		}
		selected = next;
	}

	function onGridDown(event: PointerEvent) {
		if (event.button !== 0 || !gridEl) return;
		event.preventDefault();
		const p = point(event);
		baseSelection = event.shiftKey ? new Set(selected) : new Set();
		lassoStart = p;
		lassoRect = { x: p.x, y: p.y, w: 0, h: 0 };
		gridEl.setPointerCapture(event.pointerId);
	}

	function onGridMove(event: PointerEvent) {
		if (!lassoStart) return;
		const p = point(event);
		const rect = {
			x: Math.min(lassoStart.x, p.x),
			y: Math.min(lassoStart.y, p.y),
			w: Math.abs(p.x - lassoStart.x),
			h: Math.abs(p.y - lassoStart.y)
		};
		lassoRect = rect;
		paint(baseSelection, rect);
	}

	function onGridUp(event: PointerEvent) {
		if (!lassoStart) return;
		if (lassoRect && lassoRect.w < 3 && lassoRect.h < 3) {
			// a plain click: toggle the cell under the pointer
			const target = document.elementFromPoint(event.clientX, event.clientY) as HTMLElement | null;
			const cell = target?.closest<HTMLElement>('[data-cell]');
			if (cell?.dataset.cell !== undefined) {
				const index = Number(cell.dataset.cell);
				const next = new Set(baseSelection);
				if (next.has(index)) next.delete(index);
				else next.add(index);
				selected = next;
			}
		}
		lassoStart = null;
		lassoRect = null;
		if (gridEl?.hasPointerCapture(event.pointerId)) gridEl.releasePointerCapture(event.pointerId);
	}

	function onSelectionAction(value: string) {
		if (value === 'all') selected = new Set(Array.from({ length: COLS * ROWS }, (_, i) => i));
		if (value === 'clear') selected = new Set();
		if (value === 'invert') {
			const next = new Set<number>();
			for (let i = 0; i < COLS * ROWS; i++) if (!selected.has(i)) next.add(i);
			selected = next;
		}
		if (value === 'first-row') selected = new Set(Array.from({ length: COLS }, (_, i) => i));
	}

	function onFloatDown(event: PointerEvent) {
		(event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
		floatDrag = { px: event.clientX, py: event.clientY, x: floatPos.x, y: floatPos.y };
	}
	function onFloatMove(event: PointerEvent) {
		if (!floatDrag || !benchEl) return;
		const bounds = benchEl.getBoundingClientRect();
		floatPos = {
			x: clamp(floatDrag.x + event.clientX - floatDrag.px, 8, bounds.width - 196),
			y: clamp(floatDrag.y + event.clientY - floatDrag.py, 8, bounds.height - 120)
		};
	}
	function onFloatUp() {
		floatDrag = null;
	}
</script>

<section id="interaction" class="section">
	<div class="shell">
		<SectionHeader
			num="02"
			title="Interaction"
			accent="playground"
			intro="Original machines, not screenshots. Reorder with a pointer or a keyboard, sweep a lasso, pull a panel, throw a palette across the bench."
		/>

		<div class="bench" bind:this={benchEl}>
			<div class="bench-bar">
				<span class="mono bench-label">Workbench / 02</span>
				<span class="bench-status mono">{selected.size} cells · {layers.length} layers</span>
			</div>

			<div class="bench-grid">
				<aside class="layers">
					<div class="pane-head">
						<span class="demo-title">Layers</span>
						<span class="mono pane-head-note">drag to reorder</span>
					</div>
					<ul class="layer-list">
						{#each layers as layer, index (layer.id)}
							<li
								class="layer"
								class:dragging={dragIndex === index}
								class:over={overIndex === index && dragIndex !== index}
								draggable="true"
								ondragstart={(event) => onDragStart(event, index)}
								ondragover={(event) => onDragOver(event, index)}
								ondrop={(event) => onDrop(event, index)}
								ondragend={onDragEnd}
							>
								<span class="grip" aria-hidden="true">⠿</span>
								<span class="layer-name">{layer.name}</span>
								<span class="layer-kind mono">{layer.kind}</span>
								<button
									class="layer-nudge"
									aria-label={`Move ${layer.name} up`}
									onclick={() => nudge(index, -1)}
									disabled={index === 0}
								>↑</button>
								<button
									class="layer-nudge"
									aria-label={`Move ${layer.name} down`}
									onclick={() => nudge(index, 1)}
									disabled={index === layers.length - 1}
								>↓</button>
							</li>
						{/each}
					</ul>
					<p class="bench-hint mono">Pointer drag · arrow buttons · announced to screen readers</p>
					<p class="sr-only" aria-live="polite">{announcement}</p>
				</aside>

				<div class="canvas-wrap">
					<div class="pane-head">
						<span class="demo-title">Selection field</span>
						<div class="canvas-tools">
							<span class="mono pane-head-note">shift adds</span>
							<Menu onAction={onSelectionAction}>
								<MenuTrigger class="mini-btn">Actions</MenuTrigger>
								<MenuContent>
									<MenuItem value="all">Select all</MenuItem>
									<MenuItem value="first-row">First row</MenuItem>
									<MenuItem value="invert">Invert</MenuItem>
									<MenuItem value="clear">Clear</MenuItem>
								</MenuContent>
							</Menu>
						</div>
					</div>
					<div
						class="field"
						bind:this={gridEl}
						onpointerdown={onGridDown}
						onpointermove={onGridMove}
						onpointerup={onGridUp}
						onpointercancel={onGridUp}
						role="group"
						aria-label="Selection field, 48 cells. Drag to lasso, shift adds."
					>
						{#each Array.from({ length: COLS * ROWS }, (_, i) => i) as cell (cell)}
							<div class="cell" class:selected={selected.has(cell)} data-cell={cell}>
								<span>{String(cell + 1).padStart(2, '0')}</span>
							</div>
						{/each}
						{#if lassoRect}
							<div
								class="lasso"
								style:left={`${lassoRect.x}px`}
								style:top={`${lassoRect.y}px`}
								style:width={`${lassoRect.w}px`}
								style:height={`${lassoRect.h}px`}
							></div>
						{/if}
					</div>
					<p class="bench-hint mono">Drag a rectangle · click a cell · shift to add to the sweep</p>
				</div>
			</div>

			<div class="split">
				<div class="pane-head">
					<span class="demo-title">Resizable panels</span>
					<span class="mono pane-head-note">ui-sdk / resizable</span>
				</div>
				<Resizable class="split-group">
					<ResizablePanel defaultSize={38}>
						<div class="split-pane">
							<span class="mono split-label">FILES</span>
							<ul class="file-list">
								<li>src/</li>
								<li>app.css</li>
								<li>+page.svelte</li>
								<li>content.ts</li>
							</ul>
						</div>
					</ResizablePanel>
					<ResizableHandle class="split-handle" aria-label="Resize files and editor">
						<span aria-hidden="true">⋮</span>
					</ResizableHandle>
					<ResizablePanel>
						<div class="split-pane split-pane--editor">
							<span class="mono split-label">EDITOR</span>
							<pre><code>{`<section class="lab">\n  <Tabs defaultValue="controls">\n    …\n  </Tabs>\n</section>`}</code></pre>
						</div>
					</ResizablePanel>
				</Resizable>
			</div>

			<div
				class="floating"
				style:left={`${floatPos.x}px`}
				style:top={`${floatPos.y}px`}
			>
				<button
					class="float-handle"
					onpointerdown={onFloatDown}
					onpointermove={onFloatMove}
					onpointerup={onFloatUp}
					onpointercancel={onFloatUp}
					aria-label="Drag floating palette"
				>⠿</button>
				<div class="float-body">
					<span class="mono float-title">FLOATING</span>
					<span class="float-value">{selected.size}</span>
					<span class="mono float-note">selected</span>
				</div>
			</div>
		</div>
	</div>
</section>

<style>
	.bench {
		position: relative;
		border: 1px solid var(--rule);
		background: var(--paper-2);
		overflow: hidden;
	}
	.bench-bar {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 10px 14px;
		border-bottom: 1px solid var(--rule);
		background: var(--paper);
	}
	.bench-label {
		font-size: 9px;
		letter-spacing: 0.14em;
		text-transform: uppercase;
		color: var(--muted);
	}
	.bench-status {
		font-size: 9px;
		letter-spacing: 0.06em;
		color: var(--accent);
	}
	.bench-grid {
		display: grid;
		grid-template-columns: 1fr;
	}
	@media (min-width: 820px) {
		.bench-grid {
			grid-template-columns: 300px 1fr;
		}
	}
	.layers {
		padding: 16px;
		border-bottom: 1px solid var(--rule);
	}
	@media (min-width: 820px) {
		.layers {
			border-bottom: 0;
			border-right: 1px solid var(--rule);
		}
	}
	.pane-head {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: 10px;
		margin-bottom: 12px;
	}
	.pane-head-note {
		font-size: 9px;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--muted);
	}
	.layer-list {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		gap: 1px;
		background: var(--rule);
		border: 1px solid var(--rule);
	}
	.layer {
		display: flex;
		align-items: center;
		gap: 8px;
		padding: 8px 9px;
		background: var(--paper);
		cursor: grab;
		transition:
			background 150ms var(--ease-out),
			opacity 150ms var(--ease-out),
			transform 150ms var(--ease-out);
	}
	.layer:hover {
		background: var(--surface);
	}
	.layer.dragging {
		opacity: 0.45;
	}
	.layer.over {
		box-shadow: inset 0 2px 0 var(--accent);
		transform: translateY(1px);
	}
	.grip {
		color: var(--muted);
		font-size: 11px;
		letter-spacing: -2px;
	}
	.layer-name {
		font-size: 12px;
		flex: 1;
		min-width: 0;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}
	.layer-kind {
		font-size: 8px;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--muted);
	}
	.layer-nudge {
		width: 18px;
		height: 18px;
		display: grid;
		place-items: center;
		border: 1px solid var(--rule);
		border-radius: var(--radius-1);
		font-size: 9px;
		color: var(--muted);
	}
	.layer-nudge:hover:not(:disabled) {
		background: var(--ink);
		color: var(--paper);
		border-color: var(--ink);
	}
	.layer-nudge:disabled {
		opacity: 0.25;
	}
	.bench-hint {
		margin-top: 12px;
		font-size: 9px;
		line-height: 1.5;
		color: var(--muted);
		letter-spacing: 0.02em;
	}
	.canvas-wrap {
		padding: 16px;
		min-width: 0;
	}
	.canvas-tools {
		display: flex;
		align-items: center;
		gap: 10px;
	}
	.canvas-tools :global(.mini-btn) {
		height: 24px;
		padding-inline: 9px;
		border: 1px solid var(--rule-strong);
		border-radius: var(--radius-1);
		font-family: var(--font-mono);
		font-size: 9px;
		letter-spacing: 0.08em;
		text-transform: uppercase;
	}
	.canvas-tools :global(.mini-btn:hover) {
		background: var(--ink);
		color: var(--paper);
	}
	.field {
		position: relative;
		display: grid;
		grid-template-columns: repeat(8, 1fr);
		gap: 4px;
		padding: 4px;
		border: 1px solid var(--rule);
		background: var(--surface);
		touch-action: none;
		cursor: crosshair;
		user-select: none;
		outline: none;
	}
	.field:focus-visible {
		border-color: var(--accent);
	}
	.cell {
		aspect-ratio: 1;
		display: grid;
		place-items: center;
		border: 1px solid var(--rule);
		font-family: var(--font-mono);
		font-size: 8px;
		color: var(--muted);
		transition:
			background 120ms var(--ease-out),
			color 120ms var(--ease-out),
			border-color 120ms var(--ease-out);
	}
	.cell:hover {
		border-color: var(--ink);
		color: var(--ink);
	}
	.cell.selected {
		background: var(--accent);
		border-color: var(--accent);
		color: var(--on-accent);
	}
	.lasso {
		position: absolute;
		pointer-events: none;
		border: 1px solid var(--accent);
		background: color-mix(in oklab, var(--accent) 12%, transparent);
	}
	.split {
		padding: 16px;
		border-top: 1px solid var(--rule);
	}
	.split :global(.split-group) {
		height: 190px;
		display: flex;
		border: 1px solid var(--rule);
		background: var(--surface);
	}
	.split-pane {
		height: 100%;
		padding: 14px;
		overflow: auto;
	}
	.split-pane--editor {
		background: var(--paper-2);
	}
	.split-label {
		font-size: 8px;
		letter-spacing: 0.14em;
		color: var(--muted);
	}
	.file-list {
		list-style: none;
		padding: 0;
		margin: 12px 0 0;
		font-family: var(--font-mono);
		font-size: 11px;
		color: var(--ink-2);
		display: grid;
		gap: 7px;
	}
	.file-list li:first-child {
		color: var(--accent);
	}
	.split-pane pre {
		margin: 12px 0 0;
		font-family: var(--font-mono);
		font-size: 10px;
		line-height: 1.6;
		color: var(--ink-2);
		white-space: pre-wrap;
	}
	.split :global(.split-handle) {
		width: 9px;
		flex: none;
		display: grid;
		place-items: center;
		border-inline: 1px solid var(--rule);
		background: var(--paper);
		cursor: col-resize;
		color: var(--muted);
		font-size: 11px;
		transition: background 150ms var(--ease-out);
	}
	.split :global(.split-handle:hover),
	.split :global(.split-handle[data-dragging]) {
		background: var(--accent-soft);
		color: var(--accent);
	}
	.floating {
		position: absolute;
		z-index: 5;
		display: flex;
		align-items: stretch;
		border: 1px solid var(--ink);
		background: var(--ink);
		color: var(--paper);
		box-shadow: var(--shadow-pop);
	}
	.float-handle {
		width: 24px;
		display: grid;
		place-items: center;
		color: var(--paper);
		cursor: grab;
		touch-action: none;
		font-size: 11px;
		letter-spacing: -2px;
		border-right: 1px solid color-mix(in oklab, var(--paper) 25%, transparent);
	}
	.float-handle:active {
		cursor: grabbing;
	}
	.float-body {
		display: flex;
		align-items: baseline;
		gap: 6px;
		padding: 7px 10px;
	}
	.float-title {
		font-size: 7px;
		letter-spacing: 0.14em;
		opacity: 0.6;
	}
	.float-value {
		font-family: var(--font-display);
		font-size: 17px;
		line-height: 1;
	}
	.float-note {
		font-size: 8px;
		opacity: 0.6;
	}
	@media (max-width: 700px) {
		.floating {
			display: none;
		}
	}
</style>
