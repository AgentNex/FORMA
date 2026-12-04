<script lang="ts">
	import SectionHeader from './SectionHeader.svelte';

	type Kind = 'circle' | 'square' | 'card' | 'text' | 'bar' | 'dot';
	interface Obj {
		id: string;
		kind: Kind;
		x: number;
		y: number;
		w: number;
		h: number;
		label: string;
		note?: string;
		tone: 'ink' | 'signal' | 'paper';
	}

	let objects = $state<Obj[]>([
		{ id: 'circle', kind: 'circle', x: 300, y: 150, w: 230, h: 230, label: 'Circle', note: 'r 115', tone: 'signal' },
		{ id: 'square', kind: 'square', x: 520, y: 210, w: 170, h: 170, label: 'Square', note: '170²', tone: 'ink' },
		{ id: 'card', kind: 'card', x: 700, y: 110, w: 250, h: 160, label: 'Study card', note: 'FORM / 04', tone: 'paper' },
		{ id: 'text', kind: 'text', x: 170, y: 430, w: 330, h: 130, label: 'A shape is a decision held still.', tone: 'ink' },
		{ id: 'bar', kind: 'bar', x: 430, y: 520, w: 280, h: 22, label: 'Measure', note: '280 × 22', tone: 'ink' },
		{ id: 'dot', kind: 'dot', x: 690, y: 470, w: 54, h: 54, label: 'Point', tone: 'signal' }
	]);

	let selectedId = $state<string | null>('circle');
	let zoom = $state(0.82);
	let pan = $state({ x: 24, y: 16 });
	let viewport = $state<HTMLDivElement>();

	let moveDrag: { id: string; px: number; py: number; x: number; y: number } | null = null;
	let resizeDrag: { id: string; px: number; py: number; w: number; h: number } | null = null;
	let panDrag: { px: number; py: number; x: number; y: number } | null = null;

	const selected = $derived(objects.find((o) => o.id === selectedId) ?? null);

	function clamp(value: number, min: number, max: number) {
		return Math.min(Math.max(value, min), max);
	}

	function update(id: string, patch: Partial<Obj>) {
		objects = objects.map((o) => (o.id === id ? { ...o, ...patch } : o));
	}

	function onResizeDown(event: PointerEvent, obj: Obj) {
		event.stopPropagation();
		(event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
		resizeDrag = { id: obj.id, px: event.clientX, py: event.clientY, w: obj.w, h: obj.h };
	}

	function onResizeMove(event: PointerEvent) {
		if (!resizeDrag) return;
		update(resizeDrag.id, {
			w: Math.max(48, resizeDrag.w + (event.clientX - resizeDrag.px) / zoom),
			h: Math.max(32, resizeDrag.h + (event.clientY - resizeDrag.py) / zoom)
		});
	}

	function onResizeUp(event: PointerEvent) {
		resizeDrag = null;
		const el = event.currentTarget as HTMLElement;
		if (el.hasPointerCapture(event.pointerId)) el.releasePointerCapture(event.pointerId);
	}

	function onViewportDown(event: PointerEvent) {
		if (event.button !== 0) return;
		(event.currentTarget as HTMLDivElement).setPointerCapture(event.pointerId);
		const hit = (event.target as HTMLElement).closest<HTMLElement>('[data-object]');
		if (hit?.dataset.id) {
			const obj = objects.find((o) => o.id === hit.dataset.id);
			if (!obj) return;
			selectedId = obj.id;
			moveDrag = { id: obj.id, px: event.clientX, py: event.clientY, x: obj.x, y: obj.y };
			return;
		}
		selectedId = null;
		panDrag = { px: event.clientX, py: event.clientY, x: pan.x, y: pan.y };
	}

	function onViewportMove(event: PointerEvent) {
		if (moveDrag) {
			update(moveDrag.id, {
				x: moveDrag.x + (event.clientX - moveDrag.px) / zoom,
				y: moveDrag.y + (event.clientY - moveDrag.py) / zoom
			});
			return;
		}
		if (!panDrag) return;
		pan = { x: panDrag.x + event.clientX - panDrag.px, y: panDrag.y + event.clientY - panDrag.py };
	}

	function onViewportUp(event: PointerEvent) {
		moveDrag = null;
		panDrag = null;
		const el = event.currentTarget as HTMLDivElement;
		if (el.hasPointerCapture(event.pointerId)) el.releasePointerCapture(event.pointerId);
	}

	function onWheel(event: WheelEvent) {
		event.preventDefault();
		if (!viewport) return;
		const rect = viewport.getBoundingClientRect();
		const px = event.clientX - rect.left;
		const py = event.clientY - rect.top;
		const next = clamp(zoom * (event.deltaY < 0 ? 1.12 : 0.89), 0.35, 2.2);
		pan = {
			x: px - ((px - pan.x) * next) / zoom,
			y: py - ((py - pan.y) * next) / zoom
		};
		zoom = next;
	}

	function zoomBy(factor: number) {
		if (!viewport) return;
		const rect = viewport.getBoundingClientRect();
		const px = rect.width / 2;
		const py = rect.height / 2;
		const next = clamp(zoom * factor, 0.35, 2.2);
		pan = {
			x: px - ((px - pan.x) * next) / zoom,
			y: py - ((py - pan.y) * next) / zoom
		};
		zoom = next;
	}

	function resetView() {
		zoom = 0.82;
		pan = { x: 24, y: 16 };
	}

	function toFront(id: string) {
		const obj = objects.find((o) => o.id === id);
		if (!obj) return;
		objects = [...objects.filter((o) => o.id !== id), obj];
	}
	function toBack(id: string) {
		const obj = objects.find((o) => o.id === id);
		if (!obj) return;
		objects = [obj, ...objects.filter((o) => o.id !== id)];
	}
	function duplicate(id: string) {
		const obj = objects.find((o) => o.id === id);
		if (!obj) return;
		const copy = { ...obj, id: `${obj.id}-${Date.now()}`, x: obj.x + 24, y: obj.y + 24 };
		objects = [...objects, copy];
		selectedId = copy.id;
	}
	function remove(id: string) {
		objects = objects.filter((o) => o.id !== id);
		selectedId = null;
	}

	function onKeydown(event: KeyboardEvent) {
		if (!selected) return;
		const step = event.shiftKey ? 16 : 4;
		const moves: Record<string, [number, number]> = {
			ArrowUp: [0, -step],
			ArrowDown: [0, step],
			ArrowLeft: [-step, 0],
			ArrowRight: [step, 0]
		};
		const move = moves[event.key];
		if (move) {
			event.preventDefault();
			update(selected.id, { x: selected.x + move[0], y: selected.y + move[1] });
		}
		if (event.key === 'Delete' || event.key === 'Backspace') {
			event.preventDefault();
			remove(selected.id);
		}
		if (event.key === 'Escape') selectedId = null;
	}

	const viewportEvents = {
		onpointerdown: onViewportDown,
		onpointermove: onViewportMove,
		onpointerup: onViewportUp,
		onpointercancel: onViewportUp,
		onwheel: onWheel,
		onkeydown: onKeydown
	};
</script>

<section id="spatial" class="section">
	<div class="shell">
		<SectionHeader
			num="03"
			title="Spatial"
			accent="playground"
			intro="An infinite-feeling board in the browser. Drag objects, pull a corner, wheel to zoom, drag the field to pan, then reorder the stack."
		/>

		<div class="spatial">
			<div class="spatial-bar">
				<span class="mono spatial-label">Artboard / 03</span>
				<div class="spatial-tools">
					<button class="tool" onclick={() => zoomBy(0.9)} aria-label="Zoom out">−</button>
					<span class="zoom-readout mono">{Math.round(zoom * 100)}%</span>
					<button class="tool" onclick={() => zoomBy(1.1)} aria-label="Zoom in">+</button>
					<button class="tool tool--wide" onclick={resetView}>Reset</button>
				</div>
			</div>

			<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
			<div
				class="viewport"
				bind:this={viewport}
				{...viewportEvents}
				role="application"
				aria-label="Spatial artboard. Drag objects to move, use the corner handle to resize, arrow keys to nudge."
				tabindex="0"
			>
				<div
					class="world"
					style:transform={`translate(${pan.x}px, ${pan.y}px) scale(${zoom})`}
				>
					<div class="world-grid"></div>
					{#each objects as obj (obj.id)}
						<div
							class="object object--{obj.kind} tone--{obj.tone}"
							class:selected={selectedId === obj.id}
							data-object
							data-id={obj.id}
							role="group"
							aria-label={obj.label}
							style:left={`${obj.x}px`}
							style:top={`${obj.y}px`}
							style:width={`${obj.w}px`}
							style:height={`${obj.h}px`}
						>
							{#if obj.kind === 'card'}
								<div class="card-body">
									<span class="card-kicker mono">STUDY</span>
									<span class="card-title serif">{obj.note}</span>
									<span class="card-line"></span>
									<span class="card-note mono">circle · square · triangle</span>
								</div>
							{:else if obj.kind === 'text'}
								<p class="object-text serif">{obj.label}</p>
							{:else if obj.kind === 'bar'}
								<span class="bar-label mono">{obj.note}</span>
							{:else if obj.kind === 'dot'}
								<span class="dot-core"></span>
							{:else}
								<span class="object-tag mono">{obj.note}</span>
							{/if}

							{#if selectedId === obj.id}
								<button
									class="resize"
									aria-label={`Resize ${obj.label}`}
									onpointerdown={(event) => onResizeDown(event, obj)}
									onpointermove={onResizeMove}
									onpointerup={onResizeUp}
									onpointercancel={onResizeUp}
								></button>
							{/if}
						</div>
					{/each}
				</div>

				{#if selected}
					<div class="context-bar">
						<span class="context-name mono">{selected.label}</span>
						<span class="context-size mono">{Math.round(selected.w)} × {Math.round(selected.h)}</span>
						<div class="context-actions">
							<button class="tool" onclick={() => toBack(selected.id)} title="Send to back">↓</button>
							<button class="tool" onclick={() => toFront(selected.id)} title="Bring to front">↑</button>
							<button class="tool" onclick={() => duplicate(selected.id)} title="Duplicate">⧉</button>
							<button class="tool tool--danger" onclick={() => remove(selected.id)} title="Delete">×</button>
						</div>
					</div>
				{:else}
					<div class="context-bar context-bar--idle">
						<span class="mono">Click an object · drag empty space to pan · wheel to zoom</span>
					</div>
				{/if}

				<div class="axis mono" aria-hidden="true">
					<span>x {Math.round(pan.x)}</span>
					<span>y {Math.round(pan.y)}</span>
					<span>z {zoom.toFixed(2)}</span>
				</div>
			</div>

			<div class="spatial-foot">
				<div class="layer-strip" aria-label="Object stack, back to front">
					{#each objects as obj (obj.id)}
						<button
							class="strip-item"
							class:active={selectedId === obj.id}
							onclick={() => (selectedId = obj.id)}
						>
							<span class="strip-swatch tone--{obj.tone}"></span>
							<span>{obj.label}</span>
						</button>
					{/each}
				</div>
				<p class="mono spatial-hint">Back → front · click to select</p>
			</div>
		</div>
	</div>
</section>

<style>
	.spatial {
		border: 1px solid var(--rule);
		background: var(--paper-2);
	}
	.spatial-bar {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 10px 14px;
		border-bottom: 1px solid var(--rule);
		background: var(--paper);
	}
	.spatial-label {
		font-size: 9px;
		letter-spacing: 0.14em;
		text-transform: uppercase;
		color: var(--muted);
	}
	.spatial-tools {
		display: flex;
		align-items: center;
		gap: 6px;
	}
	.tool {
		height: 24px;
		min-width: 24px;
		padding-inline: 6px;
		border: 1px solid var(--rule-strong);
		border-radius: var(--radius-1);
		font-family: var(--font-mono);
		font-size: 10px;
		color: var(--ink-2);
		transition: all 140ms var(--ease-out);
	}
	.tool:hover {
		background: var(--ink);
		color: var(--paper);
		border-color: var(--ink);
	}
	.tool--wide {
		padding-inline: 9px;
		text-transform: uppercase;
		letter-spacing: 0.06em;
	}
	.tool--danger:hover {
		background: var(--accent);
		border-color: var(--accent);
		color: var(--on-accent);
	}
	.zoom-readout {
		font-size: 10px;
		color: var(--muted);
		min-width: 38px;
		text-align: center;
		font-variant-numeric: tabular-nums;
	}
	.viewport {
		position: relative;
		height: clamp(380px, 58vw, 560px);
		overflow: hidden;
		cursor: grab;
		background: var(--surface);
		touch-action: none;
		outline: none;
		user-select: none;
	}
	.viewport:active {
		cursor: grabbing;
	}
	.viewport:focus-visible {
		box-shadow: inset 0 0 0 2px var(--accent);
	}
	.world {
		position: absolute;
		inset: 0;
		transform-origin: 0 0;
		width: 1200px;
		height: 800px;
	}
	.world-grid {
		position: absolute;
		inset: 0;
		background-image:
			linear-gradient(var(--rule) 1px, transparent 1px),
			linear-gradient(90deg, var(--rule) 1px, transparent 1px);
		background-size: 40px 40px;
		opacity: 0.55;
	}
	.object {
		position: absolute;
		touch-action: none;
		cursor: move;
	}
	.object.selected {
		outline: 1px solid var(--accent);
		outline-offset: 5px;
	}
	.object--circle {
		border-radius: 50%;
		border: 1.5px solid currentColor;
		display: grid;
		place-items: center;
	}
	.object--square {
		border: 1.5px solid currentColor;
		display: grid;
		place-items: center;
		rotate: -6deg;
	}
	.object--card {
		border: 1px solid var(--rule-strong);
		background: var(--paper);
		box-shadow: var(--shadow-2);
	}
	.object--text {
		display: flex;
		align-items: flex-end;
	}
	.object--bar {
		background: currentColor;
		display: flex;
		align-items: center;
	}
	.object--dot {
		border-radius: 50%;
		background: currentColor;
		display: grid;
		place-items: center;
	}
	.tone--ink {
		color: var(--ink);
	}
	.tone--signal {
		color: var(--accent);
	}
	.tone--paper {
		color: var(--paper);
	}
	.object-tag {
		font-size: 10px;
		letter-spacing: 0.1em;
		text-transform: uppercase;
		opacity: 0.7;
	}
	.object-text {
		font-size: 34px;
		line-height: 1.05;
		letter-spacing: -0.03em;
		color: var(--ink);
	}
	.bar-label {
		font-size: 8px;
		letter-spacing: 0.12em;
		color: var(--paper);
		padding-left: 8px;
	}
	.dot-core {
		width: 12px;
		height: 12px;
		border-radius: 50%;
		background: var(--paper);
	}
	.card-body {
		display: flex;
		flex-direction: column;
		gap: 8px;
		padding: 18px;
		height: 100%;
	}
	.card-kicker {
		font-size: 8px;
		letter-spacing: 0.16em;
		color: var(--accent);
	}
	.card-title {
		font-size: 28px;
		line-height: 1;
		color: var(--ink);
	}
	.card-line {
		flex: 1;
		border-bottom: 1px solid var(--rule);
	}
	.card-note {
		font-size: 8px;
		letter-spacing: 0.06em;
		color: var(--muted);
	}
	.resize {
		position: absolute;
		right: -8px;
		bottom: -8px;
		width: 12px;
		height: 12px;
		border: 1.5px solid var(--accent);
		background: var(--paper);
		cursor: nwse-resize;
		touch-action: none;
	}
	.context-bar {
		position: absolute;
		top: 10px;
		right: 10px;
		left: 10px;
		display: flex;
		align-items: center;
		gap: 10px;
		padding: 6px 8px 6px 10px;
		border: 1px solid var(--rule);
		background: color-mix(in oklab, var(--paper) 94%, transparent);
		pointer-events: none;
	}
	.context-bar--idle {
		color: var(--muted);
		font-size: 9px;
		letter-spacing: 0.04em;
	}
	.context-bar > * {
		pointer-events: auto;
	}
	.context-name {
		font-size: 9px;
		letter-spacing: 0.1em;
		text-transform: uppercase;
	}
	.context-size {
		font-size: 9px;
		color: var(--accent);
	}
	.context-actions {
		margin-left: auto;
		display: flex;
		gap: 4px;
	}
	.axis {
		position: absolute;
		left: 10px;
		bottom: 10px;
		display: flex;
		gap: 10px;
		font-size: 8px;
		letter-spacing: 0.06em;
		color: var(--muted);
		pointer-events: none;
	}
	.spatial-foot {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 14px;
		padding: 10px 14px;
		border-top: 1px solid var(--rule);
		background: var(--paper);
		flex-wrap: wrap;
	}
	.layer-strip {
		display: flex;
		gap: 4px;
		flex-wrap: wrap;
	}
	.strip-item {
		display: inline-flex;
		align-items: center;
		gap: 6px;
		height: 24px;
		padding-inline: 8px;
		border: 1px solid var(--rule);
		border-radius: var(--radius-round);
		font-size: 10px;
		color: var(--muted);
		transition: all 140ms var(--ease-out);
	}
	.strip-item:hover {
		color: var(--ink);
		border-color: var(--rule-strong);
	}
	.strip-item.active {
		background: var(--ink);
		color: var(--paper);
		border-color: var(--ink);
	}
	.strip-swatch {
		width: 6px;
		height: 6px;
		border-radius: 50%;
		background: currentColor;
	}
	.spatial-hint {
		font-size: 8px;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--muted);
	}
</style>
