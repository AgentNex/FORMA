<script lang="ts">
	import {
		Accordion,
		AccordionHeader,
		AccordionItem,
		AccordionPanel,
		AccordionTrigger
	} from '@ui-sdk/svelte/accordion';
	import { Listbox, ListboxItem, ListboxItemIndicator } from '@ui-sdk/svelte/listbox';
	import { Tabs, TabsList, TabsPanel, TabsTab } from '@ui-sdk/svelte/tabs';
	import {
		Timeline,
		TimelineConnector,
		TimelineDescription,
		TimelineItem,
		TimelineMarker,
		TimelineTime,
		TimelineTitle
	} from '@ui-sdk/svelte/timeline';
	import {
		Tree,
		TreeGroup,
		TreeItem,
		TreeItemIndicator,
		TreeItemLabel
	} from '@ui-sdk/svelte/tree';
</script>

<div class="demo-grid">
	<article class="demo">
		<div class="demo-meta"><h3 class="demo-title">Accordion</h3><span class="demo-note">ui-sdk / accordion</span></div>
		<Accordion defaultValue={['type']}>
			<AccordionItem value="type">
				<AccordionHeader>
					<AccordionTrigger>Typography</AccordionTrigger>
				</AccordionHeader>
				<AccordionPanel>
					A display serif for voice, a neutral sans for reading, and a mono for measurements.
				</AccordionPanel>
			</AccordionItem>
			<AccordionItem value="space">
				<AccordionHeader>
					<AccordionTrigger>Spacing</AccordionTrigger>
				</AccordionHeader>
				<AccordionPanel>An eight-point rhythm, with a four-point hairline for detail.</AccordionPanel>
			</AccordionItem>
			<AccordionItem value="colour">
				<AccordionHeader>
					<AccordionTrigger>Colour</AccordionTrigger>
				</AccordionHeader>
				<AccordionPanel>Warm paper, near-black ink, and one signal vermilion.</AccordionPanel>
			</AccordionItem>
		</Accordion>
		<p class="demo-caption">Headers are real headings; the value is always an array.</p>
	</article>

	<article class="demo">
		<div class="demo-meta"><h3 class="demo-title">Tabs</h3><span class="demo-note">ui-sdk / tabs</span></div>
		<Tabs defaultValue="one">
			<TabsList aria-label="Notes">
				<TabsTab value="one">One</TabsTab>
				<TabsTab value="two">Two</TabsTab>
				<TabsTab value="three">Three</TabsTab>
			</TabsList>
			<TabsPanel value="one">Arrow keys move and select. Tab enters once and leaves once.</TabsPanel>
			<TabsPanel value="two">Panels unmount by default, or stay with keepMounted.</TabsPanel>
			<TabsPanel value="three">The same primitive powers the laboratory above.</TabsPanel>
		</Tabs>
		<p class="demo-caption">One tab stop for the whole list.</p>
	</article>

	<article class="demo">
		<div class="demo-meta"><h3 class="demo-title">Multi-select listbox</h3><span class="demo-note">ui-sdk / listbox multiple</span></div>
		<Listbox aria-label="Materials" multiple defaultValue={['ink', 'paper']}>
			<ListboxItem value="ink">Ink <ListboxItemIndicator>✓</ListboxItemIndicator></ListboxItem>
			<ListboxItem value="paper">Paper <ListboxItemIndicator>✓</ListboxItemIndicator></ListboxItem>
			<ListboxItem value="signal">Signal <ListboxItemIndicator>✓</ListboxItemIndicator></ListboxItem>
			<ListboxItem value="grid">Grid <ListboxItemIndicator>✓</ListboxItemIndicator></ListboxItem>
			<ListboxItem value="grain">Grain <ListboxItemIndicator>✓</ListboxItemIndicator></ListboxItem>
		</Listbox>
		<p class="demo-caption">Shift ranges and Ctrl/⌘A come for free.</p>
	</article>

	<article class="demo">
		<div class="demo-meta"><h3 class="demo-title">Tree</h3><span class="demo-note">ui-sdk / tree</span></div>
		<Tree aria-label="FORMA files" defaultValue="src">
			<TreeItem value="src" branch>
				<TreeItemLabel>
					<TreeItemIndicator>›</TreeItemIndicator>
					src
				</TreeItemLabel>
				<TreeGroup>
					<TreeItem value="src/lib" branch>
						<TreeItemLabel>
							<TreeItemIndicator>›</TreeItemIndicator>
							lib
						</TreeItemLabel>
						<TreeGroup>
							<TreeItem value="src/lib/components">
								<TreeItemLabel>components</TreeItemLabel>
							</TreeItem>
							<TreeItem value="src/lib/content.ts">
								<TreeItemLabel>content.ts</TreeItemLabel>
							</TreeItem>
						</TreeGroup>
					</TreeItem>
					<TreeItem value="src/routes">
						<TreeItemLabel>routes</TreeItemLabel>
					</TreeItem>
				</TreeGroup>
			</TreeItem>
			<TreeItem value="package.json">
				<TreeItemLabel>package.json</TreeItemLabel>
			</TreeItem>
		</Tree>
		<p class="demo-caption">Arrows walk the hierarchy; Left and Right collapse and expand.</p>
	</article>

	<article class="demo demo--wide">
		<div class="demo-meta"><h3 class="demo-title">Timeline</h3><span class="demo-note">ui-sdk / timeline</span></div>
		<Timeline aria-label="Build history">
			<TimelineItem>
				<TimelineMarker />
				<TimelineConnector />
				<TimelineTitle>Design system drawn</TimelineTitle>
				<TimelineTime datetime="2026-12-04T09:12">09:12</TimelineTime>
				<TimelineDescription>Tokens, type scale and the laboratory skins.</TimelineDescription>
			</TimelineItem>
			<TimelineItem>
				<TimelineMarker />
				<TimelineConnector />
				<TimelineTitle>Components composed</TimelineTitle>
				<TimelineTime datetime="2026-12-04T11:40">11:40</TimelineTime>
				<TimelineDescription>Twenty primitives, each with its own states.</TimelineDescription>
			</TimelineItem>
			<TimelineItem>
				<TimelineMarker />
				<TimelineTitle>Page assembled</TimelineTitle>
				<TimelineTime datetime="2026-12-04T14:05">14:05</TimelineTime>
				<TimelineDescription>One continuous document, six chapters.</TimelineDescription>
			</TimelineItem>
		</Timeline>
	</article>
</div>
