export interface SectionLink {
	id: string;
	num: string;
	label: string;
	short: string;
}

export const sections: SectionLink[] = [
	{ id: 'lab', num: '01', label: 'Component laboratory', short: 'Components' },
	{ id: 'interaction', num: '02', label: 'Interaction playground', short: 'Interaction' },
	{ id: 'spatial', num: '03', label: 'Spatial playground', short: 'Spatial' },
	{ id: 'data', num: '04', label: 'Data visualization', short: 'Data' },
	{ id: 'system', num: '05', label: 'Type & design system', short: 'System' },
	{ id: 'motion', num: '06', label: 'Motion gallery', short: 'Motion' }
];
