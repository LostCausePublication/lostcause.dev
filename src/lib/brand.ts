import { SITE } from './site';

export const BRAND = {
	name: 'Lost Cause Publication',
	wordmark: 'LOSTCAUSE.DEV',
	tagline: SITE.tagline,
	description: SITE.description,
	url: SITE.url,
	author: {
		name: 'Razvan Muntian',
		url: 'https://razvan.page/',
	},
	repository: 'https://github.com/LostCausePublication/lostcause.dev',
	social: {
		x: SITE.twitterUrl,
	},
	colors: {
		light: {
			accent: '#e11218',
			ink: '#1b1a1b',
			paper: '#f9f7f2',
			surface: '#ffffff',
		},
		dark: {
			accent: '#ff4d52',
			ink: '#f9f7f2',
			paper: '#151415',
			surface: '#1f1e1f',
		},
	},
	fonts: {
		text: '"Bricolage Grotesque", sans-serif',
		mono: '"Share Tech Mono", monospace',
	},
	assets: {
		mark: '/media/mark.png',
		wordmarkLight: '/media/wordmark-light.svg',
		wordmarkDark: '/media/wordmark-dark.svg',
		logoLight: '/media/logo-light.svg',
		logoDark: '/media/logo-dark.svg',
		brand: '/media-kit/brand.json',
	},
} as const;

export const BRAND_PALETTES = [
	{
		id: 'light',
		name: 'Light',
		colors: [
			{ name: 'Accent', hex: BRAND.colors.light.accent },
			{ name: 'Ink', hex: BRAND.colors.light.ink },
			{ name: 'Paper', hex: BRAND.colors.light.paper },
			{ name: 'Surface', hex: BRAND.colors.light.surface },
		],
	},
	{
		id: 'dark',
		name: 'Dark',
		colors: [
			{ name: 'Accent', hex: BRAND.colors.dark.accent },
			{ name: 'Ink', hex: BRAND.colors.dark.ink },
			{ name: 'Paper', hex: BRAND.colors.dark.paper },
			{ name: 'Surface', hex: BRAND.colors.dark.surface },
		],
	},
] as const;

function absoluteAsset(pathname: string): string {
	return new URL(pathname, SITE.url).href;
}

/** Machine-readable copy of the media kit. */
export function brandDocument() {
	return {
		name: BRAND.name,
		wordmark: BRAND.wordmark,
		tagline: BRAND.tagline,
		description: BRAND.description,
		url: BRAND.url,
		author: BRAND.author,
		repository: BRAND.repository,
		social: BRAND.social,
		colors: BRAND.colors,
		fonts: BRAND.fonts,
		assets: {
			mark: absoluteAsset(BRAND.assets.mark),
			wordmarkLight: absoluteAsset(BRAND.assets.wordmarkLight),
			wordmarkDark: absoluteAsset(BRAND.assets.wordmarkDark),
			logoLight: absoluteAsset(BRAND.assets.logoLight),
			logoDark: absoluteAsset(BRAND.assets.logoDark),
			brand: absoluteAsset(BRAND.assets.brand),
		},
	};
}
