import type { IconName } from '../components/icons';

export type Project = {
	name: string;
	/** One plain sentence. Lowercase reads best next to the others. */
	description: string;
	url: string;
	/** A key from src/components/icons/index.ts. Leave it out to get the bouncy dot. */
	icon?: IconName;
};

// Your work, in the order it shows on the home page.
// To add a project, copy one block, change the words and the link.
export const projects: Project[] = [
	{
		name: 'attic',
		description: 'a cabinet of dead interfaces',
		url: 'https://atticc.vercel.app/',
		icon: 'attic',
	},
	{
		name: 'dhun',
		description: 'play, pause and skip youtube music from the taskbar',
		url: 'https://dhun-beta.vercel.app/',
		icon: 'dhun',
	},
	{
		name: 'lulll',
		description: 'old notebook games to play with friends',
		url: 'https://lulll.vercel.app/',
		icon: 'lulll',
	},
	{
		name: 'chatfolio',
		description: 'my hire-me portfolio, told as a chat',
		url: 'https://saloninahak.framer.website/',
		icon: 'chat',
	},
];
