// In Print page content. Edit here; the page and map update on the next build.

export type DistributionBox = {
  /** Where the box is, as readers would say it (e.g. "Dan & Whit's"). */
  name: string;
  street: string;
  town: string;
  state: 'VT' | 'NH';
  zip: string;
  /** Optional. When omitted, the build looks the address up on OpenStreetMap (see lib/geocode.ts). */
  lat?: number;
  lng?: number;
  note?: string;
};

/** Red UVO distribution boxes. */
export const DISTRIBUTION_BOXES: DistributionBox[] = [
  { name: "Dan & Whit's", street: '319 Main Street', town: 'Norwich', state: 'VT', zip: '05055' },
  { name: "Lucky's Coffee Garage", street: '1 North Park Street', town: 'Lebanon', state: 'NH', zip: '03766' },
  { name: 'Standard Company Tattoo', street: '59 North Main Street', town: 'White River Junction', state: 'VT', zip: '05001' },
  { name: '57 Main Street', street: '57 Main Street', town: 'West Lebanon', state: 'NH', zip: '03784' },
];

/** Photos of boxes in the wild, shown as a strip under the In Print intro. */
export const BOX_PHOTOS: { src: string; caption: string; alt: string }[] = [
  { src: '/assets/boxes/dan-and-whits.jpg', caption: "Dan & Whit's, Norwich", alt: "Red UV Observer box outside Dan & Whit's in Norwich" },
  { src: '/assets/boxes/luckys-coffee-garage.jpg', caption: "Lucky's Coffee Garage, Lebanon", alt: "Red UV Observer box outside Lucky's Coffee Garage in Lebanon" },
  { src: '/assets/boxes/standard-company-tattoo.jpg', caption: 'Standard Company Tattoo, White River Jct.', alt: 'Red UV Observer box outside Standard Company Tattoo in White River Junction' },
  { src: '/assets/boxes/57-main-street.jpg', caption: '57 Main Street, West Leb', alt: 'White UV Observer box by the fence at 57 Main Street in West Lebanon' },
];

export type PrintEdition = {
  title: string;
  /** Edition name printed on the front page strip (e.g. "City Edition"). */
  edition?: string;
  /** ISO date of the issue. */
  date: string;
  /** Link to a PDF of the issue (files live in /public/print). */
  pdf?: string;
  /** Cover image under /public. */
  cover?: string;
  pages?: number;
  /**
   * Headlines in this issue, as they appear on the site (case and punctuation don't need to match).
   * The first is the lead story on the homepage. Stories in the current issue are free to read;
   * every other story is part of the pay-if-you-want archive.
   */
  stories?: string[];
};

