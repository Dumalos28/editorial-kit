/**
 * Ten complete UI/UX presets. Each one is a palette + font pairing + shape rules
 * + motion feel, rendered live by <ThemePreview /> and copied with a button.
 */

export interface ThemeSwatch {
	token: string;
	hex: string;
}

export interface ThemeFonts {
	display: string;
	body: string;
	mono: string;
}

export interface ThemeTokens {
	bg: string;
	surface: string;
	text: string;
	muted: string;
	border: string;
	accent: string;
	accent2: string;
	radius: string;
	btnRadius: string;
	shadow: string;
	borderWidth?: string;
	pattern?: 'grid' | 'none';
	patternColor?: string;
	displayWeight?: number;
	btnText?: string;
	btnBorder?: string;
	btnShadow?: string;
	cardBorder?: string;
}

export interface ThemePreviewData {
	brand: string;
	nav: string[];
	kicker: string;
	headline: string;
	accent: string;
	lede: string;
	cta: string;
	ctaAlt: string;
	tag: string;
	cardTitle: string;
	cardBody: string;
	cardTitle2: string;
	cardBody2: string;
	statValue: string;
	statLabel: string;
}

export interface ThemeDef {
	id: string;
	num: string;
	name: string;
	category: string;
	mood: string;
	summary: string;
	bestFor: string[];
	keywords: string[];
	fontLabel: ThemeFonts;
	fontStack: ThemeFonts;
	/** Google Fonts query for the families NOT already self-hosted by the kit (JetBrains Mono is). */
	googleQuery: string | null;
	tokens: ThemeTokens;
	swatches: ThemeSwatch[];
	traits: string[];
	preview: ThemePreviewData;
}

export const presetCategories = ['All', 'Editorial', 'Dark', 'Minimal', 'Soft', 'Playful', 'Technical', 'Luxury', 'Retro'] as const;

const JETBRAINS = '"JetBrains Mono", ui-monospace, monospace';

