export type Audience = 'Individuals' | 'Organisations';

export interface AgendaDay {
	day: string;
	title: string;
	description: string;
}

export interface Workshop {
	slug: string;
	title: string;
	audience: Audience[];
	intro: string;
	description: string;
	hidden?: boolean;
	agenda?: AgendaDay[];
	outcomes?: string[];
}

export const WORKSHOPS: Workshop[] = [
	{
		slug: 'mental-health-first-aid',
		title: 'Mental Health First Aid',
		audience: ['Organisations'],
		intro: 'An accredited course teaching people how to recognise and respond to mental health crises.',
		description:
			'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
		hidden: true,
	},
	{
		slug: 'rhythm2recovery',
		title: 'Rhythm2Recovery',
		audience: ['Individuals', 'Organisations'],
		intro: 'A rhythm and drumming-based group program supporting recovery and connection.',
		description:
			'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
		hidden: true,
	},
	{
		slug: 'mindfulness-based-stress-reduction',
		title: 'Mindfulness-Based Stress Reduction',
		audience: ['Individuals'],
		intro: 'An evidence-based program for managing stress, pain, and illness through mindfulness.',
		description:
			'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.',
		hidden: true,
	},
	{
		slug: 'designing-your-life',
		title: 'Designing Your Life',
		audience: ['Individuals'],
		intro: 'A practical workshop applying design thinking to building a life and career that fits.',
		description:
			'Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.',
		hidden: true,
	},
	{
		slug: 'the-healthy-executive',
		title: 'The Healthy Executive',
		audience: ['Organisations'],
		intro:
			'A workshop for leaders on sustaining performance without burning out, setting boundaries, and creating healthy leadership.',
		description:
			"We also look at the quality of information executives are receiving, the importance of open time, and the traps they can fall into.",
		hidden: true,
	},
	{
		slug: 'neurodivergence-and-inclusion-in-the-workplace',
		title: 'Neurodivergence and Inclusion in the Workplace',
		audience: ['Organisations'],
		intro: 'A practical workshop helping teams understand neurodivergence and build genuinely inclusive workplaces.',
		description:
			"We cover what neurodivergence actually means, where current workplace norms create unnecessary friction, and practical changes to communication, environment, and process that make work better for everyone — not just neurodivergent staff.",
	},
	{
		slug: 'policy-sprint',
		title: 'Policy Sprint',
		audience: ['Organisations'],
		intro:
			'A design sprint methodology applied to policy — turning a fuzzy problem into a tested solution in days, not months.',
		description:
			"Borrowed from design sprints used in product teams, a Policy Sprint takes a complex, fuzzy policy problem and compresses months of meetings and consultation into one focused week. Rather than workshopping ideas in the abstract for months, a small team maps the problem, generates and critiques real options, commits to a direction, builds a tangible prototype — a mock service, a draft program, a sample document — and tests it with the people it actually affects. You leave with evidence of what works, not just another slide deck.",
		agenda: [
			{
				day: 'Day 1',
				title: 'Map',
				description:
					"We define the problem, map the current policy landscape and who it touches, and talk to the experts already in the room. By the end of the day the team agrees on a single, specific target to focus the sprint on — rather than trying to solve everything at once.",
			},
			{
				day: 'Day 2',
				title: 'Sketch',
				description:
					"We look at how similar problems have been solved elsewhere — other jurisdictions, other sectors, adjacent programs — then each person sketches their own detailed solution on paper, independently, so quieter voices and bolder ideas get equal airtime.",
			},
			{
				day: 'Day 3',
				title: 'Decide',
				description:
					"We critique every sketch as a group, cluster the strongest ideas, and use a structured, low-ego decision process to commit to one direction. That direction gets turned into a storyboard: a step-by-step plan of exactly what we'll build and test.",
			},
			{
				day: 'Day 4',
				title: 'Prototype',
				description:
					"The team builds a realistic, hands-on prototype of the policy or program — a mock service, a draft document, a walk-through of the new process — convincing enough to get honest reactions, but built in a day, not a quarter.",
			},
			{
				day: 'Day 5',
				title: 'Test',
				description:
					"We test the prototype with the real people it's meant to serve — frontline staff, affected community members, delivery partners — and watch closely. We leave with direct evidence of what's working, what isn't, and what to change before a single dollar is committed.",
			},
		],
		outcomes: [
			"A direction that's been tested with real people, not just agreed on in a meeting room",
			"A tangible prototype you can show decision-makers, instead of a slide deck of options",
			"Early visibility of risks, objections, and unintended consequences, while they're still cheap to fix",
			"Alignment across the team on what we're doing and why, after sitting in the detail together",
			"A clear, evidenced case for what to build, pilot, or take to the next stage",
		],
		hidden: true,
	},
	{
		slug: 'custom-workshops',
		title: 'Custom Workshops',
		audience: ['Individuals', 'Organisations'],
		intro: "Don't see what you're after? Workshops tailored to your team or group's specific needs.",
		description:
			"I've designed workshops for Case Study Club, the Department of Education/Employment, and CASA.",
	},
];
