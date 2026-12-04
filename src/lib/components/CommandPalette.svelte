<script lang="ts">
	import {
		Command,
		CommandEmpty,
		CommandGroup,
		CommandGroupLabel,
		CommandInput,
		CommandItem,
		CommandList,
		CommandSeparator
	} from '@ui-sdk/svelte/command';
	import { Dialog, DialogContent, DialogTitle } from '@ui-sdk/svelte/dialog';

	interface Props {
		open: boolean;
		sections: { id: string; label: string; num: string }[];
	}

	let { open = $bindable(false), sections }: Props = $props();

	function run(value: string) {
		open = false;
		requestAnimationFrame(() => {
			if (value === 'appearance:theme') {
				document.querySelector<HTMLButtonElement>('.theme-toggle')?.click();
				return;
			}
			const id = value.replace('go:', '');
			document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
		});
	}
</script>

<Dialog bind:open>
	<DialogContent class="palette">
		<DialogTitle class="sr-only">Command palette</DialogTitle>
		<Command onAction={run}>
			<CommandInput aria-label="Search commands" placeholder="Jump to a section, change the theme…" />
			<CommandEmpty>Nothing matches that.</CommandEmpty>
			<CommandList>
				<CommandGroup>
					<CommandGroupLabel>Index</CommandGroupLabel>
					{#each sections as section (section.id)}
						<CommandItem value={`go:${section.id}`}>
							<span class="cmd-num">{section.num}</span>
							<span>{section.label}</span>
							<span class="cmd-arrow" aria-hidden="true">↗</span>
						</CommandItem>
					{/each}
				</CommandGroup>
				<CommandSeparator />
				<CommandGroup>
					<CommandGroupLabel>Appearance</CommandGroupLabel>
					<CommandItem value="appearance:theme">
						<span class="cmd-num">◐</span>
						<span>Toggle light / dark</span>
					</CommandItem>
				</CommandGroup>
			</CommandList>
		</Command>
	</DialogContent>
</Dialog>

<style>
	:global(.palette) {
		width: min(92vw, 540px);
		margin: auto;
		padding: 0;
		border: 1px solid var(--rule-strong);
		border-radius: var(--radius-2);
		background: var(--surface);
		color: var(--ink);
		box-shadow: var(--shadow-pop);
		overflow: hidden;
	}
	:global(.palette::backdrop) {
		background: color-mix(in oklab, var(--ink) 30%, transparent);
		backdrop-filter: blur(3px);
	}
	:global(.palette [data-slot='command']) {
		display: grid;
		grid-template-rows: auto auto 1fr;
		max-height: min(70vh, 460px);
	}
	:global(.palette [data-slot='command-input']) {
		width: 100%;
		border: 0;
		border-bottom: 1px solid var(--rule);
		background: transparent;
		padding: 16px 18px;
		font-family: var(--font-sans);
		font-size: 15px;
		color: var(--ink);
		outline: none;
	}
	:global(.palette [data-slot='command-input']::placeholder) {
		color: var(--muted);
	}
	:global(.palette [data-slot='command-list']) {
		overflow: auto;
		padding: 8px;
	}
	:global(.palette [data-slot='command-empty']) {
		padding: 18px;
		color: var(--muted);
		font-size: 13px;
	}
	:global(.palette [data-slot='command-group-label']) {
		padding: 10px 10px 6px;
		font-family: var(--font-mono);
		font-size: 10px;
		letter-spacing: 0.12em;
		text-transform: uppercase;
		color: var(--muted);
	}
	:global(.palette [data-slot='command-item']) {
		display: flex;
		align-items: center;
		gap: 12px;
		padding: 10px 12px;
		border-radius: var(--radius-1);
		font-size: 14px;
		cursor: pointer;
		color: var(--ink-2);
	}
	:global(.palette [data-slot='command-item'][data-highlighted]) {
		background: var(--ink);
		color: var(--paper);
	}
	:global(.palette [data-slot='command-separator']) {
		height: 1px;
		background: var(--rule);
		margin: 6px 8px;
	}
	.cmd-num {
		font-family: var(--font-mono);
		font-size: 10px;
		color: var(--accent);
		width: 18px;
	}
	:global(.palette [data-slot='command-item'][data-highlighted]) .cmd-num {
		color: inherit;
	}
	.cmd-arrow {
		margin-left: auto;
		font-size: 11px;
		opacity: 0.5;
	}
</style>