export const themes: ThemeDef[] = [
	{
		id: 'editorial-paper',
		num: '01',
		name: 'Editorial Paper',
		category: 'Editorial',
		mood: 'Warm, literary, print-like',
		summary:
			'The signature kit theme: warm paper, near-black ink, hairlines, one rust accent and hard offset shadows. Content first — decoration never.',
		bestFor: ['Portfolios', 'Study guides', 'Documentation', 'Personal sites'],
		keywords: ['editorial', 'paper', 'serif', 'rust', 'warm', 'print', 'minimal', 'portfolio', 'light'],
		fontLabel: { display: 'Instrument Serif', body: 'Instrument Sans', mono: 'JetBrains Mono' },
		fontStack: {
			display: '"Instrument Serif", Georgia, serif',
			body: '"Instrument Sans", system-ui, sans-serif',
			mono: JETBRAINS,
		},
		googleQuery: null,
		tokens: {
			bg: '#f3efe4',
			surface: '#e9e3d2',
			text: '#13120e',
			muted: '#655f50',
			border: '#cbc2ac',
			accent: '#c43d12',
			accent2: '#9a2f0b',
			radius: '0px',
			btnRadius: '0px',
			shadow: '8px 8px 0 0 #13120e',
			displayWeight: 400,
			btnText: '#f3efe4',
		},
		swatches: [
			{ token: '--bg', hex: '#f3efe4' },
			{ token: '--surface', hex: '#e9e3d2' },
			{ token: '--text', hex: '#13120e' },
			{ token: '--muted', hex: '#655f50' },
			{ token: '--border', hex: '#cbc2ac' },
			{ token: '--accent', hex: '#c43d12' },
			{ token: '--accent-2', hex: '#9a2f0b' },
		],
		traits: [
			'Instrument Serif display + Instrument Sans body + JetBrains Mono labels',
			'Nine colours, each with one job: paper, ink, hairline, rust',
			'Square corners, 1px hairlines, hard offset shadows',
			'Short eased reveals; fully reduced-motion aware',
		],
		preview: {
			brand: 'The Editorial',
			nav: ['Work', 'Writing', 'About'],
			kicker: 'Studio — 2026',
			headline: 'Ideas that',
			accent: 'earn their ink.',
			lede: 'A warm, print-inspired system for portfolios, docs and study guides.',
			cta: 'Read the work',
			ctaAlt: 'See the method',
			tag: 'ESSAY · 6 MIN',
			cardTitle: 'Design tokens',
			cardBody: 'One file changes the whole site.',
			cardTitle2: 'The grid',
			cardBody2: 'Eighty-two rem shell, zero guesswork.',
			statValue: '16',
			statLabel: 'components',
		},
	},
	{
		id: 'neon-terminal',
		num: '02',
		name: 'Neon Terminal',
		category: 'Dark',
		mood: 'Late-night command line, crisp and electric',
		summary:
			'Monospace everywhere, phosphor green on near-black, an amber warning colour and a soft glow. Built for people who live in a shell.',
		bestFor: ['Developer tools', 'CLI docs', 'Security dashboards', 'Hackathon projects'],
		keywords: ['terminal', 'hacker', 'dark', 'green', 'monospace', 'cli', 'cyber', 'neon', 'code'],
		fontLabel: { display: 'Space Mono', body: 'IBM Plex Mono', mono: 'JetBrains Mono' },
		fontStack: {
			display: '"Space Mono", ui-monospace, monospace',
			body: '"IBM Plex Mono", ui-monospace, monospace',
			mono: JETBRAINS,
		},
		googleQuery: 'Space+Mono:wght@400;700&family=IBM+Plex+Mono:wght@400;500;600',
		tokens: {
			bg: '#08100b',
			surface: '#0e1a12',
			text: '#d8ffe3',
			muted: '#7fa590',
			border: '#1d3a2a',
			accent: '#3ddc84',
			accent2: '#ffc857',
			radius: '2px',
			btnRadius: '2px',
			shadow: '0 0 28px rgba(61,220,132,.22)',
			displayWeight: 700,
			btnText: '#04150b',
		},
		swatches: [
			{ token: '--bg', hex: '#08100b' },
			{ token: '--surface', hex: '#0e1a12' },
			{ token: '--text', hex: '#d8ffe3' },
			{ token: '--muted', hex: '#7fa590' },
			{ token: '--border', hex: '#1d3a2a' },
			{ token: '--accent', hex: '#3ddc84' },
			{ token: '--accent-2', hex: '#ffc857' },
		],
		traits: [
			'Monospace everywhere — Space Mono display, IBM Plex Mono body',
			'Phosphor green on near-black, amber for warnings',
			'Hairline borders with one soft glow',
			'Blinking cursor, typed text, command-style labels',
		],
		preview: {
			brand: '~/dev',
			nav: ['docs', 'api', 'log'],
			kicker: 'SYSTEM ONLINE',
			headline: 'Ship it',
			accent: 'from the shell.',
			lede: 'A dark monospace theme for tools, APIs and developer portfolios.',
			cta: './start',
			ctaAlt: 'read --help',
			tag: 'EXIT 0',
			cardTitle: 'npx ship',
			cardBody: 'One command. No dashboard.',
			cardTitle2: 'watch --all',
			cardBody2: 'Logs stay readable at 3 a.m.',
			statValue: '99.9%',
			statLabel: 'uptime',
		},
	},
	{
		id: 'swiss-minimal',
		num: '03',
		name: 'Swiss Minimal',
		category: 'Minimal',
		mood: 'Objective, grid-driven, confident',
		summary:
			'Bold grotesk headlines, flush-left everything, visible rules, white space and one Swiss-red accent. The International Typographic Style, on the web.',
		bestFor: ['Agencies & studios', 'Architecture', 'Case-study sites', 'Posters & editorial'],
		keywords: ['swiss', 'international', 'minimal', 'white', 'grid', 'red', 'grotesk', 'agency', 'design'],
		fontLabel: { display: 'Archivo', body: 'Inter', mono: 'IBM Plex Mono' },
		fontStack: {
			display: '"Archivo", system-ui, sans-serif',
			body: '"Inter", system-ui, sans-serif',
			mono: '"IBM Plex Mono", ui-monospace, monospace',
		},
		googleQuery: 'Archivo:wght@600;700;800&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500',
		tokens: {
			bg: '#f6f6f3',
			surface: '#ffffff',
			text: '#101010',
			muted: '#6b6b6b',
			border: '#c9c9c4',
			accent: '#e03131',
			accent2: '#101010',
			radius: '0px',
			btnRadius: '0px',
			shadow: 'none',
			displayWeight: 800,
			btnText: '#ffffff',
		},
		swatches: [
			{ token: '--bg', hex: '#f6f6f3' },
			{ token: '--surface', hex: '#ffffff' },
			{ token: '--text', hex: '#101010' },
			{ token: '--muted', hex: '#6b6b6b' },
			{ token: '--border', hex: '#c9c9c4' },
			{ token: '--accent', hex: '#e03131' },
			{ token: '--accent-2', hex: '#101010' },
		],
		traits: [
			'Archivo 800 display + Inter body, tight negative tracking',
			'Pure light surfaces, one Swiss-red accent, zero shadows',
			'Visible grid: crisp grey rules, flush-left blocks',
			'Big scale jumps; headings do the heavy lifting',
		],
		preview: {
			brand: 'Studio Nord',
			nav: ['Index', 'Work', 'Contact'],
			kicker: '01 — Selected work',
			headline: 'Form follows',
			accent: 'the grid.',
			lede: 'Identity, wayfinding and editorial systems for institutions that value clarity.',
			cta: 'View projects',
			ctaAlt: 'About the studio',
			tag: 'CASE 2019',
			cardTitle: 'Kunsthal',
			cardBody: 'A wayfinding system in three weights.',
			cardTitle2: 'Archive',
			cardBody2: 'Twenty years of work, indexed.',
			statValue: '24',
			statLabel: 'projects',
		},
	},
	{
		id: 'nordic-calm',
		num: '04',
		name: 'Nordic Calm',
		category: 'Soft',
		mood: 'Quiet, airy, sage and cool mist',
		summary:
			'Fraunces headings, Manrope body, a mist background, sage and clay accents, 14px corners and soft diffuse shadows. Calm, human, unhurried.',
		bestFor: ['Wellness & lifestyle', 'Calm SaaS products', 'Blogs & journals', 'Sustainable brands'],
		keywords: ['nordic', 'calm', 'sage', 'soft', 'rounded', 'natural', 'airy', 'wellness', 'green', 'light'],
		fontLabel: { display: 'Fraunces', body: 'Manrope', mono: 'DM Mono' },
		fontStack: {
			display: '"Fraunces", Georgia, serif',
			body: '"Manrope", system-ui, sans-serif',
			mono: '"DM Mono", ui-monospace, monospace',
		},
		googleQuery: 'Fraunces:opsz,wght@9..144,400;9..144,600&family=Manrope:wght@400;500;600;700&family=DM+Mono:wght@400;500',
		tokens: {
			bg: '#edf0eb',
			surface: '#ffffff',
			text: '#1e2a24',
			muted: '#5f6f66',
			border: '#d5dcd5',
			accent: '#3f6b57',
			accent2: '#b9684a',
			radius: '14px',
			btnRadius: '999px',
			shadow: '0 14px 34px rgba(30,42,36,.10)',
			displayWeight: 600,
			btnText: '#ffffff',
		},
		swatches: [
			{ token: '--bg', hex: '#edf0eb' },
			{ token: '--surface', hex: '#ffffff' },
			{ token: '--text', hex: '#1e2a24' },
			{ token: '--muted', hex: '#5f6f66' },
			{ token: '--border', hex: '#d5dcd5' },
			{ token: '--accent', hex: '#3f6b57' },
			{ token: '--accent-2', hex: '#b9684a' },
		],
		traits: [
			'Fraunces display + Manrope body + DM Mono meta',
			'Mist canvas, white cards, sage & clay accents',
			'14px corners, pill buttons, soft diffuse shadows',
			'Slow, quiet hover states and gentle reveals',
		],
		preview: {
			brand: 'fjord & co.',
			nav: ['Journal', 'Rituals', 'About'],
			kicker: 'Slow design — since 2018',
			headline: 'Room to',
			accent: 'breathe.',
			lede: 'Calm digital products for wellness, work and everyday life in the North.',
			cta: 'Start a ritual',
			ctaAlt: 'Read the journal',
			tag: 'JOURNAL · 4 MIN',
			cardTitle: 'Morning light',
			cardBody: 'Seven small habits for a slower start.',
			cardTitle2: 'Our materials',
			cardBody2: 'Natural, honest and built to last.',
			statValue: '12k',
			statLabel: 'members',
		},
	},
	{
		id: 'neo-brutalist-pop',
		num: '05',
		name: 'Neo-Brutalist Pop',
		category: 'Playful',
		mood: 'Loud borders, candy colour, zero apologies',
		summary:
			'Thick ink borders, hard coloured shadows, Archivo Black headlines and a warm cream canvas. Unapologetic, energetic and impossible to mistake for a template.',
		bestFor: ['Creative portfolios', 'Events & launches', 'Student org sites', 'Side projects'],
		keywords: ['brutalist', 'pop', 'bold', 'yellow', 'playful', 'borders', 'sticker', 'fun', 'colorful', 'brutal'],
		fontLabel: { display: 'Archivo Black', body: 'Space Grotesk', mono: 'Space Mono' },
		fontStack: {
			display: '"Archivo Black", system-ui, sans-serif',
			body: '"Space Grotesk", system-ui, sans-serif',
			mono: '"Space Mono", ui-monospace, monospace',
		},
		googleQuery: 'Archivo+Black&family=Space+Grotesk:wght@400;500;600;700&family=Space+Mono:wght@400;700',
		tokens: {
			bg: '#fff6df',
			surface: '#ffffff',
			text: '#101010',
			muted: '#4a4a4a',
			border: '#101010',
			accent: '#ff4d2e',
			accent2: '#2f6bff',
			radius: '0px',
			btnRadius: '0px',
			shadow: '6px 6px 0 0 #101010',
			borderWidth: '2px',
			displayWeight: 400,
			btnText: '#101010',
			btnBorder: '2px solid #101010',
			btnShadow: '4px 4px 0 0 #101010',
			cardBorder: '2px solid #101010',
		},
		swatches: [
			{ token: '--bg', hex: '#fff6df' },
			{ token: '--surface', hex: '#ffffff' },
			{ token: '--text', hex: '#101010' },
			{ token: '--muted', hex: '#4a4a4a' },
			{ token: '--border', hex: '#101010' },
			{ token: '--accent', hex: '#ff4d2e' },
			{ token: '--accent-2', hex: '#2f6bff' },
		],
		traits: [
			'Archivo Black display + Space Grotesk body',
			'Cream-yellow canvas, orange & cobalt accents',
			'2px ink borders and hard 6px offset shadows',
			'Sticker energy: chunky, playful, unapologetic',
		],
		preview: {
			brand: 'PLAY! STUDIO',
			nav: ['Work', 'Play', 'Say hi'],
			kicker: 'NEW DROP — 2026',
			headline: 'Make it loud.',
			accent: 'Make it yours.',
			lede: 'Campaigns, merch and websites for people who refuse to be boring.',
			cta: 'Let’s go',
			ctaAlt: 'See the work',
			tag: 'CASE 04',
			cardTitle: 'Zine Fest',
			cardBody: 'Posters, merch and a one-night pop-up.',
			cardTitle2: 'Pixel Club',
			cardBody2: 'A community site with 2,000 members.',
			statValue: '48h',
			statLabel: 'to launch',
		},
	},
	{
		id: 'midnight-glass',
		num: '06',
		name: 'Midnight Glass',
		category: 'Dark',
		mood: 'Deep navy, soft glass, indigo-to-cyan glow',
		summary:
			'The polished SaaS look: Sora headlines, Inter body, navy surfaces, glassy top bars, 16px corners and an indigo-to-cyan gradient accent with soft glows.',
		bestFor: ['SaaS landing pages', 'Dashboards', 'AI products', 'Developer startups'],
		keywords: ['dark', 'glass', 'saas', 'navy', 'gradient', 'glow', 'indigo', 'modern', 'startup', 'ai'],
		fontLabel: { display: 'Sora', body: 'Inter', mono: 'JetBrains Mono' },
		fontStack: {
			display: '"Sora", system-ui, sans-serif',
			body: '"Inter", system-ui, sans-serif',
			mono: JETBRAINS,
		},
		googleQuery: 'Sora:wght@400;600;700&family=Inter:wght@400;500;600',
		tokens: {
			bg: '#0a0f1f',
			surface: '#121a33',
			text: '#e9eefb',
			muted: '#93a0c2',
			border: '#26314f',
			accent: '#7c93ff',
			accent2: '#22d3ee',
			radius: '16px',
			btnRadius: '12px',
			shadow: '0 24px 60px rgba(4,8,22,.6)',
			displayWeight: 700,
			btnText: '#081022',
		},
		swatches: [
			{ token: '--bg', hex: '#0a0f1f' },
			{ token: '--surface', hex: '#121a33' },
			{ token: '--text', hex: '#e9eefb' },
			{ token: '--muted', hex: '#93a0c2' },
			{ token: '--border', hex: '#26314f' },
			{ token: '--accent', hex: '#7c93ff' },
			{ token: '--accent-2', hex: '#22d3ee' },
		],
		traits: [
			'Sora 700 display + Inter body + JetBrains Mono meta',
			'Navy surfaces, indigo → cyan gradient accents',
			'16px corners, glass top bar, deep soft shadows',
			'Floating cards, soft glows, rounded pills',
		],
		preview: {
			brand: 'nimbus',
			nav: ['Product', 'Pricing', 'Docs'],
			kicker: 'NEW — AI WORKFLOWS',
			headline: 'Ship faster.',
			accent: 'Sleep better.',
			lede: 'The all-in-one platform for modern teams. Automate the busywork in minutes.',
			cta: 'Start free',
			ctaAlt: 'Book a demo',
			tag: 'ANALYTICS',
			cardTitle: 'Live insights',
			cardBody: 'Every metric, updated in real time.',
			cardTitle2: 'Roles & access',
			cardBody2: 'Secure by default, for every team.',
			statValue: '40%',
			statLabel: 'faster launches',
		},
	},
	{
		id: 'luxury-serif',
		num: '07',
		name: 'Luxury Serif',
		category: 'Luxury',
		mood: 'Deep forest green, gold hairlines, old-world calm',
		summary:
			'Cormorant Garamond display, Jost body, deep forest green with warm gold and cream. Hairline rules, 0px corners and slow, deliberate reveals.',
		bestFor: ['Hotels & fine dining', 'Jewellery & fashion', 'Luxury consulting', 'Invitations'],
		keywords: ['luxury', 'gold', 'dark', 'green', 'serif', 'elegant', 'premium', 'hotel', 'fashion', 'expensive'],
		fontLabel: { display: 'Cormorant Garamond', body: 'Jost', mono: 'DM Mono' },
		fontStack: {
			display: '"Cormorant Garamond", Georgia, serif',
			body: '"Jost", system-ui, sans-serif',
			mono: '"DM Mono", ui-monospace, monospace',
		},
		googleQuery: 'Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Jost:wght@300;400;500&family=DM+Mono:wght@400;500',
		tokens: {
			bg: '#0d1a15',
			surface: '#13241d',
			text: '#f4ecd9',
			muted: '#a9b3a2',
			border: '#2a4034',
			accent: '#d6b05a',
			accent2: '#e7d8b1',
			radius: '0px',
			btnRadius: '0px',
			shadow: '0 20px 50px rgba(0,0,0,.35)',
			displayWeight: 500,
			btnText: '#101a15',
		},
		swatches: [
			{ token: '--bg', hex: '#0d1a15' },
			{ token: '--surface', hex: '#13241d' },
			{ token: '--text', hex: '#f4ecd9' },
			{ token: '--muted', hex: '#a9b3a2' },
			{ token: '--border', hex: '#2a4034' },
			{ token: '--accent', hex: '#d6b05a' },
			{ token: '--accent-2', hex: '#e7d8b1' },
		],
		traits: [
			'Cormorant Garamond display + Jost body, wide tracking',
			'Deep forest green, warm gold, cream text',
			'Gold hairlines, 0px corners, generous air',
			'Slow, deliberate reveals and long fades',
		],
		preview: {
			brand: 'MAISON D’OR',
			nav: ['Suites', 'Dining', 'Reserve'],
			kicker: 'EST. 1928 — CÔTE D’AZUR',
			headline: 'A quieter kind',
			accent: 'of luxury.',
			lede: 'Twelve suites, one garden, and the sea at the end of the terrace.',
			cta: 'Reserve a stay',
			ctaAlt: 'Explore the maison',
			tag: 'SUITE 01',
			cardTitle: 'The Garden Suite',
			cardBody: 'Sea view, private terrace, breakfast.',
			cardTitle2: 'La Table',
			cardBody2: 'Seven courses from the coast.',
			statValue: '1928',
			statLabel: 'established',
		},
	},
	{
		id: 'playful-pastel',
		num: '08',
		name: 'Playful Pastel',
		category: 'Playful',
		mood: 'Soft candy, rounded shapes, a wink',
		summary:
			'Fredoka’s rounded display, Nunito Sans body, pink and violet on near-white, 22px corners and pill buttons. Friendly, safe and impossible not to smile at.',
		bestFor: ['Education & kids', 'Community apps', 'Personal blogs', 'Food & lifestyle'],
		keywords: ['pastel', 'playful', 'pink', 'rounded', 'friendly', 'cute', 'candy', 'fun', 'kids', 'light'],
		fontLabel: { display: 'Fredoka', body: 'Nunito Sans', mono: 'DM Mono' },
		fontStack: {
			display: '"Fredoka", system-ui, sans-serif',
			body: '"Nunito Sans", system-ui, sans-serif',
			mono: '"DM Mono", ui-monospace, monospace',
		},
		googleQuery: 'Fredoka:wght@500;600;700&family=Nunito+Sans:wght@400;600;700&family=DM+Mono:wght@400;500',
		tokens: {
			bg: '#fff6fb',
			surface: '#ffffff',
			text: '#2c2140',
			muted: '#736689',
			border: '#f0d3e6',
			accent: '#ff5da2',
			accent2: '#7b5cff',
			radius: '22px',
			btnRadius: '999px',
			shadow: '0 12px 30px rgba(255,93,162,.18)',
			displayWeight: 600,
			btnText: '#ffffff',
		},
		swatches: [
			{ token: '--bg', hex: '#fff6fb' },
			{ token: '--surface', hex: '#ffffff' },
			{ token: '--text', hex: '#2c2140' },
			{ token: '--muted', hex: '#736689' },
			{ token: '--border', hex: '#f0d3e6' },
			{ token: '--accent', hex: '#ff5da2' },
			{ token: '--accent-2', hex: '#7b5cff' },
		],
		traits: [
			'Fredoka rounded display + Nunito Sans body',
			'Pink & violet on near-white, sunny highlights',
			'22px corners, pill buttons, soft pink shadows',
			'Bouncy hovers and gentle pops',
		],
		preview: {
			brand: 'sprout!',
			nav: ['Lessons', 'Friends', 'Parents'],
			kicker: 'Learn a little every day',
			headline: 'Big ideas',
			accent: 'for little minds.',
			lede: 'Bite-sized lessons, playful quizzes and stickers for every win.',
			cta: 'Start learning',
			ctaAlt: 'Meet the teachers',
			tag: 'LESSON 12',
			cardTitle: 'Counting bugs',
			cardBody: 'A five-minute garden adventure.',
			cardTitle2: 'Star chart',
			cardBody2: 'Earn stickers for every streak.',
			statValue: '25k',
			statLabel: 'young learners',
		},
	},
	{
		id: 'blueprint-technical',
		num: '09',
		name: 'Blueprint Technical',
		category: 'Technical',
		mood: 'Navy blueprint grid, mono annotations, engineering calm',
		summary:
			'IBM Plex Sans and Plex Mono on a blue blueprint navy with a visible 36px grid. Cyan for actions, amber for warnings, thin rules and numbered sections.',
		bestFor: ['Engineering docs', 'API references', 'Dev tools', 'Technical talks'],
		keywords: ['blueprint', 'technical', 'navy', 'grid', 'docs', 'engineering', 'cyan', 'mono', 'dark', 'api'],
		fontLabel: { display: 'IBM Plex Sans', body: 'IBM Plex Sans', mono: 'IBM Plex Mono' },
		fontStack: {
			display: '"IBM Plex Sans", system-ui, sans-serif',
			body: '"IBM Plex Sans", system-ui, sans-serif',
			mono: '"IBM Plex Mono", ui-monospace, monospace',
		},
		googleQuery: 'IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600',
		tokens: {
			bg: '#0e2137',
			surface: '#132a45',
			text: '#e8f2fc',
			muted: '#9cb8d4',
			border: '#2c4a6b',
			accent: '#4cc9f0',
			accent2: '#ffb703',
			radius: '2px',
			btnRadius: '2px',
			shadow: 'none',
			pattern: 'grid',
			patternColor: 'rgba(156,184,212,.14)',
			displayWeight: 700,
			btnText: '#06202e',
		},
		swatches: [
			{ token: '--bg', hex: '#0e2137' },
			{ token: '--surface', hex: '#132a45' },
			{ token: '--text', hex: '#e8f2fc' },
			{ token: '--muted', hex: '#9cb8d4' },
			{ token: '--border', hex: '#2c4a6b' },
			{ token: '--accent', hex: '#4cc9f0' },
			{ token: '--accent-2', hex: '#ffb703' },
		],
		traits: [
			'One family (IBM Plex Sans) + Plex Mono annotations',
			'Blueprint navy with a visible 36px grid',
			'Cyan for actions, amber for warnings, thin rules',
			'Numbered sections, measured technical spacing',
		],
		preview: {
			brand: 'SPEC-09 / API',
			nav: ['Overview', 'Auth', 'Limits'],
			kicker: 'FIG. 01 — REQUEST FLOW',
			headline: 'Predictable',
			accent: 'by design.',
			lede: 'A JSON API that behaves exactly as the reference says it will.',
			cta: 'Read the docs',
			ctaAlt: 'Get an API key',
			tag: 'POST /v1/records',
			cardTitle: 'Rate limits',
			cardBody: '1,000 req/min per key, headers included.',
			cardTitle2: 'Webhooks',
			cardBody2: 'Retries with exponential backoff.',
			statValue: '42ms',
			statLabel: 'p95 latency',
		},
	},
	{
		id: 'retro-sunset',
		num: '10',
		name: 'Retro Sunset',
		category: 'Retro',
		mood: '1970s warm sand, espresso type, burnt orange',
		summary:
			'Abril Fatface display on a sand canvas, espresso ink, burnt orange and teal, 10px corners and chunky offset shadows. Warm, loud and nostalgic.',
		bestFor: ['Coffee & food brands', 'Music events', 'Vinyl & merch', 'Travel journals'],
		keywords: ['retro', '70s', 'sunset', 'warm', 'orange', 'vintage', 'coffee', 'music', 'sand', 'nostalgic'],
		fontLabel: { display: 'Abril Fatface', body: 'DM Sans', mono: 'DM Mono' },
		fontStack: {
			display: '"Abril Fatface", Georgia, serif',
			body: '"DM Sans", system-ui, sans-serif',
			mono: '"DM Mono", ui-monospace, monospace',
		},
		googleQuery: 'Abril+Fatface&family=DM+Sans:wght@400;500;700&family=DM+Mono:wght@400;500',
		tokens: {
			bg: '#f5e6cd',
			surface: '#fbf1de',
			text: '#38210f',
			muted: '#7a5f48',
			border: '#e0c9a6',
			accent: '#d9532a',
			accent2: '#2f6b5f',
			radius: '10px',
			btnRadius: '10px',
			shadow: '5px 5px 0 0 #38210f',
			displayWeight: 400,
			btnText: '#fbf1de',
		},
		swatches: [
			{ token: '--bg', hex: '#f5e6cd' },
			{ token: '--surface', hex: '#fbf1de' },
			{ token: '--text', hex: '#38210f' },
			{ token: '--muted', hex: '#7a5f48' },
			{ token: '--border', hex: '#e0c9a6' },
			{ token: '--accent', hex: '#d9532a' },
			{ token: '--accent-2', hex: '#2f6b5f' },
		],
		traits: [
			'Abril Fatface display + DM Sans body + DM Mono meta',
			'Sand canvas, espresso ink, burnt orange & teal',
			'10px corners with chunky offset shadows',
			'Warm, editorial, unhurried',
		],
		preview: {
			brand: 'SUNSET RADIO',
			nav: ['Sessions', 'Shows', 'Shop'],
			kicker: 'FM 76.4 — NOW PLAYING',
			headline: 'Slow nights,',
			accent: 'warm vinyl.',
			lede: 'Weekly radio sessions, merch and a coffee cart that opens at dusk.',
			cta: 'Tune in',
			ctaAlt: 'See the shows',
			tag: 'VOL. 12',
			cardTitle: 'Friday Session',
			cardBody: 'Live from the courtyard, 8pm.',
			cardTitle2: 'The Mixtape',
			cardBody2: 'Ten tracks for a long drive.',
			statValue: '76.4',
			statLabel: 'on your dial',
		},
	},
];

