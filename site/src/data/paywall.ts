// Pay-if-you-want archive gate. Everything a reader sees on the gate is set here.
//
// How it works (honor system, no logins):
// - Stories in the current issue, everything posted since it, and the homepage's seasonal picks are free.
// - Any other story counts against a meter of FREE_ARCHIVE_STORIES per FREE_WINDOW_DAYS, kept in the
//   reader's browser. After that, the gate appears.
// - The archive list shows the first ARCHIVE_PREVIEW_COUNT stories; the rest are blurred behind the gate.
// - Paying (Stripe) or pressing the free button unlocks the whole archive in that browser.
// Story pages still carry their full content in the HTML, so search engines and shared links keep working.

/**
 * Stripe Payment Link with "Let customers choose what to pay" turned on.
 * In Stripe: Payment Links → New → Product: "UV Observer Archive" → Pricing: Customers choose what to pay.
 * Under "After payment" choose "Don't show confirmation page" and redirect to:
 *   https://www.uvobserver.com/?archive=paid
 * Paste the link (https://buy.stripe.com/...) here. While it is empty the pay button shows as unavailable.
 */
export const STRIPE_PAY_WHAT_YOU_WANT_URL = '';

export const FREE_ARCHIVE_STORIES = 3;
export const FREE_WINDOW_DAYS = 30;
export const ARCHIVE_PREVIEW_COUNT = 12;

/**
 * Reader-facing text. The free button is Chet's wording; the rest are placeholder lines
 * to be replaced with his own.
 */
export const PAYWALL_COPY = {
  kicker: 'The Archive',
  /** Placeholder. */
  headline: 'The archive is pay-if-you-want.',
  /** Placeholder. Shown on a story page once the free stories are used up. */
  storyBody: `You've read your ${FREE_ARCHIVE_STORIES} free archive stories this month. Pay what you want for the whole archive, or don't.`,
  /** Placeholder. Shown on the archive pages. */
  archiveBody: 'The current issue is free. Pay what you want for everything else, or don’t.',
  payButton: 'Pay what you want',
  payUnavailable: 'Payment link coming soon',
  freeButton: 'READ FOR FREE WITH SELF-DETERMINED LEVEL OF GUILT',
  emailLabel: 'Get new issues by email (optional)',
  emailButton: 'Subscribe',
  emailDone: "You're on the list.",
  backLink: '← Back to the current issue',
  /** Small note on a metered story; {n} and {total} are filled in. */
  meter: 'Free archive story {n} of {total} this month.',
};
