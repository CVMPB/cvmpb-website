export const event = {
  edition: '8th Annual',
  name: "Chino Valley Mayor's Prayer Breakfast",
  theme: 'In God We Trust',
  dateLabel: 'Tuesday, March 2, 2027',
  dateShort: 'Mar 2',
  startISO: '2027-03-02T05:45:00-08:00',
  venue: 'NFI Building',
  address: '14701 Yorba Ave, Chino, CA 91710',
  doors: '5:45 a.m.',
  program: '7:00 to 8:30 a.m.',
  ticket: '$45',
  guests: 1000,
  regfox: 'https://cvmpb.regfox.com/2027-chino-valley-mayor-prayer-breakfast',
  contact: 'cvmayorsbreakfast@gmail.com',
};

export const speaker = {
  name: 'Bob Goff',
  tagline: 'Self-proclaimed recovering lawyer, Honorary Consul to Uganda, speaker, writer and chief balloon-inflator.',
  meet: 'Bob spent decades as an attorney, trying to figure out how to live a whimsical, impactful life. These days, he calls himself a \u201crecovering lawyer\u201d.',
  know: [
    'After practicing law for 25 years, then becoming the Honorary Consul to Uganda, he gave up his law firm to pursue writing and speaking full time. The best part has been connecting with so many people who are on a terrific adventure as well.',
    'Bob is the author of the newly released New York Times best-seller, Undistracted as well as the NYT bestselling books Love Does, Everybody Always, and Dream Big. He is the Honorary Consul to the Republic of Uganda, an attorney, and the founder of Love Does\u2014a nonprofit human rights organization operating in India, Uganda, Nepal, Somalia, Afghanistan, USA, Congo and Dominican Republic. He\u2019s a lover of balloons, cake pops, and helping people pursue their big dreams.',
    'You can typically find Bob writing and taking calls from his boat, welcoming people to his Southern California retreat center\u2013 The Oaks, or at an event speaking. Bob\u2019s greatest ambitions in life are to love others, do stuff, and, most importantly, to hold hands with his wife, Sweet Maria Goff, and spend time with their amazing kids.',
  ],
};

export const sponsorTiers = [
  { tier: 'Premium', items: [{ name: 'Kake Kreations', logo: 'kake-kreations', url: 'https://www.kakekreations.com/' }] },
  { tier: 'Platinum', items: [
    { name: 'Lillestrand Leadership Consulting', logo: 'lillestrand', url: 'http://www.lillestrand.com' },
    { name: 'America\u2019s Christian Credit Union', logo: 'accu', url: 'https://americaschristiancu.com' },
    { name: 'Chino Valley Fire District', logo: 'fire-district', url: 'https://chinovalleyfire.org/' },
    { name: 'Farmers Insurance, Peter Pirritano', logo: 'farmers', url: 'https://agents.farmers.com/ca/hacienda-hts/peter-pirritano/' },
  ] },
  { tier: 'Gold', items: [
    { name: 'The Yireh Church', logo: 'yireh-church' },
    { name: 'Steve Elie, Inland Empire Utilities Agency', logo: 'steve-elie' },
    { name: 'Majestic Realty', logo: 'majestic', url: 'https://www.majesticrealty.com/' },
    { name: 'Salem Christian Homes', logo: 'salem', url: 'https://www.salemchristianhomes.org/' },
    { name: 'Los Serranos Golf Club', logo: 'los-serranos', url: 'https://losserranoscountryclub.com/' },
    { name: 'Good Shephard Presbyterian Church', logo: 'good-shephard', url: 'https://www.gspcem.net/' },
  ] },
  { tier: 'Silver', items: [{ name: 'River\u2019s Edge Ranch', logo: 'rivers-edge', url: 'https://www.theriversedgeranch.org/' }] },
] as { tier: string; items: { name: string; logo?: string; url?: string }[] }[];

export const inKindSponsors = [
  { name: 'NFI Industries', logo: 'nfi', url: 'https://www.nfiindustries.com' },
  { name: 'The Epoch Times', logo: 'epoch-times', url: 'https://www.theepochtimes.com' },
  { name: 'KBRITE Radio', logo: 'kbrite', url: 'https://www.kbriteradio.com' },
  { name: 'Productive IT Solutions', logo: 'productive-it', url: 'https://www.productiveitsolutions.com' },
  { name: 'Bobby and Brenda Maleskey Realtors', logo: 'maleskey', url: 'https://www.bobbyandbrenda.realtor' },
  { name: 'Levasis', logo: 'levasis', url: 'https://www.levasis.org' },
  { name: 'The Lockman Foundation', logo: 'lockman', url: 'https://www.lockman.org' },
  { name: 'Boys Republic', logo: 'boys-republic', url: 'https://www.boysrepublic.org' },
  { name: 'Chino Valley Chamber of Commerce', logo: 'chamber', url: 'https://www.chinovalleychamber.com' },
];

export const sponsorshipLevels = [
  { name: 'Titanium', price: '$10,000', perks: ['20 free tickets', 'Priority table closest to the stage', 'Largest logo on program and invitation', 'Name on event banner with the largest logo size', 'Sign on your tables', 'Social media exposure', 'Logo on event screen scrolling 1 hour before the event', 'Company logo on the website for a year'] },
  { name: 'Premium', price: '$5,200', perks: ['10 free tickets', 'Priority table closest to the stage', 'Second largest logo on program and invitation', 'Name on event banner with the second largest logo size', 'Sign on your table', 'Social media exposure', 'Logo on event screen scrolling 1 hour before the event', 'Company logo on the website for a year'] },
  { name: 'Platinum', price: '$2,700', perks: ['10 free tickets', 'Priority table close to the stage (3rd category)', 'Logo on program and invitation', 'Name on event banners with the third largest logo size', 'Sign on your table', 'Social media exposure', 'Logo on event screen scrolling 1 hour before the event', 'Company logo on the website for a year'] },
  { name: 'Gold', price: '$1,350', perks: ['8 free tickets', 'Priority table close to the stage (4th category)', 'Logo on program and invitation', 'Name on event banners', 'Sign on your table', 'Social media exposure', 'Logo on event screen scrolling 1 hour before the event', 'Company logo on the website for a year'] },
  { name: 'Silver', price: '$650', perks: ['4 free tickets', 'Logo on program and invitation', 'Name listed on event banner', 'Sign on your table', 'Social media exposure', 'Logo on event screen scrolling 1 hour before the event', 'Company logo on the website for a year'] },
  { name: 'Table', price: '$400', perks: ['10 free tickets', 'Sign at your table', 'Take home the centerpiece', 'Name on a poster listing all table sponsors'] },
];
