/*
 * All business facts below come from simonlawpc.com (reviewed November 2026).
 * Verify with the firm before publishing; see README.md for open items.
 */
const BASE = 'https://simonlawpc.com';
export const url = (path) => `${BASE}${path}`;

export const firm = {
  name: 'Simon Law',
  legalName: 'Simon Law PC',
  tagline: 'Where Cases Become Causes',
  founded: 2001,
  email: 'info@simonlawpc.com',
  phone: '(314) 241-2929',
  tel: 'tel:+13142412929',
  spanishPhone: '(314) 934-2146',
  spanishTel: 'tel:+13149342146',
};

export const offices = [
  {
    city: 'St. Louis',
    note: 'Headquarters',
    street: '1001 Highlands Plaza Dr., Suite 300',
    region: 'St. Louis, MO 63110',
    phone: '(314) 241-2929',
    tel: 'tel:+13142412929',
    map: 'https://www.google.com/maps/dir/?api=1&destination=1001+Highlands+Plaza+Dr+St+Louis+MO+63110',
    page: url('/contact-us/st-louis/'),
  },
  {
    city: 'Kansas City',
    note: 'Broadway',
    street: '3145 Broadway Blvd.',
    region: 'Kansas City, MO 64111',
    phone: '(816) 447-3499',
    tel: 'tel:+18164473499',
    map: 'https://www.google.com/maps/dir/?api=1&destination=3145+Broadway+Kansas+City+MO+64111',
    page: url('/contact-us/kansas-city/'),
  },
];

export const nav = [
  { label: 'Results', href: '#results' },
  { label: 'Practice', href: '#practice' },
  { label: 'The Firm', href: '#firm' },
  { label: 'Attorneys', href: '#attorneys' },
  { label: 'Clients', href: '#clients' },
];

export const sitemap = [
  {
    title: 'The Firm',
    links: [
      ['About', '/about/'],
      ['Honors & Awards', '/about/honors-awards/'],
      ['Testimonials', '/about/testimonials/'],
      ['Community Involvement', '/about/community-involvement/'],
      ['Contingency Fees', '/about/contingency-fees/'],
    ],
  },
  {
    title: 'Resources',
    links: [
      ['FAQ', '/faqs/'],
      ['Videos', '/about/videos/'],
      ['Podcasts', '/podcasts/'],
      ['Blog', '/blog/'],
      ['Newsroom', '/newsroom/'],
      ['Show Me Something Good', '/show-me-something-good/'],
    ],
  },
  {
    title: 'Contact',
    links: [
      ['Contact Us', '/contact-us/'],
      ['St. Louis', '/contact-us/st-louis/'],
      ['Kansas City', '/contact-us/kansas-city/'],
      ['Referring Attorneys', '/referring-attorneys/'],
      ['Español', '/es/'],
    ],
  },
];

export const verdicts = [
  {
    amount: '$745',
    type: 'Product liability verdict',
    title: 'The nitrous oxide trade',
    story:
      'A jury awarded $745 million to the family of Marissa Politte for her wrongful death after a car crash caused by a driver who had been “huffing” fumes from Whip-It! nitrous oxide dispensers, distributed as an inhalant by United Brands to smoke and head shops.',
    href: url('/results/jury-holds-nitrous-oxide-distributor-liable-for-conspiring-to-market-and-distribute-inhalant-drugs-745-million-verdict/'),
  },
  {
    amount: '$535',
    type: 'Personal injury verdict',
    title: 'A treatment center that failed a child',
    story:
      'A jury awarded $535 million to a girl raped at age 13 at a psychiatric treatment center. At the time, male and female patients were housed on the same floor without barriers or heightened monitoring, and she was placed in a room next to her attacker.',
    href: url('/results/535-million-jury-finds-against-defendant-behavioral-health-facility-for-failing-to-prevent-sexual-assault/'),
  },
  {
    amount: '$462',
    type: 'Personal injury verdict',
    title: 'The guard that should have held',
    story:
      'A jury rendered a $462 million verdict against a trailer manufacturer for the deaths of two young fathers in an underride crash. The manufacturer ignored warnings about the failures of its rear impact guards, which should prevent such accidents.',
    href: url('/results/jury-renders-462-million-verdict-to-families-of-victims-of-fatal-truck-underride-crash/'),
  },
  {
    amount: '$109',
    type: 'Business litigation verdict',
    title: 'A supplier’s promise, and the parking lots that failed',
    story:
      'A jury returned a $109 million verdict for a small business after Simon Law proved its supplier misrepresented the quality of building materials, causing several parking lots to later fail. The award covered lost profits and repaving costs, plus more than $108 million in punitive damages.',
    href: url('/results/109-million-verdict-supplier-misrepresentation/'),
  },
];

