import IC from '@iconify-json/ic/icons.json';
import MDI from '@iconify-json/mdi/icons.json';

export type Icon = {
	body: string;
	width?: number;
	height?: number;
};

export const IconByName: Record<string, Icon> = {
	'back-arrow': (IC as { icons: Record<string, Icon> }).icons['baseline-arrow-back'],
	cancel: (IC as { icons: Record<string, Icon> }).icons['round-cancel'],
	'check-circle': (IC as { icons: Record<string, Icon> }).icons['round-check-circle'],
	close: (IC as { icons: Record<string, Icon> }).icons['outline-close'],
	info: (IC as { icons: Record<string, Icon> }).icons['round-info'],
	menu: (IC as { icons: Record<string, Icon> }).icons['baseline-menu'],
	'next-arrow': (IC as { icons: Record<string, Icon> }).icons['baseline-arrow-forward'],
	share: (IC as { icons: Record<string, Icon> }).icons['baseline-share']
};