export function themeById(id: string): ThemeDef {
	const theme = themes.find((item) => item.id === id);
	if (!theme) throw new Error(`Unknown preset: ${id}`);
	return theme;
}

export function themeNeighbours(id: string): { prev: ThemeDef; next: ThemeDef } {
	const i = themes.findIndex((item) => item.id === id);
	const total = themes.length;
	return {
		prev: themes[(i - 1 + total) % total],
		next: themes[(i + 1) % total],
	};
}

/** Full Google Fonts URL for the theme's extra families (null when everything is self-hosted). */
export function googleFontsUrl(theme: ThemeDef): string | null {
	return theme.googleQuery ? `https://fonts.googleapis.com/css2?family=${theme.googleQuery}&display=swap` : null;
}

/** Just the font loader line: an @import, or a note that the fonts are self-hosted. */
export function fontImportLine(theme: ThemeDef): string {
	return theme.googleQuery
		? `@import url('https://fonts.googleapis.com/css2?family=${theme.googleQuery}&display=swap');`
		: '/* Fonts: self-hosted in the kit — link kit/fonts.css before tokens. */';
}

/** Copyable font setup: loader + the three font-family custom properties. */
export function fontSetup(theme: ThemeDef): string {
	return [
		`/* Preset ${theme.num} — ${theme.name}: fonts */`,
		fontImportLine(theme),
		'',
		`--font-display: ${theme.fontStack.display};`,
		`--font-body: ${theme.fontStack.body};`,
		`--font-mono: ${theme.fontStack.mono};`,
	].join('\n');
}