export const moreVerdicts = [
  { amount: '$105M', type: 'Product liability verdict', title: 'Dorman v. Bridgestone/Firestone' },
  { amount: '$55.4M', type: 'Business litigation verdict', title: 'Shareholder derivative suit, St. Louis County' },
];

export const confidential = [
  ['$32M', 'Class action settlement'],
  ['$29M', 'Sexual assault (hotel) verdict'],
  ['$25M', 'Trucking litigation settlement'],
  ['$20M', 'Premises liability settlement'],
  ['$15M', 'Defective product settlement'],
  ['$15M', 'Medical malpractice settlement'],
  ['$13M', 'Patent infringement verdict'],
  ['$13M', 'Class action settlement'],
  ['$12.45M', 'Premises liability verdict'],
];

export const practices = [
  { name: 'Personal Injury', img: 'pa-injury', path: '/personal-injury/', text: 'Accidents can change lives in an instant. We help you recover physically, financially and emotionally after harm caused by someone else’s negligence.' },
  { name: 'Trucking Accidents', img: 'pa-truck', path: '/personal-injury/trucking-accidents/', text: 'Commercial truck collisions are devastating. We fight to hold negligent drivers and companies accountable.' },
  { name: 'Car Accidents', img: 'pa-car', path: '/personal-injury/car-accidents/', text: 'Medical bills, lost wages and stress follow a crash. We pursue the compensation you need to move forward.' },
  { name: 'Medical Malpractice', img: 'pa-medical', path: '/medical-malpractice/', text: 'When a medical professional’s mistake causes harm, we guide you through the process and fight for justice.' },
  { name: 'Birth Injury', img: 'pa-birth', path: '/medical-malpractice/birth-injury/', text: 'We help families seek answers, accountability and the resources needed for their child’s future.' },
  { name: 'Defective Products', img: 'pa-products', path: '/defective-products/', text: 'You trust everyday products to be safe. We hold manufacturers and sellers responsible when they are not.' },
  { name: 'Premises Liability', img: 'pa-premises', path: '/personal-injury/premises-liability/', text: 'Property owners have a duty to keep you safe. Unsafe conditions and poor security have consequences.' },
  { name: 'Sexual Assault & Rape', img: 'pa-assault', path: '/sexual-assault/', text: 'Survivors deserve compassionate support and strong advocacy. We fight to protect your rights.' },
  { name: 'Qui Tam Whistleblower', img: 'pa-quitam', path: '/qui-tam-whistleblower/', text: 'Witnessed fraud against the government? We protect whistleblowers and guide qui tam claims.' },
  { name: 'Intellectual Property', img: 'pa-ip', path: '/business-litigation/intellectual-property/', text: 'We represent businesses and individuals in disputes involving patents, trademarks, copyrights and other IP.' },
  { name: 'Business Litigation', img: 'pa-business', path: '/business-litigation/', text: 'Clear guidance and strong advocacy when a dispute threatens your company.' },
  // The source site's one-line summary describes defence work, so it is not reused here.
  { name: 'Class Action', img: 'pa-class', path: '/class-action/', text: 'Claims brought together on behalf of people and businesses affected by the same conduct.' },
];

