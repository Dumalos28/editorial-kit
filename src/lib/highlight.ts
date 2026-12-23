/**
 * Tiny, dependency-free syntax tint for code blocks: comments go muted, strings
 * go warm sand, everything else keeps the default code colour. The copied text
 * is unaffected because the copy button reads textContent.
 */
function escapeHtml(input: string): string {
	return input.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

const TOKEN =
	/(\/\*[\s\S]*?\*\/|<!--[\s\S]*?-->|\/\/[^\n]*|^#[^\n]*|"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'|`(?:[^`\\]|\\.)*`)/gm;

function isComment(token: string): boolean {
	return (
		token.startsWith('//') ||
		token.startsWith('/*') ||
		token.startsWith('<!--') ||
		token.startsWith('#')
	);
}

export function highlight(code: string): string {
	let out = '';
	let last = 0;
	let match: RegExpExecArray | null;
	TOKEN.lastIndex = 0;

	while ((match = TOKEN.exec(code)) !== null) {
		out += escapeHtml(code.slice(last, match.index));
		const token = match[0];
		const cls = isComment(token) ? 'hl-c' : 'hl-s';
		out += `<span class="${cls}">${escapeHtml(token)}</span>`;
		last = match.index + token.length;
	}

	out += escapeHtml(code.slice(last));
	return out;
}
