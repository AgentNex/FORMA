<script lang="ts">
	import { Checkbox, CheckboxIndicator } from '@ui-sdk/svelte/checkbox';
	import { Progress, ProgressIndicator, ProgressLabel, ProgressTrack, ProgressValue } from '@ui-sdk/svelte/progress';
	import { Radio, RadioGroup, RadioIndicator } from '@ui-sdk/svelte/radio';
	import {
		SegmentedControl,
		SegmentedControlIndicator,
		SegmentedControlItem
	} from '@ui-sdk/svelte/segmented-control';
	import {
		Slider,
		SliderControl,
		SliderIndicator,
		SliderThumb,
		SliderTrack,
		SliderValue
	} from '@ui-sdk/svelte/slider';
	import { Switch, SwitchThumb } from '@ui-sdk/svelte/switch';
	import { Toggle } from '@ui-sdk/svelte/toggle';

	let bold = $state(true);
	let notifications = $state(true);
	let terms = $state(false);
	let density = $state('comfortable');
	let level = $state(62);
	let saving = $state(false);

	function save() {
		saving = true;
		setTimeout(() => (saving = false), 1500);
	}
</script>

<div class="demo-grid">
	<article class="demo">
		<div class="demo-meta"><h3 class="demo-title">Buttons</h3><span class="demo-note">native</span></div>
		<div class="demo-stage">
			<button class="dbtn dbtn--solid">Primary</button>
			<button class="dbtn">Outline</button>
			<button class="dbtn dbtn--accent">Signal</button>
			<button class="dbtn dbtn--ghost">Ghost</button>
			<button class="dbtn" disabled>Disabled</button>
			<button class="dbtn dbtn--solid" class:dbtn--loading={saving} onclick={save}>
				{saving ? 'Saving' : 'Save'}
			</button>
		</div>
		<p class="demo-caption">Six states: solid, outline, signal, ghost, disabled, loading.</p>
	</article>

	<article class="demo">
		<div class="demo-meta"><h3 class="demo-title">Toggle</h3><span class="demo-note">ui-sdk / toggle</span></div>
		<div class="demo-stage">
			<Toggle bind:pressed={bold}>Bold</Toggle>
			<Toggle>Italic</Toggle>
			<Toggle disabled>Strike</Toggle>
		</div>
		<p class="demo-caption">Pressed is exposed as <code>data-pressed</code>; the state is bound, not guessed.</p>
	</article>

	<article class="demo">
		<div class="demo-meta"><h3 class="demo-title">Switch</h3><span class="demo-note">ui-sdk / switch</span></div>
		<div class="demo-stage demo-stage--stack">
			<label class="demo-switch">
				<Switch bind:checked={notifications}><SwitchThumb /></Switch>
				Weekly digest
			</label>
			<label class="demo-switch">
				<Switch><SwitchThumb /></Switch>
				Reduced motion
			</label>
		</div>
		<p class="demo-caption">The thumb is a part, so it can slide with any transition you like.</p>
	</article>

	<article class="demo">
		<div class="demo-meta"><h3 class="demo-title">Checkbox &amp; radio</h3><span class="demo-note">ui-sdk</span></div>
		<div class="demo-stage demo-stage--stack">
			<label class="demo-check">
				<Checkbox bind:checked={terms}><CheckboxIndicator>✓</CheckboxIndicator></Checkbox>
				Accept the terms
			</label>
			<RadioGroup defaultValue="editor" aria-label="Role" class="demo-radio-group">
				<label class="demo-radio"><Radio value="viewer"><RadioIndicator /></Radio>Viewer</label>
				<label class="demo-radio"><Radio value="editor"><RadioIndicator /></Radio>Editor</label>
				<label class="demo-radio"><Radio value="owner"><RadioIndicator /></Radio>Owner</label>
			</RadioGroup>
		</div>
	</article>

	<article class="demo">
		<div class="demo-meta"><h3 class="demo-title">Segmented control</h3><span class="demo-note">ui-sdk / segmented-control</span></div>
		<div class="demo-stage">
			<SegmentedControl aria-label="Density" bind:value={density}>
				<SegmentedControlIndicator />
				<SegmentedControlItem value="compact">Compact</SegmentedControlItem>
				<SegmentedControlItem value="comfortable">Comfort</SegmentedControlItem>
				<SegmentedControlItem value="roomy">Roomy</SegmentedControlItem>
			</SegmentedControl>
		</div>
		<p class="demo-caption">Indicator position is measured, not hard-coded. Selected: <span class="accent">{density}</span>.</p>
	</article>

	<article class="demo">
		<div class="demo-meta"><h3 class="demo-title">Slider → progress</h3><span class="demo-note">composed</span></div>
		<div class="demo-stage demo-stage--stack">
			<Slider bind:value={level}>
				<SliderValue />
				<SliderControl>
					<SliderTrack>
						<SliderIndicator />
						<SliderThumb aria-label="Level" />
					</SliderTrack>
				</SliderControl>
			</Slider>
			<Progress value={level}>
				<ProgressLabel>Output</ProgressLabel>
				<ProgressValue />
				<ProgressTrack><ProgressIndicator /></ProgressTrack>
			</Progress>
		</div>
		<p class="demo-caption">One bound value drives two primitives.</p>
	</article>
</div>
