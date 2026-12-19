// All content is taken from the current touchwoodlifespaces.com website.
// Edit text here and every page updates.

export const company = {
  name: "Touchwood Lifespaces",
  promise: "Peaceful Living with Healthy Returns",
  intro:
    "Nature-inspired, passive-income homes in Igatpuri. We develop title-clear NA plots, resort plots, organic farms and nature-integrated spaces near Mumbai and Nashik.",
  vision:
    "To empower millions of lives through nature-inspired spaces that promise prosperity and peace of mind.",
  mission: "To make nature-inspired, thoughtful spaces accessible to all.",
  values: ["Sustainable", "Versatile", "Efficient", "Spacious", "Authentic", "Unique"],
  phones: ["+91 7030060922", "+91 7030292900", "+91 7030242400"],
  email: "invest@touchwoodlifespaces.com",
  corporateOffice:
    "Business Bay JITO, Office No. 12, 2nd Floor, Mumbai Naka, Matoshree Nagar, Nashik, Maharashtra",
  siteOffice: "Touchwood Bliss, Bhavali Dam Road, Bhagatwadi, Igatpuri, Nashik, Maharashtra",
  social: {
    Instagram: "https://www.instagram.com/touchwoodlifespaces/",
    Facebook: "https://www.facebook.com/touchwoodlifespaces",
    LinkedIn: "https://www.linkedin.com/in/touchwood-lifespaces-515834320/",
    YouTube: "https://www.youtube.com/@touchwoodlifespaces",
  },
};