/** The copyable CSS preset: font import + tokens. */
export function presetCss(theme: ThemeDef): string {
	const t = theme.tokens;
	const fontImport = theme.googleQuery
		? `@import url('https://fonts.googleapis.com/css2?family=${theme.googleQuery}&display=swap');\n`
		: '/* Fonts: self-hosted in the kit — link kit/fonts.css before tokens. */\n';
	const lines = [
		`/* Preset ${theme.num} — ${theme.name} (${theme.mood}) */`,
		fontImport + ':root {',
		`  --bg: ${t.bg};`,
		`  --surface: ${t.surface};`,
		`  --text: ${t.text};`,
		`  --muted: ${t.muted};`,
		`  --border: ${t.border};`,
		`  --accent: ${t.accent};`,
		`  --accent-2: ${t.accent2};`,
		`  --font-display: ${theme.fontStack.display};`,
		`  --font-body: ${theme.fontStack.body};`,
		`  --font-mono: ${theme.fontStack.mono};`,
		`  --radius: ${t.radius};`,
		`  --btn-radius: ${t.btnRadius};`,
		`  --shadow: ${t.shadow};`,
		'}',
	];
	return lines.join('\n');
}

/** Inline style string that maps the preset tokens onto the preview component. */
export function previewStyle(theme: ThemeDef): string {
	const t = theme.tokens;
	const pairs: Record<string, string> = {
		'--tp-bg': t.bg,
		'--tp-surface': t.surface,
		'--tp-text': t.text,
		'--tp-muted': t.muted,
		'--tp-border': t.border,
		'--tp-accent': t.accent,
		'--tp-accent-2': t.accent2,
		'--tp-radius': t.radius,
		'--tp-btn-radius': t.btnRadius,
		'--tp-shadow': t.shadow,
		'--tp-font-display': theme.fontStack.display,
		'--tp-font-body': theme.fontStack.body,
		'--tp-font-mono': theme.fontStack.mono,
		'--tp-display-weight': String(t.displayWeight ?? 700),
		'--tp-bw': t.borderWidth ?? '1px',
		'--tp-btn-text': t.btnText ?? '#ffffff',
		'--tp-btn-border': t.btnBorder ?? 'none',
		'--tp-btn-shadow': t.btnShadow ?? 'none',
		'--tp-card-border': t.cardBorder ?? `var(--tp-bw) solid var(--tp-border)`,
		'--tp-pattern-color': t.patternColor ?? 'transparent',
	};
	return Object.entries(pairs)
		.map(([key, value]) => `${key}: ${value}`)
		.join('; ');
}
