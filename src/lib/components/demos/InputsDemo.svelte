<script lang="ts">
	import {
		Calendar,
		CalendarDay,
		CalendarGrid,
		CalendarHeading,
		CalendarNext,
		CalendarPrevious,
		CalendarWeekday,
		CalendarWeekdays,
		CalendarWeeks
	} from '@ui-sdk/svelte/calendar';
	import {
		Command,
		CommandEmpty,
		CommandGroup,
		CommandGroupLabel,
		CommandInput,
		CommandItem,
		CommandList
	} from '@ui-sdk/svelte/command';
	import { Input } from '@ui-sdk/svelte/input';
	import {
		Select,
		SelectContent,
		SelectItem,
		SelectItemIndicator,
		SelectLabel,
		SelectTrigger,
		SelectValue
	} from '@ui-sdk/svelte/select';

	const fonts = [
		{ value: 'iowan', label: 'Iowan Old Style' },
		{ value: 'helvetica', label: 'Helvetica Neue' },
		{ value: 'mono', label: 'SF Mono' },
		{ value: 'georgia', label: 'Georgia' }
	];

	const topics = [
		{ value: 'type', label: 'Typography' },
		{ value: 'space', label: 'Spacing' },
		{ value: 'colour', label: 'Colour' },
		{ value: 'motion', label: 'Motion' },
		{ value: 'grids', label: 'Grids' }
	];

	let commandLast = $state('');
</script>

<div class="demo-grid">
	<article class="demo">
		<div class="demo-meta"><h3 class="demo-title">Select</h3><span class="demo-note">ui-sdk / select</span></div>
		<div class="demo-stage">
			<Select>
				<SelectLabel>Typeface</SelectLabel>
				<SelectTrigger>
					<SelectValue placeholder="Choose a face" />
				</SelectTrigger>
				<SelectContent>
					{#each fonts as font (font.value)}
						<SelectItem value={font.value}>
							{font.label}
							<SelectItemIndicator>✓</SelectItemIndicator>
						</SelectItem>
					{/each}
				</SelectContent>
			</Select>
		</div>
		<p class="demo-caption">A listbox in a popup, with typeahead and full keyboard support.</p>
	</article>

	<article class="demo">
		<div class="demo-meta"><h3 class="demo-title">Multi-select</h3><span class="demo-note">ui-sdk / select multiple</span></div>
		<div class="demo-stage">
			<Select multiple defaultValue={['type', 'motion']} placeholder="Topics">
				<SelectLabel>Topics</SelectLabel>
				<SelectTrigger>
					<SelectValue />
				</SelectTrigger>
				<SelectContent>
					{#each topics as topic (topic.value)}
						<SelectItem value={topic.value}>
							{topic.label}
							<SelectItemIndicator>✓</SelectItemIndicator>
						</SelectItem>
					{/each}
				</SelectContent>
			</Select>
		</div>
		<p class="demo-caption">The list stays open while several options toggle on and off.</p>
	</article>

	<article class="demo">
		<div class="demo-meta"><h3 class="demo-title">Input</h3><span class="demo-note">ui-sdk / input</span></div>
		<div class="demo-stage demo-stage--stack">
			<div class="demo-field">
				<label class="demo-label" for="forma-name">Project name</label>
				<Input id="forma-name" class="demo-input" placeholder="Untitled study" />
			</div>
			<div class="demo-field">
				<label class="demo-label" for="forma-email">Email</label>
				<Input id="forma-email" type="email" class="demo-input" placeholder="you@studio.com" />
			</div>
		</div>
		<p class="demo-caption">Native inputs, so validation and autofill stay intact.</p>
	</article>

	<article class="demo">
		<div class="demo-meta"><h3 class="demo-title">Calendar</h3><span class="demo-note">ui-sdk / calendar</span></div>
		<div class="demo-stage demo-stage--stack">
			<Calendar defaultValue="2026-12-04">
				<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
					<CalendarPrevious aria-label="Previous month">←</CalendarPrevious>
					<CalendarHeading />
					<CalendarNext aria-label="Next month">→</CalendarNext>
				</div>
				<CalendarGrid>
					<CalendarWeekdays>
						{#snippet children(index)}
							<CalendarWeekday {index} />
						{/snippet}
					</CalendarWeekdays>
					<CalendarWeeks>
						{#snippet children(cell)}
							<CalendarDay value={cell.date} />
						{/snippet}
					</CalendarWeeks>
				</CalendarGrid>
			</Calendar>
		</div>
		<p class="demo-caption">A real date grid: arrows move by day, Page keys by month.</p>
	</article>

	<article class="demo demo--wide">
		<div class="demo-meta"><h3 class="demo-title">Command</h3><span class="demo-note">ui-sdk / command</span></div>
		<Command onAction={(value) => (commandLast = String(value))}>
			<CommandInput aria-label="Search the index" placeholder="Search sections, tokens, notes…" />
			<CommandEmpty>No match in the index.</CommandEmpty>
			<CommandList>
				<CommandGroup>
					<CommandGroupLabel>Index</CommandGroupLabel>
					<CommandItem value="typography">Typography scale</CommandItem>
					<CommandItem value="colour">Colour pairs</CommandItem>
					<CommandItem value="spacing">Spacing system</CommandItem>
					<CommandItem value="motion">Motion curves</CommandItem>
				</CommandGroup>
			</CommandList>
		</Command>
		<p class="demo-caption">Filter-as-you-type with ranking. Last command: <span class="accent">{commandLast || 'none'}</span>.</p>
	</article>
</div>
