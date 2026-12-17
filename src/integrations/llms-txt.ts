import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import type { AstroIntegration } from 'astro';
import { SITE } from '../lib/site';
import {
	loadPages,
	loadPublishedPosts,
	renderLlmsTxt,
	renderPageMarkdown,
	renderPostMarkdown,
} from '../lib/llm-markdown';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

export function llmsTxt(): AstroIntegration {
	return {
		name: 'llms-txt',
		hooks: {
			'astro:server:setup': ({ server }) => {
				server.middlewares.use((req, res, next) => {
					const route = matchMarkdownRoute(req.url);
					if (!route) {
						next();
						return;
					}

					void serveMarkdown(route, res)
						.then((served) => {
							if (!served) next();
						})
						.catch(next);
				});
			},
			'astro:build:done': async ({ dir, logger }) => {
				const [posts, pages] = await Promise.all([
					loadPublishedPosts(projectRoot),
					loadPages(projectRoot),
				]);
				const outDir = fileURLToPath(dir);

				await writeFile(path.join(outDir, 'llms.txt'), renderLlmsTxt(posts, pages));
				for (const post of posts) {
					const destination = path.join(outDir, 'blog', post.slug, 'index.md');
					await mkdir(path.dirname(destination), { recursive: true });
					await writeFile(destination, renderPostMarkdown(post));
				}
				for (const page of pages) {
					const destination = path.join(outDir, page.slug, 'index.md');
					await mkdir(path.dirname(destination), { recursive: true });
					await writeFile(destination, renderPageMarkdown(page));
				}

				logger.info(
					`Wrote llms.txt, ${pages.length} page markdown mirrors, and ${posts.length} blog markdown mirrors`,
				);
			},
		},
	};
}

type MarkdownRoute =
	| { kind: 'index' }
	| { kind: 'post'; slug: string }
	| { kind: 'page'; slug: string };

function matchMarkdownRoute(url: string | undefined): MarkdownRoute | null {
	const pathname = url?.split('?')[0] ?? '';
	if (pathname === '/llms.txt') return { kind: 'index' };

	const postMatch = pathname.match(/^\/blog\/([^/]+)\/index\.md$/);
	if (postMatch) return { kind: 'post', slug: decodeURIComponent(postMatch[1]) };

	const pageMatch = pathname.match(/^\/([^/]+)\/index\.md$/);
	if (pageMatch) return { kind: 'page', slug: decodeURIComponent(pageMatch[1]) };

	return null;
}

async function serveMarkdown(
	route: MarkdownRoute,
	res: { statusCode: number; setHeader: (name: string, value: string) => void; end: (body: string) => void },
): Promise<boolean> {
	const [posts, pages] = await Promise.all([loadPublishedPosts(projectRoot), loadPages(projectRoot)]);

	if (route.kind === 'index') {
		sendMarkdown(res, renderLlmsTxt(posts, pages));
		return true;
	}

	if (route.kind === 'page') {
		const page = pages.find((entry) => entry.slug === route.slug);
		if (!page) return false;

		sendMarkdown(res, renderPageMarkdown(page), `${SITE.url}/${page.slug}/`);
		return true;
	}

	const post = posts.find((entry) => entry.slug === route.slug);
	if (!post) return false;

	sendMarkdown(res, renderPostMarkdown(post), `${SITE.url}/blog/${post.slug}/`);
	return true;
}

function sendMarkdown(
	res: { statusCode: number; setHeader: (name: string, value: string) => void; end: (body: string) => void },
	body: string,
	canonicalUrl?: string,
): void {
	res.statusCode = 200;
	res.setHeader('Content-Type', 'text/markdown; charset=utf-8');
	res.setHeader('X-Robots-Tag', 'noindex');
	if (canonicalUrl) {
		res.setHeader('Link', `<${canonicalUrl}>; rel="canonical"`);
	}
	res.end(body);
}