export const nav = [
  { label: "About", href: "/about" },
  {
    label: "Projects",
    href: "/projects",
    children: [
      { label: "All projects", href: "/projects" },
      { label: "Completed", href: "/projects?status=completed" },
      { label: "Ongoing", href: "/projects?status=ongoing" },
      { label: "Upcoming", href: "/projects?status=upcoming" },
    ],
  },
  { label: "Hillnest", href: "/hillnest" },
  {
    label: "Invest",
    href: "/invest",
    children: [
      { label: "Invest in Nashik", href: "/invest#nashik" },
      { label: "Invest near Mumbai", href: "/invest#mumbai" },
      { label: "Naturesyde", href: "/naturesyde" },
      { label: "Why Igatpuri", href: "/why-igatpuri" },
    ],
  },
  { label: "Journal", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export const stats = [
  { value: "12+", label: "Years of experience" },
  { value: "25+", label: "Projects completed" },
  { value: "5+", label: "Ongoing developments" },
  { value: "1M", label: "Sq. ft. developed" },
  { value: "2M", label: "Sq. ft. under development" },
  { value: "2,400+", label: "Homes delivered" },
  { value: "1,200+", label: "Happy clients" },
  { value: "7", label: "Awards" },
];

export const whyUs = [
  { title: "Title-clear land", text: "Every property comes title-clear, with a title report going back to 1952." },
  { title: "A nature element in every project", text: "Each project is built around its own element: hill, river, farm, meadow, forest, lake." },
  { title: "Layouts designed for views", text: "Plans are drawn for efficiency and for the view from every plot." },
  { title: "A diversified land bank", text: "A wide land bank across Igatpuri and Nashik, in the growth corridors." },
  { title: "Owners of Touchwood Bliss", text: "India's first pure-veg nature retreat, with 8,000+ Google reviews and a 4.8 rating." },
  { title: "A view for a lifetime", text: "A uniform villa concept keeps the same nature view for a lifetime." },
  { title: "Climate-responsive design", text: "Designs adapted to the local climate and local resources." },
  { title: "End-to-end real estate", text: "From land to home to hosting, with a secured lifetime return on investment." },
];

export const nest = [
  { letter: "N", word: "Nature Integrated" },
  { letter: "E", word: "Environment Conscious" },
  { letter: "S", word: "Spacious" },
  { letter: "T", word: "Thoughtful" },
];

export const audiences = [
  "Land owners",
  "Developers",
  "Builders",
  "Real estate partners",
  "Channel partners",
  "Hospitality",
];

// element = the nature element drawn in the project's line illustration
export const projects = [
  {
    slug: "campsyde",
    type: "resort",
    name: "Campsyde",
    status: "completed",
    element: "camp",
    tagline: "Glamour meets camping",
    location: "Touchwood Bliss, Igatpuri",
    landmark: "Near Bhavali Dam",
    highway: "4 km",
    description:
      "Luxury tents arranged in a circle, each with an attached bathroom with hot and cold showers and a dressing area. Every tent looks out to the mountains and the sunset, with large lawns for play and outdoor activities.",
    features: ["Luxury tents", "Attached bathrooms", "Hot and cold showers", "Dressing area", "Large lawns", "Outdoor activities"],
  },
  {
    slug: "mountainsyde",
    type: "villas",
    name: "Mountainsyde",
    status: "completed",
    element: "mountain",
    tagline: "European aesthetics meet Indian soul",
    location: "Touchwood Bliss, Igatpuri",
    landmark: "Near Bhavali Dam",
    highway: "4 km",
    description:
      "Mountain villas built around an open-to-sky courtyard that brings nature into the living space. Deep verandahs let you enjoy every season and every kind of weather.",
    features: ["Open-to-sky courtyard", "Deep verandahs", "Mountain views", "Pool"],
  },
  {
    slug: "farmsyde",
    type: "villas",
    name: "Farmsyde",
    status: "completed",
    element: "farm",
    tagline: "Farm nourish your soul",
    location: "Touchwood Bliss, Igatpuri",
    landmark: "Near Bhavali Dam",
    highway: "4 km",
    description:
      "A master plan with no compound walls, so lawns and farmland flow through the whole property. Villas step up the hill towards the road as a landmark from the highway, with rooms staggered around courtyards and every room opening to the mountains.",
    features: ["No compound walls", "Continuous lawns and farms", "Courtyards", "Mountain view from every room"],
  },
  {
    slug: "hillsyde",
    type: "villas",
    name: "Hillsyde",
    status: "ongoing",
    element: "hill",
    tagline: "The hills tell your story",
    location: "Touchwood Hillsyde, Igatpuri",
    landmark: "Near Shagun Waterpark",
    highway: "800 m",
    description:
      "Vastu-compliant, hill-facing bungalows at the foot of a hill, beside a serene forest. Close to the highway, close to the hills, and private behind their own gardens.",
    features: ["Lap pool", "Spacious deck", "Sky terrace with barbeque", "Zen gardens", "Vastu compliant"],
  },
  {
    slug: "countrysyde",
    type: "villas",
    name: "Countrysyde",
    status: "ongoing",
    element: "country",
    tagline: "The country brings you peace",
    location: "Touchwood Countrysyde, Igatpuri",
    landmark: "Near Touchwood Bliss",
    highway: "2 km",
    description:
      "European-themed villas that blend European architecture with an Indian style, on custom layouts with non-standard plot designs.",
    features: ["European-themed villas", "Custom layouts", "Non-standard plots", "Villa with pool"],
  },
  {
    slug: "riversyde",
    type: "villas",
    name: "Riversyde",
    status: "ongoing",
    element: "river",
    tagline: "The river sings your melody",
    location: "Touchwood Riversyde, Igatpuri",
    landmark: "Near Samruddhi Highway exit",
    highway: "1.5 km",
    description:
      "Uniquely designed villas with an artistic touch and a sustainable design. Each villa's layout varies slightly, oriented for sustainability.",
    features: ["Lap pool", "Double-height foyer", "Sky room on the terrace", "Zero-waste finishes", "Wind tower for passive cooling"],
  },
  {
    slug: "greensyde",
    type: "plots",
    name: "Greensyde",
    status: "ongoing",
    element: "meadow",
    tagline: "Meadows make you feel alive",
    location: "Pimplad, Nashik",
    landmark: "Sinhasth Road",
    highway: "3 km",
    description:
      "NA plots near Nashik in Pimplad, close to Vilholi, in one of the city's fastest-growing corridors.",
    features: ["NA plots", "Near Sinhasth Road", "Growth corridor", "Essential services 3–4 km"],
  },
  {
    slug: "forestsyde",
    name: "Forestsyde",
    status: "upcoming",
    element: "forest",
    tagline: "Trees oxygenate with love and care",
    location: "Touchwood Bliss, Igatpuri",
    landmark: "Near Bhavali Dam",
    highway: "4 km",
    description: "Coming soon. Register your interest to hear first.",
    features: [],
  },
  {
    slug: "lakesyde",
    name: "Lakesyde",
    status: "upcoming",
    element: "lake",
    tagline: "The lake calms your spirit",
    location: "Touchwood Bliss, Igatpuri",
    landmark: "Near Bhavali Dam",
    highway: "4 km",
    description: "Coming soon. Register your interest to hear first.",
    features: [],
  },
  {
    slug: "brooksyde",
    name: "Brooksyde",
    status: "upcoming",
    element: "brook",
    tagline: "Brooks streamline your life",
    location: "Touchwood Bliss, Igatpuri",
    landmark: "Near Bhavali Dam",
    highway: "4 km",
    description: "Coming soon. Register your interest to hear first.",
    features: [],
  },
  {
    slug: "valleysyde",
    name: "Valleysyde",
    status: "upcoming",
    element: "valley",
    tagline: "The valley embraces your secrets",
    location: "Touchwood Bliss, Igatpuri",
    landmark: "Near Bhavali Dam",
    highway: "4 km",
    description: "Coming soon. Register your interest to hear first.",
    features: [],
  },
];

export const hillnest = {
  title: "Hillnest",
  sub: "Bliss 3.0 · A private villa community",
  intro:
    "A private, pure-vegetarian gated community of 18 resort villas on a 5-acre estate in the Sahyadri hills, next to Touchwood Bliss. A place to live, not just to visit. By invitation.",
  specs: [
    { value: "18", label: "Resort villas" },
    { value: "5 ac", label: "Estate" },
    { value: "3 BHK", label: "With private pool" },
    { value: "2,000", label: "Sq. ft. built-up" },
    { value: "2,363", label: "Sq. ft. plot" },
    { value: "50%", label: "Open green space" },
  ],
  green: [
    "5,000+ trees and plants",
    "22,000 sq. ft. central green court",
    "Villas around a landscaped centre",
  ],
  amenities: [
    "Multi-purpose clubhouse",
    "Machan viewing decks",
    "Central and mandala gardens",
    "Walking tracks",
    "Kids' play area",
    "Senior citizens' lounge",
    "Sit-out zones",
    "Gated entry with security",
    "Compound wall and villa walls",
    "100 kVA power backup",
    "Tree-lined roads",
    "Designer street lights",
  ],
  hosting:
    "Live in your villa, or have it hosted through the Bliss network when you are away, while the land appreciates.",
  address: "Gat No. 248, Village Pimpri Sadroddin, Bhavali Dam Road, Igatpuri 422002",
  distances: [
    { place: "Mumbai", value: "2.5–3 hrs" },
    { place: "Nashik", value: "~1 hr" },
    { place: "Samruddhi Mahamarg", value: "~3 km" },
    { place: "Igatpuri station", value: "~5 km" },
  ],
  tour: "https://hillnest-3d-tour.vercel.app",
};

export const naturesyde = {
  title: "Naturesyde",
  sub: "NA plots near Nashik",
  intro:
    "A 20-acre, nature-led layout of residential NA plots at Raigadnagar near Vilholi, Nashik, just off the Mumbai–Agra Highway. Hills, greenery and a permanent mountain view beside an untouched forest hill.",
  specs: [
    { value: "20 ac", label: "Layout" },
    { value: "2,500–4,000", label: "Sq. ft. plots" },
    { value: "35,000", label: "Trees planted" },
    { value: "100 m", label: "From the highway" },
  ],
  amenities: [
    "Secured compound layout",
    "Farm pond, 25 lakh litres",
    "Two 5 lakh litre water tanks with filtration",
    "Drip irrigation",
    "Complete electricity provision",
    "360° mountain views",
  ],
  nearby: ["Jain Mandir", "Decathlon", "Valdevi Dam", "Mumbai–Agra Highway"],
  idealFor: [
    "Farmhouse buyers",
    "Weekend homes",
    "Second homes",
    "Villa owners",
    "Long-term investors",
    "Families who want nature living",
  ],
};

export const igatpuri = {
  headline: "The wellness and investment capital of India",
  intro:
    "Igatpuri sits in the Western Ghats between Mumbai and Nashik: mountain views, cool weather, and a new expressway at the door.",
  connectivity: [
    { place: "Mumbai", value: "2.5–3 hrs" },
    { place: "Nashik", value: "~1 hr" },
    { place: "Samruddhi Mahamarg", value: "~3 km" },
    { place: "Igatpuri railway station", value: "~5 km" },
  ],
  groups: [
    {
      title: "Spiritual",
      items: ["Shirdi Sai Baba Temple", "Trimbakeshwar Temple", "Dhamma Giri Vipassana International Academy"],
    },
    {
      title: "Nature",
      items: ["Bhavali Dam", "Ashoka Waterfall", "Sandhan Valley", "Kalsubai Peak, Maharashtra's highest summit"],
    },
    {
      title: "Everyday life",
      items: ["Starbucks, KFC, McDonald's, K Bhagat Tarachand", "SMBT Medical College and hospitals", "Schools and colleges"],
    },
    {
      title: "Infrastructure",
      items: ["Samruddhi Mahamarg", "Mumbai–Agra Highway", "Igatpuri railway station"],
    },
  ],
};

export const invest = {
  nashik: {
    title: "Invest in Nashik",
    text:
      "Nashik is growing fast, and the best plots sit where development is just starting. Greensyde in Pimplad near Vilholi and Naturesyde at Raigadnagar put you in the city's growth corridor, close to the highway and to nature.",
    points: ["Growth corridor near Vilholi and Pimplad", "Close to the Mumbai–Agra Highway", "Clear-title residential NA plots"],
  },
  mumbai: {
    title: "Invest near Mumbai",
    text:
      "Igatpuri is the closest real escape from Mumbai: far enough to be quiet, near enough for a weekend. With the Samruddhi Mahamarg minutes away, land here is both a retreat and an investment.",
    points: ["2.5–3 hours from Mumbai", "~3 km to Samruddhi Mahamarg", "Resort plots that can earn while you are away"],
  },
  reasons: [
    { title: "Roads and water in place", text: "Premium NA plots usually come with roads and water, ready to build on, use or rent." },
    { title: "Land rates", text: "Land in Igatpuri ranges roughly from ₹1,500 to ₹3,000 per sq. ft., with peace and mountain views." },
    { title: "Passive income", text: "Resort homes can be hosted when you are not there." },
    { title: "Long-term value", text: "Land is finite, and upcoming nature locations grow steadily." },
  ],
};

export const testimonials = [
  { name: "Sachin Bedade", role: "Client", quote: "Touchwood Lifespaces is honest and trustworthy. I have done many deals with them." },
  { name: "Chintan Nahar", role: "Client", quote: "Great services and real estate ideas. I look forward to working together again." },
  { name: "Pankaj Shingote", role: "Client", quote: "The team knows the market, the documentation was clear, and Mr. Sanket supported us through the purchase." },
  { name: "Rajesh Marathe", role: "Chartered Accountant", quote: "I bought land to build a holiday home, and the company exceeded my expectations." },
  { name: "Mohini Desai", role: "Entrepreneur", quote: "Clear-titled, well-developed NA plots, ready for my future bungalow." },
  { name: "Sneha & Manish Desai", role: "Fitness Coach", quote: "We bought a plot and the whole experience was amazing." },
  { name: "Sumit Das", role: "Pulmonologist", quote: "I secured a resort plot. It is a legacy to create." },
];

export const faqs = [
  { q: "What should I check before buying land in Igatpuri?", a: "A clear title and a trustworthy developer. Every Touchwood property is title-clear." },
  { q: "What are land rates in Igatpuri?", a: "Roughly ₹1,500 to ₹3,000 per sq. ft., depending on location, access and views." },
  { q: "Is an NA plot in Igatpuri a smart investment?", a: "Yes. Premium NA plots usually come with roads and water, and can be used, built on or rented." },
  { q: "Where are the best locations for bungalow plots?", a: "Near the hills and highways, with easy access, like our projects around Bhavali Dam and the Samruddhi exit." },
  { q: "How do I find good farmhouse land?", a: "Choose clean-title, general-category land from a proven developer." },
  { q: "Where should I invest in NA plots in Nashik?", a: "In areas where development is just starting, such as Pimplad and Vilholi." },
  { q: "How do I find affordable farmland?", a: "Look at plots near water bodies, which are often more fertile and better value." },
  { q: "Which is the best place near Mumbai to buy farmland?", a: "Igatpuri, for its distance from the city and its views." },
  { q: "How do I find the right plot in Nashik?", a: "Research online, speak to locals, and check the developer's track record." },
  { q: "What documents are needed for farmland in Nashik?", a: "The 7/12 extract and a valid Farmer Certificate." },
  { q: "Where can I buy a good bungalow plot near Mumbai?", a: "Igatpuri: peaceful, yet easy to reach." },
  { q: "Which villa plots give the best long-term returns?", a: "Plots in upcoming locations close to nature, which can also bring rental income." },
];

export const posts = [
  ["nature-surrounded-homes-near-nashik", "Where can I find nature-surrounded homes near Nashik?", "NA plots, mountain-view plots and farmhouse options near Nashik.", "Nashik"],
  ["na-plots-near-mumbai-for-dream-home", "Where can I buy NA plots near Mumbai for my dream home?", "NA plots near Mumbai for bungalows and weekend homes.", "Mumbai"],
  ["why-choose-touchwood-lifespaces-in-igatpuri", "Why choose Touchwood Lifespaces for your property in Igatpuri?", "Why buyers choose us for property in Igatpuri.", "Company"],
  ["luxury-villas-for-sale-in-igatpuri-hillnest", "Looking to buy a villa in Igatpuri? Discover Hillnest", "Hillnest's gated community of 18 resort villas.", "Hillnest"],
  ["mountain-view-villas-in-igatpuri-hillnest", "Wake up to mountain views at Hillnest Igatpuri", "Mountain-view villa living at Hillnest.", "Hillnest"],
  ["build-dream-bungalow-on-na-plot-nashik", "Building your dream bungalow on an NA plot", "A five-step roadmap from choosing a plot to moving in.", "Guide"],
  ["mistakes-to-avoid-when-buying-plots-near-nashik", "5 mistakes to avoid when buying plots near Nashik", "Common mistakes, such as skipping legal checks.", "Guide"],
  ["a-plot-today-a-home-tomorrow", "A plot today, a home designed around your dreams tomorrow", "Why a plot is the first step to a custom home.", "Living"],
  ["what-can-you-build-on-an-na-plot-in-igatpuri", "What can you really build on an NA plot in Igatpuri?", "Building options and the rules to check.", "Guide"],
  ["the-freedom-of-owning-land", "The freedom of owning land", "Privacy and long-term value of owning land.", "Living"],
  ["the-infrastructure-you-dont-see", "The infrastructure you don't see", "Hidden infrastructure layers to check before you buy.", "Guide"],
  ["timeless-locations", "What makes a location timeless rather than trending?", "Signs of a lasting location, applied to Igatpuri.", "Igatpuri"],
  ["buying-na-plots-igatpuri-nashik", "Buying NA plots in Igatpuri and Nashik: a practical guide", "What to check before buying land.", "Guide"],
  ["na-plots-vs-other-investments", "Why NA plots beat other investments", "Land compared with fixed deposits, gold and stocks.", "Investment"],
  ["why-invest-near-nashik-2026", "Why investing near Nashik is the best decision in 2026", "Nashik's growth as an investment market.", "Nashik"],
  ["nature-plus-roi", "Nature + ROI: why nature-integrated projects deliver better value", "Emotional and financial returns from nature-integrated plots.", "Investment"],
  ["plot-vs-flat", "Plot vs. flat: what's the smarter buy?", "Comparing plots with flats.", "Investment"],
  ["top-10-benefits-of-owning-an-na-plot", "Top 10 benefits of owning an NA plot", "The benefits of owning an NA plot with Touchwood.", "Investment"],
  ["greensyde-smart-investment", "Greensyde, Pimplad: the smart investment", "The Greensyde project in Pimplad.", "Projects"],
  ["why-hillsyde-is-a-goldmine", "Why Hillsyde, Igatpuri is a goldmine for investors", "The Hillsyde project in Igatpuri.", "Projects"],
  ["weekend-homes-in-igatpuri", "Weekend homes in Igatpuri", "Nature-inspired weekend homes in Igatpuri.", "Living"],
  ["owning-resort-plots-in-igatpuri", "Owning resort plots in Igatpuri", "Resort plots as a getaway and an investment.", "Investment"],
].map(([slug, title, excerpt, tag]) => ({ slug, title, excerpt, tag }));

// Photos from the current website, in public/images/photos/<slug>/1.jpg, 2.jpg ...
export const photoCount = {
  campsyde: 4, mountainsyde: 5, farmsyde: 4, hillsyde: 2, countrysyde: 4, riversyde: 4,
  greensyde: 5, forestsyde: 1, lakesyde: 1, brooksyde: 1, valleysyde: 1, naturesyde: 4, hillnest: 6,
};
export const photos = (slug) =>
  Array.from({ length: photoCount[slug] || 0 }, (_, i) => `/images/photos/${slug}/${i + 1}.jpg`);
export const cover = (slug) => `/images/photos/${slug}/1.jpg`;

export const heroSlides = [
  { src: "/images/photos/hillnest/1.jpg", title: "Hillnest", place: "Bhavali Dam Road, Igatpuri", note: "18 resort villas · Bliss 3.0", href: "/hillnest" },
  { src: "/images/photos/naturesyde/4.jpg", title: "Naturesyde", place: "Raigadnagar, Nashik", note: "20-acre NA plot layout", href: "/naturesyde" },
  { src: "/images/photos/mountainsyde/1.jpg", title: "Mountainsyde", place: "Touchwood Bliss, Igatpuri", note: "Courtyard mountain villas", href: "/projects/mountainsyde" },
  { src: "/images/photos/greensyde/1.jpg", title: "Greensyde", place: "Pimplad, Nashik", note: "NA plots near Sinhasth Road", href: "/projects/greensyde" },
]

export const attractions = [
  { name: "Bhavali Dam", img: "bhavali-dam.jpg", type: "Nature" },
  { name: "Kalsubai Peak", img: "kalsubai-peak-trek-maharashtra.jpg", type: "Nature" },
  { name: "Ashoka Waterfall", img: "ashoka-water-fall.jpg", type: "Nature" },
  { name: "Sandhan Valley", img: "sandhan-valley.jpg", type: "Nature" },
  { name: "Trimbakeshwar Temple", img: "trimbakeshwar-temple.jpg", type: "Spiritual" },
  { name: "Shirdi Sai Baba Temple", img: "sai-baba-samadhi-mandir-shirdi.jpg", type: "Spiritual" },
  { name: "Dhamma Giri Vipassana", img: "dhamma-giri-vipassana.jpg", type: "Spiritual" },
  { name: "Samruddhi Mahamarg", img: "samruddhi-highway.jpg", type: "Infrastructure" },
  { name: "SMBT Medical College", img: "smbt-medical-college.jpg", type: "Everyday life" },
  { name: "Cafes and restaurants", img: "restraurents.jpg", type: "Everyday life" },
].map((a) => ({ ...a, img: `/images/photos/igatpuri/${a.img}` }));

export const services = [
  { title: "Owners", img: "owners.jpg" },
  { title: "Developers", img: "developers.jpg" },
  { title: "Builders", img: "builders.jpg" },
  { title: "Real estate", img: "real_estate.jpg" },
  { title: "Partners", img: "partners.jpg" },
  { title: "Hospitality", img: "hospitality.jpg" },
].map((a) => ({ ...a, img: `/images/photos/igatpuri/${a.img}` }));
