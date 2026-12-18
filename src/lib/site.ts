export const SITE = {
	name: 'Lost Cause Publication',
	tagline: 'For developers who still read the source code.',
	description:
		'Lost Cause is a coding publication for developers who still read the source code: backend architecture, frontend at scale and DevOps.',
	keywords: [
		'backend',
		'frontend',
		'TypeScript',
		'software architecture',
		'DevOps',
		'production software',
		'microservices',
		'developers',
	],
	url: 'https://lostcause.dev',
	themeColor: '#f9f7f2',
	themeColorDark: '#151415',
	githubUrl: 'https://github.com/LostCausePublication',
	twitterUrl: 'https://x.com/lostcausedotdev',
} as const;

export const NAV_LINKS = [
	{ href: '/', label: 'Home' },
	{ href: '/about/', label: 'About' },
	{ href: '/blog/', label: 'Blog' },
	{ href: '/glossary/', label: 'Glossary' },
	{ href: '/authors/', label: 'Authors' },
	{ href: '/tools/', label: 'Tools' },
	
] as const;

export const FOOTER_NAV_LINKS = [
	...NAV_LINKS,
	{ href: '/media-kit/', label: 'Media kit' },
	{ href: '/contributors/', label: 'Contributors' },
] as const;

export const SOCIAL_LINKS = [
	{ label: 'GitHub', href: SITE.githubUrl, platform: 'github' as const },
	{ label: 'X', href: SITE.twitterUrl, platform: 'twitter' as const },
] as const;

export const LUNAFINDER = {
	name: 'LunaFinder',
	url: 'https://lunafinder.com?ref=lostcasedev',
} as const;
