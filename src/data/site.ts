import avatar from '../assets/avatar.jpg';

// Everything about you. Change it here and the whole site follows.
export const site = {
	name: 'saloni nahak',
	bio: 'knowing by doing. so far, mostly doing.',

	// Used by search engines and link previews.
	description: 'small things saloni nahak made for the internet, all in one place.',

	// To change the picture, drop a new file in src/assets and point to it above.
	avatar,
	avatarAlt: 'a cat in sunglasses, sipping tea while the sky falls',

	xHandle: '@nahaksaloni',

	// Shown at the bottom of the home page, in this order.
	links: [
		{ label: 'github', href: 'https://github.com/saloninahak' },
		{ label: 'x', href: 'https://x.com/nahaksaloni' },
		// TODO: add your email, then uncomment this line.
		// { label: 'email', href: 'mailto:you@example.com' },
	],
};
