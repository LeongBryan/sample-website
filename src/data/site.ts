export interface NavItem {
	label: string;
	href: `#${string}`;
}

export interface ContactMethod {
	label: string;
	value: string;
	href: `#${string}` | `mailto:${string}` | `https://${string}`;
}

export const siteConfig = {
	meta: {
		name: 'Urbanist Singapore',
		title: 'Urbanist Singapore | Urban Heritage Storytelling Studio',
		description:
			'An original editorial-style Astro site inspired by a Singapore urban heritage brand, built as a static GitHub Pages-ready experience.',
		themeColor: '#f3efe6',
	},
	navItems: [
		{ label: 'Home', href: '#home' },
		{ label: 'Our Story', href: '#our-story' },
		{ label: 'What We Do', href: '#what-we-do' },
		{ label: 'Heritage Videos', href: '#heritage-videos' },
		{ label: 'Media Features', href: '#media-features' },
		{ label: 'Gallery', href: '#gallery' },
		{ label: 'Contact Us', href: '#contact-us' },
	] satisfies NavItem[],
	hero: {
		eyebrow: 'Welcome',
		title: 'The Urbanist Singapore',
		subtitle:
			'Discovering Singapore’s urban stories, revealing heritage layers, and turning city memory into something vivid and contemporary.',
		intro:
			'This prototype recreates the editorial rhythm of the inspiration site with original placeholder copy, reusable Astro structure, local SVG artwork, and a GitHub Pages-friendly static setup.',
		primaryImage: 'images/hero-editorial.svg',
		secondaryImage: 'images/card-media.svg',
	},
	counters: [
		{ value: '30K+', label: 'Followers', platform: 'Instagram', handle: '@urbanist.sg.studio' },
		{ value: '55K+', label: 'Followers', platform: 'TikTok', handle: '@urbanist.sg.walks' },
	],
	story: {
		eyebrow: 'Our Story',
		title: 'Hear Our Story',
		description:
			'A modern heritage studio shaped around short-form storytelling, educational walks, and thoughtful urban collaborations.',
		image: 'images/story-studio.svg',
		imageAlt: 'Illustrated guide framed against layered architecture and city textures.',
		paragraphs: [
			'Urbanist Singapore began with a simple belief: heritage should feel alive, social, and easy to connect with in the present tense.',
			'Through field notes, neighbourhood explainers, and guided encounters, the studio turns overlooked streets, monuments, and everyday details into clear, stylish narratives.',
			'The founder bio here is sample text on purpose, so the site feels complete today while remaining easy to customize later.',
		],
		founder: {
			name: 'Marcus Leong',
			role: 'Founder / Urban Storyteller',
			note: 'Sample founder profile for editing: Marcus is a fictional placeholder with a background in urban studies, heritage education, and city storytelling.',
		},
	},
	publications: [
		{ mark: 'CJS', name: 'City Journal SG' },
		{ mark: 'TCD', name: 'The Civic Dispatch' },
		{ mark: 'MW', name: 'Monument Weekly' },
		{ mark: 'DL', name: 'Design Lines' },
		{ mark: 'IP', name: 'Island Publics' },
		{ mark: 'NR', name: 'Neighbourhood Review' },
	],
	collaborationIntro: {
		title: 'Collaborations that bridge city memory and contemporary life.',
		description:
			'From schools and culture programmes to neighbourhood campaigns and design-minded partners, the format stays warm, visual, and place-aware.',
	},
	collaborationGroups: [
		{
			title: 'Social Media Collaborations',
			items: [
				'Bras Basah Stories',
				'City Hall Collective',
				'Harbour Quarters',
				'Kampong Glam Weekender',
				'Rail Corridor Weekender',
				'Riverfront Studio',
			],
		},
		{
			title: 'Heritage Walks',
			items: [
				'Anderson City College',
				'Bridge Road Secondary',
				'Civic Design Lab',
				'Future Makers Academy',
				'Public Humanities Circle',
				'School of Built Landscapes',
			],
		},
		{
			title: 'Learning Adventures',
			items: [
				'Architecture Weekender',
				'City Memory Festival',
				'Neighbourhood Mapping Lab',
				'Public Realm Sprint',
				'Story Trails for Schools',
				'Youth Heritage Studio',
			],
		},
	],
	servicesIntro: {
		title: 'What does The Urbanist Singapore do?',
		description:
			'We create heritage videos, lead urban explorer walks, build crafted heritage adventures, and collaborate on cultural or design-driven storytelling.',
	},
	services: [
		{
			title: 'Heritage Videos',
			description: 'Short-form stories where architecture, memory, and city life meet in a contemporary editorial format.',
			image: 'images/card-videos.svg',
			imageAlt: 'Illustrated video frame with city buildings and captions.',
		},
		{
			title: 'Urban Explorer Walks',
			description: 'Guided walks that unpack districts, street patterns, monuments, and everyday urban details.',
			image: 'images/card-walks.svg',
			imageAlt: 'Illustrated walking route with map lines and city markers.',
		},
		{
			title: 'Crafted Heritage Adventures',
			description: 'Custom learning journeys and activity-led experiences for schools and organisations.',
			image: 'images/card-workshop.svg',
			imageAlt: 'Illustrated workshop table with cards, maps, and heritage notes.',
		},
		{
			title: 'Heritage / Urban Design Collaborations',
			description: 'Design-minded partnerships for launches, placemaking campaigns, and culture-led activations.',
			image: 'images/card-collab.svg',
			imageAlt: 'Illustrated collaboration board connecting different project elements.',
		},
	],
	videoIntro: {
		title: 'Short-form city stories with depth, pace, and personality.',
		description: 'Original placeholder episodes styled like editorial reels, field notes, and neighbourhood explainers.',
	},
	heritageVideos: [
		{
			tag: 'Heritage Videos',
			title: 'Modernist Mornings at Golden Mile',
			description: 'A sample reel concept unpacking circulation, texture, and memory inside a modern landmark.',
			linkText: 'Plan a video collaboration',
			image: 'images/card-videos.svg',
			imageAlt: 'Stylised video still with a modernist building and caption blocks.',
		},
		{
			tag: 'Urban Stories',
			title: 'Five Layers of Telok Ayer',
			description: 'A placeholder episode exploring trade, worship, migration, and civic identity in one district.',
			linkText: 'Discuss a custom series',
			image: 'images/story-studio.svg',
			imageAlt: 'Illustrated street scene with layered buildings and notes.',
		},
		{
			tag: 'Field Notes',
			title: 'Why This Stairwell Matters',
			description: 'A micro-story showing how small architectural details can reveal larger urban histories.',
			linkText: 'Build a branded episode',
			image: 'images/card-gallery.svg',
			imageAlt: 'Graphic composition focused on architectural details and note overlays.',
		},
	],
	mediaIntro: {
		title: 'Media features and editorial partnerships.',
		description: 'Placeholder features styled to feel like commentary, press coverage, and culture-led collaborations.',
	},
	mediaFeatures: [
		{
			tag: 'Media Features',
			title: 'Editorial Q&A on how to read the city through detail',
			description: 'A fictional sample feature about observation, pacing, and visual storytelling in urban heritage work.',
			linkText: 'Start a media partnership',
			image: 'images/card-media.svg',
			imageAlt: 'Editorial layout with publication styling and city collage.',
		},
		{
			tag: 'Press Coverage',
			title: 'Why younger audiences respond to place-based storytelling',
			description: 'Original placeholder press copy focused on accessibility, curiosity, and design-minded education.',
			linkText: 'Pitch a feature',
			image: 'images/hero-editorial.svg',
			imageAlt: 'Magazine-like portrait composition with heritage motifs.',
		},
		{
			tag: 'Partnerships',
			title: 'District activation week with walk, reel, and campaign story arc',
			description: 'A sample collaboration card showing how multiple storytelling formats can work together.',
			linkText: 'Shape an activation',
			image: 'images/card-collab.svg',
			imageAlt: 'Illustrated campaign board with map routes and collaborative notes.',
		},
	],
	galleryIntro: {
		title: 'A glimpse of our fun times',
		description: 'Original placeholder scenes inspired by walks, school activations, and city storytelling sessions.',
	},
	gallery: [
		{
			location: 'East Coast',
			title: 'Joo Chiat Rain Walk',
			description: 'Pastel facades, five-foot ways, and conversations about change over time.',
			image: 'images/card-gallery.svg',
			imageAlt: 'Illustrated streetscape with shophouses and umbrellas.',
		},
		{
			location: 'Civic District',
			title: 'Civic Mile Briefing',
			description: 'A study stop focused on monuments, procession routes, and public memory.',
			image: 'images/card-media.svg',
			imageAlt: 'Illustrated civic district scene with note-taking visitors.',
		},
		{
			location: 'Workshop Session',
			title: 'Studio Prep Table',
			description: 'Maps, route cards, and prompts ready for a learning journey.',
			image: 'images/card-workshop.svg',
			imageAlt: 'Illustrated tabletop with maps and prompt cards.',
		},
		{
			location: 'Boat Quay',
			title: 'Riverfront Story Stop',
			description: 'Urban growth, trade routes, and public life along the water edge.',
			image: 'images/card-gallery.svg',
			imageAlt: 'Illustrated riverfront promenade with layered skyline forms.',
		},
		{
			location: 'Tanjong Pagar',
			title: 'Night Walk Notes',
			description: 'Evening signage, adaptive reuse, and the atmosphere of layered city life.',
			image: 'images/card-media.svg',
			imageAlt: 'Illustrated night streetscape with glowing signs.',
		},
		{
			location: 'Learning Journey',
			title: 'School Discovery Loop',
			description: 'Students mapping clues, surfaces, and urban transitions on site.',
			image: 'images/card-walks.svg',
			imageAlt: 'Illustrated student group with clipboards on a guided city walk.',
		},
	],
	contact: {
		eyebrow: 'Contact Us',
		title: 'Interested in collaborations? I am all ears.',
		description:
			'If you are planning a walk, workshop, campaign, school activation, or heritage-led launch, this prototype is already set up to point visitors toward a clear next step.',
		cta: {
			label: "Let's Talk",
			href: 'mailto:hello@urbanistsingapore.studio' as const,
		},
		methods: [
			{
				label: 'Email',
				value: 'hello@urbanistsingapore.studio',
				href: 'mailto:hello@urbanistsingapore.studio',
			},
			{
				label: 'Instagram',
				value: '@urbanist.sg.studio',
				href: 'https://instagram.com/urbanist.sg.studio',
			},
			{
				label: 'TikTok',
				value: '@urbanist.sg.walks',
				href: 'https://tiktok.com/@urbanist.sg.walks',
			},
			{
				label: 'Location',
				value: 'Singapore',
				href: '#home',
			},
		] satisfies ContactMethod[],
	},
} as const;
