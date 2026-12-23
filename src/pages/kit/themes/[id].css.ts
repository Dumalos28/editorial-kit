import type { APIRoute } from 'astro';
import { themes, presetCss } from '../../../data/themes';

export const prerender = true;

export function getStaticPaths() {
	return themes.map((theme) => ({ params: { id: theme.id } }));
}

export const GET: APIRoute = ({ params }) => {
	const theme = themes.find((item) => item.id === params.id);
	if (!theme) {
		return new Response('/* Preset not found */\n', {
			status: 404,
			headers: { 'Content-Type': 'text/css; charset=utf-8' },
		});
	}
	return new Response(`${presetCss(theme)}\n`, {
		headers: { 'Content-Type': 'text/css; charset=utf-8' },
	});
};