export const PRINT_EDITIONS: PrintEdition[] = [
  {
    title: 'UV Observer Print Edition', edition: 'City Edition', date: '2025-04-01', pages: 4,
    pdf: '/print/uv-observer-2025-04-01.pdf', cover: '/assets/print/cover-2025-04-01.jpg',
    stories: [
      "City Determines How To Use Common Sense",
      "Both Lanes Of Rapidly Merging Traffic Confident That Yield Sign Is Meant For Other Lane",
      "Miracle Mile Neither Miracle Nor Mile",
      "MONTESSORI DRIVERS’ ED SCHOOL ENCOURAGES STUDENTS TO FIND THEIR OWN RULES OF THE ROAD; FOUR DEAD",
      "Regional Labor Shortage Leaves Horny Housewives Waiting Months For Pool Boy, Pizza Delivery Guy",
      "Closure Of Lyme-Thetford Bridge To Prove If Lyme Residents Can Really Walk On Water",
      "Coffee Place Doesn't Open Until 9am",
      "Solar Panel Approval Process Requires Four Trees Worth Of Paperwork",
      "Entire Ramunto’s Full Of Dads Whose Wives Are Out Of Town",
      "Email Finds Man Well, As Hoped",
      "Town’s Internet Commenters Convene To Form A More Perfect Local Government",
      "City Rules City Rules Rule City",
      "Planning Department Cites Frank Lloyd Wright's Fallingwater For Improper Setback From Wetland",
      "Man Going To Be Late Because Every Asshole In Front Of Him Insisting On Driving Speed Limit",
      "VTrans, NH DOT Issue Joint Guidance On How To Safely Cut Off Out-of-State Drivers Who Think They Own The Whole Goddamn Road",
      "Employee Who Gets Paid By Taxpayers Whether They Do Their Job Or Not Can’t Believe You’re Frustrated By The Actions They Took To Prevent Your Business From Succeeding",
      "New Mental Health Drive-Thru Clinic Offers A Pillow You Can Scream Into For $5 On The Way To Work",
      "Dad Still Calls It Foodstop",
      "DHMC Study: Norwich Citizens Suffer Highest Rates Of Arthritis Due To Excessive Hand-Wringing",
      "Townspeople Object To New Town Manager Being Paid Enough To Put Up With Them",
      "Lesser Grocery Store Has Better Snacks",
      "Local Pharmacist Keeps Condoms Behind Counter So She Can Keep Tabs On Who Fuckin’",
      "Planning Department Chagrined To Admit They Designed $4 Million Roundabout Upside Down",
      "Traditional Cuisine Of New Jersey Diaspora Opens Next To Vape Shop",
      "Mom Out Of Very Specific Dairy Product Only She Likes",
      "Scientists No Closer To Determining Correct Quantity Of Pizza For Large Group",
      "Blundstone Renews Exclusive Shoe Deal With Vermonty Moms",
      "Unsuspecting Parents Never Thought Their Child Would Get Hooked On Trombone",
      "Weathervane Seagulls, New Carwash Form Symbiotic Relationship",
      "“Live Free Or Die” State Can Not Figure Out How To Regulate Non-Deadly Drug",
      "Planning Department Struggling To Solve Housing Crisis It Caused",
      "Town Planners Experiment With New Way To Make Traffic Worse",
      "Man About To Drive Over Ledyard Bridge Will Have To Call You Right Back",
      "Antique People Attend Antique Show",
      "Take-out Food Buckled Into Car Seat With More Care Than Child",
      "Improved Crosswalk Helps Dartmouth Students Learn To Expect Society To Yield To Them",
      "Hartford Finally Paints New Bike Lane In Middle Of I-89",
      "Man Who Needs To Get Stoned, Get Windshield Fixed, Can’t Believe His Luck",
      "Car Secretly Likes It When You Rub Wet Fingertip On Its Backup Camera",
      "New Law Would Legalize Throwing Rocks Smaller Than A Nickel At Cybertruck",
      "Dog Listserv’d For Being Dog",
      "Yelp Ranks Day-Old Sushi From A Gas Station As 7th Best Lunch Option In Upper Valley",
      "City Officials Successfully Defend City From Proposed Improvement",
      "Whataboutism Village Residential Development Opens After Eleven Years Of Community Input, Planning Approvals, And Administrative Delays",
      "Meditation Taking Too Fucking Long",
      "DIRECT DESCENDANT OF THE BIGGEST ASSHOLE ABOARD THE MAYFLOWER OPPOSED TO IMMIGRATION",
      "City That Depends Almost Entirely Upon Property Taxes To Fund City Budget Takes Weird Pride In Making It Hard To Grow Tax Base",
      "Dartmouth Health CEO Wonders Aloud If They Could Save Money By Cutting Entire Anesthesiology Department",
    ],
  },
  { title: 'UV Observer Print Edition', date: '2023-04-01', pages: 4, pdf: '/print/uv-observer-2023-04-01.pdf', cover: '/assets/print/cover-2023-04-01.jpg' },
];

/**
 * The issue the homepage leads with: the newest edition that has a story list.
 * To switch to a new issue, add it to the top of PRINT_EDITIONS with its `stories`.
 */
export const CURRENT_ISSUE: PrintEdition = PRINT_EDITIONS.find(e => e.stories?.length) ?? PRINT_EDITIONS[0];

/** Initial map view: the Upper Valley, centered between Lebanon, Hanover and White River Junction. */
export const UPPER_VALLEY_VIEW = { lat: 43.66, lng: -72.28, zoom: 11 };
