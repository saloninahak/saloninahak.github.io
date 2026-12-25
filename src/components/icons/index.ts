import Attic from './Attic.astro';
import Chat from './Chat.astro';
import Dhun from './Dhun.astro';
import Dot from './Dot.astro';
import Lulll from './Lulll.astro';

// Every icon is a 24px drawing that does one small thing when its link is
// hovered or focused. To make a new one, copy Dot.astro, draw your own
// shape, and register it here under a short name.
export const icons = {
	attic: Attic,
	chat: Chat,
	dhun: Dhun,
	dot: Dot,
	lulll: Lulll,
};

export type IconName = keyof typeof icons;