export const alsoPractices = [
  ['Dangerous Drugs & Products', '/dangerous-drugs-products/'],
  ['Insurance Disputes', '/insurance-disputes/'],
  ['Negligent Security', '/negligent-security/'],
  ['Mass Torts', '/mass-torts/'],
];

export const attorneys = [
  ['John G. Simon', 'john-simon', 'john-g-simon', 'Managing Partner · Injury & business litigation'],
  ['Anthony G. Simon', 'anthony-simon', 'anthony-g-simon', 'Business litigation & IP'],
  ['Timothy M. Cronin', 'cronin', 'timothy-m-cronin', 'Personal injury trials'],
  ['Kevin M. Carnie Jr.', 'carnie', 'kevin-m-carnie-jr', 'Injury & business litigation'],
  ['Johnny M. Simon', 'johnny-simon', 'johnny-m-simon', 'People & business advocacy'],
  ['Elizabeth S. Lenivy', 'lenivy', 'elizabeth-s-lenivy', 'Medical malpractice & products'],
  ['Mary Simon', 'mary-simon', 'mary-simon', 'Birth injury & malpractice'],
  ['Patrick R. McPhail', 'mcphail', 'patrick-mcphail', 'Injury advocacy'],
  ['Elizabeth C. McNulty', 'mcnulty', 'elizabeth-c-mcnulty', 'Products & class actions'],
  ['Jared L. Waldhoff', 'waldhoff', 'jared-waldhoff', 'Individuals & small business'],
  ['Jeremiah (Jer) W. Nixon', 'nixon', 'jeremiah-jer-w-nixon', 'Business & class actions'],
  ['Nathan S. Perlmutter', 'perlmutter', 'nathan-s-perlmutter', 'Injury & medical malpractice'],
  ['Katie St. John', 'st-john', 'katie-st-john', 'Plaintiffs’ injury litigation'],
  ['Bret Sullivan', 'sullivan', 'bret-sullivan', 'People & business advocacy'],
  ['Sydney Marino', 'marino', 'sydney-marino', 'Catastrophic injury & products'],
  ['Tom J. Sarna', 'sarna', 'tom-j-sarna', 'Trucking, products & civil rights'],
].map(([name, img, slug, focus]) => ({ name, img, focus, href: url(`/meet-our-attorneys/${slug}/`) }));

export const voices = [
  { name: 'Janae Edmondson', role: 'Client family', img: 'voice-janae', video: '1111450108', text: 'How Simon Law helped the Edmondson family after a horrific pedestrian accident in which an aspiring volleyball player lost both of her legs.' },
  { name: 'Jason Politte', role: 'Client family', img: 'voice-jason', video: '1009923901', text: 'After Marissa Politte was killed by a driver huffing nitrous oxide, an attorney told her parents Simon Law was the firm to hold an underground industry accountable.' },
  { name: 'Chris Peterson', role: 'Client', img: 'voice-chris', video: '1211556618', text: 'Chris shares his experience with the firm.' },
  { name: 'Michelle Wilson', role: 'Client', img: 'voice-michelle', video: '1181334663', text: 'Why Michelle recommends Simon Law to anyone in need of a personal injury attorney.' },
  { name: 'Rudy Telscher', role: 'Partner firm · Husch Blackwell', img: 'voice-rudy', video: '1027446450?h=e59b401435', open: true, text: 'Why Simon Law is Rudy’s first call when Husch Blackwell is looking for a partner in an IP litigation case.' },
  { name: 'Kenny Powell', role: 'Co-counsel', img: 'voice-kenny', video: '731827226', text: 'A personal injury referral for Kenny’s father grew into a friendship and a working relationship.' },
  { name: 'Jesus Ituarte', role: 'Co-counsel & referring attorney', img: 'voice-jesus', video: '359102369', text: 'Why Jesus recommends the firm to prospective clients and other attorneys.' },
  { name: 'Elizabeth Ituarte', role: 'Co-counsel', img: 'voice-elizabeth', video: '359102327', text: 'On looking beyond the first issue to uncover a much larger problem.' },
];

