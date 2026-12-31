/**
 * The questions every enquiry is asked.
 *
 * The contact form and the site assistant both use these labels, so a visitor
 * meets the same wording on either route. The Privacy Statement describes an
 * enquiry as a name, a work email, an optional company, a purpose, and a brief
 * summary.
 */
export const QUESTIONS = {
  objective: 'What are you looking to achieve?',
  existing: 'Brief summary of the goal or problem',
} as const;

/** Contact-form purpose options, in the order the 24 December 2026 guide lists them. */
export const PURPOSE_OPTIONS = [
  'Explore a business or technology opportunity',
  'Build software, a website or app',
  'Improve or connect existing systems',
  'Automate a business workflow or AI agent',
  'Request a private demo',
  'Ongoing support & security',
] as const;

export const DEMO_PURPOSE = 'Request a private demo';
