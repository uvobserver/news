// The 2026 Year in Review landing page (/year-in-review/), and the first-visit hand-off from the homepage.
// Page images and the PDF are cut from the Dec 17 Valley News spreads file (single pages, reading order).

export const YIR = {
  path: '/year-in-review/',
  /** Issue name and date as printed on the front page strip. */
  title: '2026 Year in Review',
  issueDate: 'Winter 2026–27',
  pdf: '/year-in-review/uv-observer-2026-year-in-review.pdf',
  ogImage: '/year-in-review/og.jpg',
  pages: [
    { label: 'Front page', src: '/year-in-review/page-1' },
    { label: 'Page 2', src: '/year-in-review/page-2' },
    { label: 'Page 3', src: '/year-in-review/page-3' },
    { label: 'Back page', src: '/year-in-review/page-4' },
  ],
  /**
   * Homepage hand-off: a reader's first visit to the homepage goes to the landing page, once per browser.
   * Set `landing` to false to turn it off. Bump `storageKey` to show a future issue to everyone again.
   */
  landing: true,
  storageKey: 'uvo-landing-2026-yir',
  /** Link beside the masthead on every page, one entry per line (as on the printed front page). */
  navLabel: ['2026 Year', 'In Review'],
  /** Button and link labels on the landing page (placeholders; reword freely). */
  labels: {
    enter: 'Continue to uvobserver.com',
    pdf: 'Download the PDF',
    zoom: 'Open full size',
  },
} as const;
