<script lang="ts">
	import {
		Dialog,
		DialogClose,
		DialogContent,
		DialogDescription,
		DialogTitle,
		DialogTrigger
	} from '@ui-sdk/svelte/dialog';
	import {
		Menu,
		MenuContent,
		MenuContextTrigger,
		MenuItem,
		MenuSeparator,
		MenuTrigger
	} from '@ui-sdk/svelte/menu';
	import {
		Popover,
		PopoverClose,
		PopoverContent,
		PopoverDescription,
		PopoverTitle,
		PopoverTrigger
	} from '@ui-sdk/svelte/popover';
	import { Tooltip, TooltipContent, TooltipTrigger } from '@ui-sdk/svelte/tooltip';

	let last = $state('nothing yet');
	let menuOpen = $state(false);
</script>

<div class="demo-grid">
	<article class="demo">
		<div class="demo-meta"><h3 class="demo-title">Tooltip</h3><span class="demo-note">ui-sdk / tooltip</span></div>
		<div class="demo-stage">
			<Tooltip>
				<TooltipTrigger>Hover or focus</TooltipTrigger>
				<TooltipContent side="top">A hint, kept short and plain.</TooltipContent>
			</Tooltip>
		</div>
		<p class="demo-caption">Shown on hover and on keyboard focus, hidden from the tab order.</p>
	</article>

	<article class="demo">
		<div class="demo-meta"><h3 class="demo-title">Popover</h3><span class="demo-note">ui-sdk / popover</span></div>
		<div class="demo-stage">
			<Popover>
				<PopoverTrigger>Inspect</PopoverTrigger>
				<PopoverContent side="bottom" align="start" sideOffset={8}>
					<PopoverTitle>Form study 04</PopoverTitle>
					<PopoverDescription>
						A circle, a square and a triangle, drawn on a 20px grid. The square rotates twelve
						degrees off axis.
					</PopoverDescription>
					<PopoverClose>Done</PopoverClose>
				</PopoverContent>
			</Popover>
		</div>
		<p class="demo-caption">A non-modal surface: focus enters, Escape and outside presses dismiss.</p>
	</article>

	<article class="demo">
		<div class="demo-meta"><h3 class="demo-title">Dialog</h3><span class="demo-note">ui-sdk / dialog</span></div>
		<div class="demo-stage">
			<Dialog>
				<DialogTrigger>Open dialog</DialogTrigger>
				<DialogContent>
					<DialogTitle>Delete this study?</DialogTitle>
					<DialogDescription>
						The drawing and its notes will be removed. This cannot be undone.
					</DialogDescription>
					<div style="display:flex; gap:8px; margin-top:20px;">
						<DialogClose class="dbtn dbtn--solid">Delete</DialogClose>
						<DialogClose class="dbtn">Keep it</DialogClose>
					</div>
				</DialogContent>
			</Dialog>
		</div>
		<p class="demo-caption">Modal, focus-trapped, and returned to the trigger on close.</p>
	</article>

	<article class="demo">
		<div class="demo-meta"><h3 class="demo-title">Menu</h3><span class="demo-note">ui-sdk / menu</span></div>
		<div class="demo-stage">
			<Menu onAction={(value) => (last = String(value))} bind:open={menuOpen}>
				<MenuTrigger>Actions</MenuTrigger>
				<MenuContent>
					<MenuItem value="rename">Rename <span class="mono" style="margin-left:auto;opacity:.5">⌘R</span></MenuItem>
					<MenuItem value="duplicate">Duplicate</MenuItem>
					<MenuItem value="export">Export as SVG</MenuItem>
					<MenuSeparator />
					<MenuItem value="archive">Archive</MenuItem>
					<MenuItem value="delete" disabled>Delete</MenuItem>
				</MenuContent>
			</Menu>
		</div>
		<p class="demo-caption">Last action: <span class="accent">{last}</span>. Arrow keys, typeahead and Home/End work.</p>
	</article>

	<article class="demo demo--wide">
		<div class="demo-meta"><h3 class="demo-title">Context menu</h3><span class="demo-note">ui-sdk / menu-context-trigger</span></div>
		<Menu onAction={(value) => (last = String(value))}>
			<MenuContextTrigger class="demo-context" tabindex={0}>
				Right-click, long-press, or focus and press Shift + F10
			</MenuContextTrigger>
			<MenuContent>
				<MenuItem value="back">Back</MenuItem>
				<MenuItem value="forward" disabled>Forward</MenuItem>
				<MenuItem value="reload">Reload</MenuItem>
				<MenuSeparator />
				<MenuItem value="save">Save page as…</MenuItem>
				<MenuItem value="print">Print…</MenuItem>
			</MenuContent>
		</Menu>
		<p class="demo-caption">The same menu primitive, opened by pointer position or keyboard.</p>
	</article>
</div>