export const welcomeVideo = { id: '1116896979', title: 'John G. Simon welcomes you to Simon Law', poster: 'hero', watch: url('/') };

export const rankings = [
  ['National · Tier 2', ['Mass Tort Litigation / Class Actions – Plaintiffs']],
  ['St. Louis · Tier 1', ['Commercial Litigation', 'Ethics & Professional Responsibility Law', 'Litigation – Intellectual Property', 'Litigation – Patent', 'Mass Tort Litigation / Class Actions – Plaintiffs', 'Medical Malpractice Law – Plaintiffs', 'Personal Injury Litigation – Plaintiffs', 'Product Liability Litigation – Plaintiffs']],
  ['St. Louis · Tier 2', ['Business Organizations (incl. LLCs & Partnerships)', 'Litigation – Antitrust']],
  ['St. Louis · Tier 3', ['Bet-the-Company Litigation', 'Civil Rights Law']],
];

export const podcasts = [
  { name: 'The Jury Is Out', img: 'pod-jury', path: '/shows/the-jury-is-out/', text: 'Insight and mentorship for trial attorneys on client relations, trial skills and firm management.' },
  { name: 'Heels in the Courtroom', img: 'pod-heels', path: '/shows/heels-in-the-court-room/', text: 'The firm’s female trial attorneys on mentoring, community and being your best in every part of life.' },
  { name: 'The Case Doctors', img: 'pod-doctors', path: '/shows/the-case-doctors/', text: 'John G. Simon and Alvin Wolff answer real legal questions submitted by fellow attorneys.' },
];

export const community = [
  ['Legal Services of Eastern Missouri', 'Fundraising legal seminars since 2005 for free civil legal services to low-income Missourians.'],
  ['Voices for Vets', 'Co-founded with Simmons Hanly Conroy: pro bono help for veterans seeking nonviolent conviction expungements.'],
  ['ACCESS Academies', 'Tutoring, counseling and mentoring for middle school and high school graduates.'],
];

export const caseTypes = ['Personal Injury', 'Medical Malpractice', 'Product Liability', 'Premises Liability', 'Sexual Assault', 'Business Litigation', 'Intellectual Property Infringement', 'Class Action', 'Qui Tam Whistleblower', 'Attorney Referral', 'Other'];

export const sources = ['Google / Online Search', 'Social Media', 'Attorney Referral', 'Relative / Friend', 'Previous Client', 'Super Lawyers / FindLaw', 'Podcast', 'Other'];

export const socials = [
  ['Facebook', 'https://www.facebook.com/simonlawstl/'],
  ['Instagram', 'https://www.instagram.com/simonlawstl/'],
  ['X', 'https://x.com/SimonLawFirmSTL'],
  ['LinkedIn', 'https://www.linkedin.com/company/the-simon-law-firm'],
];

export const legal = [
  ['Privacy Policy', '/privacy-policy/'],
  ['Accessibility Statement', '/accessibility-statement/'],
  ['Cookie Declaration', '/cookie-declaration/'],
  ['Website Disclaimer', '/website-disclaimer/'],
];

export const disclaimer =
  'The information on this website is for general information purposes only. Nothing on this site should be taken as legal advice for any individual case or situation. This information is not intended to create, and receipt or viewing does not create, an attorney-client relationship. The choice of lawyer is an important decision and should not be based solely upon advertisements. The verdict or settlement of your own case will depend upon its particular facts. Past results afford no guarantee of future results. Every case is different and must be judged on its own merits. The cases reported on this website are not meant to cause any unjustified expectations regarding the merits of your own claim.';
