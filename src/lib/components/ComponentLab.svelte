<script lang="ts">
	import { Tabs, TabsIndicator, TabsList, TabsPanel, TabsTab } from '@ui-sdk/svelte/tabs';
	import SectionHeader from './SectionHeader.svelte';
	import CollectionsDemo from './demos/CollectionsDemo.svelte';
	import ControlsDemo from './demos/ControlsDemo.svelte';
	import InputsDemo from './demos/InputsDemo.svelte';
	import OverlaysDemo from './demos/OverlaysDemo.svelte';
</script>

<section id="lab" class="section lab">
	<div class="shell">
		<SectionHeader
			num="01"
			title="Component"
			accent="laboratory"
			intro="Twenty primitives, styled rather than wrapped. Every visible control works: open it, focus it, press it, resize it."
		/>

		<Tabs defaultValue="controls">
			<TabsList aria-label="Component categories">
				<TabsTab value="controls">Controls</TabsTab>
				<TabsTab value="overlays">Overlays</TabsTab>
				<TabsTab value="inputs">Inputs</TabsTab>
				<TabsTab value="collections">Collections</TabsTab>
				<TabsIndicator />
			</TabsList>
			<TabsPanel value="controls"><ControlsDemo /></TabsPanel>
			<TabsPanel value="overlays"><OverlaysDemo /></TabsPanel>
			<TabsPanel value="inputs"><InputsDemo /></TabsPanel>
			<TabsPanel value="collections"><CollectionsDemo /></TabsPanel>
		</Tabs>
	</div>
</section>

<style>
	.lab :global([data-slot='tabs-list']) {
		position: relative;
		display: flex;
		gap: 0;
		border-bottom: 1px solid var(--rule);
		margin-bottom: 28px;
		overflow-x: auto;
		scrollbar-width: none;
	}
	.lab :global([data-slot='tabs-tab']) {
		position: relative;
		padding: 12px 18px;
		font-family: var(--font-mono);
		font-size: 10px;
		letter-spacing: 0.12em;
		text-transform: uppercase;
		color: var(--muted);
		white-space: nowrap;
		transition: color 180ms var(--ease-out);
	}
	.lab :global([data-slot='tabs-tab']:hover) {
		color: var(--ink);
	}
	.lab :global([data-slot='tabs-tab'][data-selected]) {
		color: var(--ink);
	}
	.lab :global([data-slot='tabs-indicator']) {
		position: absolute;
		bottom: -1px;
		left: var(--active-tab-left);
		width: var(--active-tab-width);
		height: 1px;
		background: var(--accent);
		transition:
			left 260ms var(--ease-out),
			width 260ms var(--ease-out);
	}
	.lab :global([data-slot='tabs-indicator'][data-activation-direction='none']) {
		transition: none;
	}
	.lab :global([data-slot='tabs-indicator']:not([data-visible])) {
		opacity: 0;
	}
	.lab :global([data-slot='tabs-panel']) {
		animation: panel-in 500ms var(--ease-out);
	}
	@keyframes panel-in {
		from {
			opacity: 0;
			translate: 0 8px;
		}
		to {
			opacity: 1;
			translate: 0 0;
		}
	}
</style>
